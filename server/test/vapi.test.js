import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from './helpers.js';

const NOW = new Date('2026-10-12T08:00:00.000Z');
let app;
beforeEach(async () => {
  app = await startApp({ now: () => NOW });
});
afterEach(() => app.stop());

const vapi = (message, secret = 'vapi-secret') => app.request('POST', '/api/vapi', { message }, { 'x-vapi-secret': secret });

test('rejects requests without the shared secret', async () => {
  assert.equal((await vapi({ type: 'end-of-call-report' }, 'wrong')).status, 401);
  assert.equal((await app.request('POST', '/api/vapi', { message: {} })).status, 401);
});

test('accepts the secret as Bearer token', async () => {
  const res = await app.request('POST', '/api/vapi', { message: { type: 'status-update' } }, { Authorization: 'Bearer vapi-secret' });
  assert.equal(res.status, 200);
});

test('tool calls: free slots and booking during the call', async () => {
  const call = { id: 'call-1', customer: { number: '+4923112345' } };
  const slots = await (await vapi({
    type: 'tool-calls',
    call,
    toolCallList: [{ id: 't1', function: { name: 'get_free_slots', arguments: {} } }],
  })).json();
  assert.match(slots.results[0].result, /Dienstag, 13\. Oktober 2026 um 09:00 Uhr \(2026-10-13T07:00:00\.000Z\)/);

  const booked = await (await vapi({
    type: 'tool-calls',
    call,
    toolCallList: [{ id: 't2', function: { name: 'book_appointment', arguments: JSON.stringify({ start: '2026-10-13T07:00:00.000Z', name: 'Anna Anruf' }) } }],
  })).json();
  assert.equal(booked.results[0].toolCallId, 't2');
  assert.match(booked.results[0].result, /Termin gebucht/);
  const b = app.db.getBooking(1);
  assert.equal(b.source, 'phone');
  assert.equal(b.phone, '+4923112345');

  const again = await (await vapi({
    type: 'tool-calls',
    call,
    toolCallList: [{ id: 't3', function: { name: 'book_appointment', arguments: { start: '2026-10-13T07:00:00.000Z', name: 'Anna Anruf' } } }],
  })).json();
  assert.match(again.results[0].result, /nicht frei/);

  // End of the same call adds the summary to the existing lead instead of a new one
  await vapi({ type: 'end-of-call-report', call, analysis: { summary: 'Möchte Website.' } });
  const leads = app.db.listLeads();
  assert.equal(leads.length, 1);
  assert.match(leads[0].message, /Möchte Website\./);
});

test('end-of-call report creates a phone lead and notifies only the owner', async () => {
  await vapi({
    type: 'end-of-call-report',
    call: { id: 'call-2', customer: { number: '+49 170 1234567' } },
    analysis: { summary: 'Interesse an KI-Telefonie für Praxis.', structuredData: { name: 'Dr. Weber', service: 'telephony' } },
  });
  const [lead] = app.db.listLeads();
  assert.equal(lead.source, 'phone');
  assert.equal(lead.name, 'Dr. Weber');
  assert.equal(lead.phone, '+49 170 1234567');
  assert.deepEqual(app.sent.map((m) => m.to), ['owner@westagentur.de']);
});

test('accepts large end-of-call reports (full transcript)', async () => {
  const transcript = 'Anrufer: Hallo. '.repeat(6000); // ~100 KB
  const res = await vapi({
    type: 'end-of-call-report',
    call: { id: 'call-big', customer: { number: '+49 170 7654321' } },
    analysis: { summary: 'Langer Anruf.' },
    artifact: { transcript },
  });
  assert.equal(res.status, 200);
  assert.equal(app.db.listLeads()[0].phone, '+49 170 7654321');
});

test('without a summary the transcript is stored (GPT Live)', async () => {
  await vapi({
    type: 'end-of-call-report',
    call: { id: 'call-live', customer: { number: '+49 151 1112223' } },
    artifact: {
      messages: [
        { role: 'system', message: 'Prompt' },
        { role: 'bot', message: 'Hallo, hier ist Toni.' },
        { role: 'user', message: 'Ich brauche eine Website.' },
      ],
    },
  });
  const [lead] = app.db.listLeads();
  assert.match(lead.message, /Gesprächsprotokoll:\nToni: Hallo, hier ist Toni\.\nAnrufer: Ich brauche eine Website\./);
  assert.ok(!lead.message.includes('Prompt'));
});

test('no empty summary heading is appended to a booked lead', async () => {
  const call = { id: 'call-empty', customer: { number: '+4923112345' } };
  await vapi({
    type: 'tool-calls',
    call,
    toolCallList: [{ id: 't1', function: { name: 'book_appointment', arguments: { start: '2026-10-13T07:00:00.000Z', name: 'Anna Anruf' } } }],
  });
  await vapi({ type: 'end-of-call-report', call });
  const [lead] = app.db.listLeads();
  assert.ok(!/Gesprächszusammenfassung/.test(lead.message ?? ''));
});

test('tool calls from the website chat are booked as chat leads', async () => {
  const booked = await (await vapi({
    type: 'tool-calls',
    chat: { id: 'chat-1' },
    toolCallList: [{ id: 't1', function: { name: 'book_appointment', arguments: { start: '2026-10-13T07:00:00.000Z', name: 'Clara Chat', phone: '0231 12345' } } }],
  })).json();
  assert.match(booked.results[0].result, /Termin gebucht/);
  assert.equal(app.db.getBooking(1).source, 'chat');
  const [lead] = app.db.listLeads();
  assert.equal(lead.source, 'chat');
  assert.equal(lead.page, 'chat:chat-1');
});

// ------------------------------------------------- cancel / move by appointment number

const SLOT = '2026-10-13T07:00:00.000Z';
const NEW_SLOT = '2026-10-14T08:00:00.000Z';

/** Runs one tool in a call and returns the text for the assistant. */
const tool = async (name, args, call = { id: 'call-2' }) => {
  const res = await vapi({ type: 'tool-calls', call, toolCallList: [{ id: 't', function: { name, arguments: args } }] });
  return (await res.json()).results[0].result;
};
const bookByPhone = async (overrides = {}) => {
  const result = await tool('book_appointment', { start: SLOT, name: 'Anna Anruf', phone: '0231 12345', email: 'anna@example.de', ...overrides }, { id: 'call-1' });
  app.sent.length = 0;
  return { result, number: app.db.getBooking(1).number };
};

test('booking by phone returns the appointment number digit by digit', async () => {
  const { result, number } = await bookByPhone();
  assert.match(number, /^[1-9]\d{5}$/);
  assert.ok(result.includes(`Terminnummer: ${number.split('').join(' ')}.`));
});

test('second call: find and cancel only after confirmation', async () => {
  const { number } = await bookByPhone();
  // spaces and hyphens from speech recognition do not matter
  const spoken = `${number.slice(0, 3)} - ${number.slice(3)}`;
  assert.match(await tool('find_appointment', { number: spoken }), /Termin gefunden: Dienstag, 13\. Oktober 2026 um 09:00 Uhr/);
  assert.match(await tool('cancel_appointment', { number }), /Noch nicht abgesagt/);
  assert.equal(app.db.getBooking(1).status, 'confirmed');

  assert.match(await tool('cancel_appointment', { number, confirmed: true }), /Termin abgesagt/);
  assert.equal(app.db.getBooking(1).status, 'cancelled');
  assert.deepEqual(app.sent.map((m) => m.to).sort(), ['anna@example.de', 'owner@westagentur.de']);
  assert.match(await tool('cancel_appointment', { number, confirmed: true }), /keinen kommenden Termin/);
});

test('second call: moving keeps one appointment and its number', async () => {
  const { number } = await bookByPhone();
  assert.match(await tool('reschedule_appointment', { number, start: NEW_SLOT }), /Noch nicht verschoben/);
  assert.match(await tool('reschedule_appointment', { number, start: '2026-10-17T08:00:00.000Z', confirmed: true }), /nicht frei/); // Saturday
  assert.match(await tool('reschedule_appointment', { number, confirmed: true }), /nicht frei/); // no start
  assert.equal(app.db.getBooking(1).start_utc, SLOT);

  assert.match(await tool('reschedule_appointment', { number, start: NEW_SLOT, confirmed: true }), /verschoben auf: Mittwoch, 14\. Oktober 2026 um 10:00 Uhr/);
  const bookings = app.db.listBookings({ now: NOW.toISOString() });
  assert.deepEqual(bookings.map((b) => [b.start_utc, b.number]), [[NEW_SLOT, number]]);
});

test('the report of the second call is added to the existing lead', async () => {
  const { number } = await bookByPhone();
  await tool('cancel_appointment', { number, confirmed: true });
  await vapi({ type: 'end-of-call-report', call: { id: 'call-2', customer: { number: '+49 231 12345' } }, analysis: { summary: 'Termin abgesagt.' } });
  const leads = app.db.listLeads();
  assert.equal(leads.length, 1);
  assert.match(leads[0].message, /Termin abgesagt\./);
});

test('wrong numbers reveal nothing and are limited per call and overall', async () => {
  const { number } = await bookByPhone();
  const wrong = number === '100000' ? '100001' : '100000';
  assert.match(await tool('find_appointment', { number: '123' }), /sechsstellige/);
  for (let i = 0; i < 3; i++) {
    const result = await tool('find_appointment', { number: wrong });
    assert.match(result, /keinen kommenden Termin/);
    assert.ok(!/Anna|Oktober/.test(result));
  }
  // The right number no longer helps in this call, but does in another one.
  assert.match(await tool('cancel_appointment', { number, confirmed: true }), /Zu viele falsche/);
  assert.match(await tool('find_appointment', { number }, { id: 'call-3' }), /Termin gefunden/);

  for (let i = 0; i < 7; i++) await tool('find_appointment', { number: wrong }, { id: `guess-${i}` });
  assert.match(await tool('find_appointment', { number }, { id: 'call-4' }), /Zu viele falsche/);
  assert.equal(app.db.getBooking(1).status, 'confirmed');
});

test('past appointments cannot be changed', async () => {
  const { number } = await bookByPhone();
  app.db.raw.prepare('UPDATE bookings SET start_utc = ? WHERE id = 1').run('2026-10-12T07:00:00.000Z');
  assert.match(await tool('cancel_appointment', { number, confirmed: true }), /keinen kommenden Termin/);
});
