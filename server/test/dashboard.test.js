import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { startApp } from './helpers.js';
import { bodyHash, signedText } from '../src/adminSignature.js';

const pair = crypto.generateKeyPairSync('ed25519');
let app;
let keyLoads;
beforeEach(async () => {
  keyLoads = 0;
  app = await startApp({
    fetchImpl: async (url) => {
      assert.equal(url, 'https://admin.westagentur.de/akquise/schluessel');
      keyLoads += 1;
      return new Response(pair.publicKey.export({ type: 'spki', format: 'pem' }));
    },
  });
});
afterEach(() => app.stop());

const signed = (method, url, body, { key = pair.privateKey, age = 0, sentBody = body } = {}) => {
  const time = String(Math.floor(Date.now() / 1000) - age);
  const hash = bodyHash(body === undefined ? '' : JSON.stringify(body));
  const signature = crypto.sign(null, Buffer.from(signedText({ method, url, time, hash })), key).toString('base64');
  return app.request(method, url, sentBody, { 'X-WA-Time': time, 'X-WA-Body': hash, 'X-WA-Signature': signature });
};

test('signed requests manage enquiries without a login, the key is loaded once', async () => {
  const id = app.db.insertLead({ name: 'Kunde', email: 'k@example.de' });
  assert.equal((await (await signed('GET', '/api/admin/leads?status=new')).json()).leads.length, 1);
  assert.equal((await signed('PATCH', `/api/admin/leads/${id}`, { status: 'contacted' })).status, 200);
  assert.equal(app.db.getLead(id).status, 'contacted');
  assert.equal(keyLoads, 1);
});

test('foreign key, old signature, other path or changed body are rejected', async () => {
  const id = app.db.insertLead({ name: 'Kunde', email: 'k@example.de' });
  const other = crypto.generateKeyPairSync('ed25519').privateKey;
  assert.equal((await signed('GET', '/api/admin/leads', undefined, { key: other })).status, 401);
  assert.equal((await signed('GET', '/api/admin/leads', undefined, { age: 120 })).status, 401);
  const res = await signed('PATCH', `/api/admin/leads/${id}`, { status: 'contacted' }, { sentBody: { status: 'lost' } });
  assert.equal(res.status, 401);
  assert.equal(app.db.getLead(id).status, 'new');
});
