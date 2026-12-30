import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { openDatabase } from '../src/db.js';

test('existing appointments keep their data and get a number', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'westagentur-db-'));
  const file = path.join(dir, 'test.db');
  try {
    // Back to the schema before the appointment number was introduced
    let db = openDatabase(file);
    db.raw.exec('DROP INDEX bookings_number; ALTER TABLE bookings DROP COLUMN number; PRAGMA user_version = 3;');
    const insert = db.raw.prepare("INSERT INTO bookings (token, start_utc, end_utc, name, email) VALUES (?, ?, ?, ?, '')");
    insert.run('a', '2026-10-13T07:00:00.000Z', '2026-10-13T07:30:00.000Z', 'Alt Eins');
    insert.run('b', '2026-10-13T08:00:00.000Z', '2026-10-13T08:30:00.000Z', 'Alt Zwei');
    db.close();

    db = openDatabase(file);
    const first = db.getBookingByToken('a');
    assert.equal(first.name, 'Alt Eins');
    assert.match(first.number, /^\d{6}$/);
    assert.notEqual(first.number, db.getBookingByToken('b').number);
    db.close();

    // The number stays the same after a restart
    db = openDatabase(file);
    assert.equal(db.getBookingByToken('a').number, first.number);
    db.close();
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
});
