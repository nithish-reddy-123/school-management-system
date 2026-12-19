'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const { once } = require('node:events');
const db = require('../src/db');
const { localDate } = require('../src/utils');

test('attendance POST and parent dashboard: real Express routes over synthetic storage', async (t) => {
  const today = localDate();
  const child = { id: 11, full_name: 'Example Student', class_id: 1 };
  const records = new Map();
  const approved = [{ student_id: 12, from_date: today, to_date: today }];
  const collection = {
    attendance: {
      async bulkWrite(ops) {
        for (const { updateOne: { filter, update } } of ops) {
          const key = `${filter.student_id}:${filter.date}`;
          const row = { ...records.get(key), ...filter, ...update.$set };
          for (const k of Object.keys(update.$unset || {})) delete row[k];
          records.set(key, row);
        }
      },
      async findOne(q) { return records.get(`${q.student_id}:${q.date}`); },
      find(q) { return { sort() { return this; }, async toArray() {
        return [...records.values()].filter((r) => q.student_id.$in.includes(r.student_id) &&
          r.status === q.status && r.parent_absence_notice === q.parent_absence_notice &&
          r.date >= q.date.$gte && r.date <= q.date.$lte);
      } }; },
    },
    leave_requests: {
      async distinct() { return approved.map((r) => r.student_id); },
      find(q) { return { async toArray() { return approved.filter((r) => q.student_id.$in.includes(r.student_id)); } }; },
    },
    homework: { find() { return { sort() { return this; }, limit() { return this; }, async toArray() { return []; } }; } },
  };
  t.mock.method(db, 'col', (name) => {
    assert.ok(collection[name], `unexpected collection: ${name}`);
    return collection[name];
  });
  t.mock.method(db, 'byIds', async () => new Map());
  const A = require('../src/services/academics');
  t.mock.method(A, 'classTeacherOf', async (id) => id === 1 ? [{ id: 1 }] : []);
  t.mock.method(A, 'studentsInClass', async () => [child, { id: 12 }]);
  t.mock.method(A, 'childrenOf', async (id) => id === 20 ? [child] : []);
  for (const fn of ['reportCard', 'noticesFor', 'upcomingEvents']) t.mock.method(A, fn, async () => []);
  t.mock.method(A, 'attendanceSummary', async () => ({ percent: null }));
  const { csrf, requireRole } = require('../src/middleware/auth');
  const app = express();
  app.use(express.urlencoded({ extended: false }));
  app.use((req, res, next) => {
    const role = req.get('x-test-role');
    if (role) req.user = { id: Number(req.get('x-test-user')), role };
    req.session = { csrfToken: 'test-guard' };
    req.flash = () => {};
    res.render = (name, locals) => res.json({ name, ...locals });
    next();
  });
  app.use(csrf);
  app.use('/teacher', require('../src/routes/teacher'));
  app.get('/parent-test', requireRole('parent'), require('../src/routes/parent').dashboard);
  const server = app.listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  const save = (status, { role = 'teacher', id = '1', csrfToken = 'test-guard' } = {}) =>
    fetch(base + '/teacher/attendance', { method: 'POST', redirect: 'manual',
      headers: { 'x-test-role': role, 'x-test-user': id },
      body: new URLSearchParams({ _csrf: csrfToken, class_id: '1', date: today,
        status_11: status, status_12: 'A', status_999: 'A' }) });
  const parent = (id) => fetch(base + '/parent-test', { headers: { 'x-test-role': 'parent', 'x-test-user': id } });

  assert.equal((await save('A', { role: 'parent' })).status, 403);
  assert.equal((await save('A', { csrfToken: 'wrong' })).status, 403);
  assert.equal((await save('A', { id: '2' })).status, 302);
  assert.equal(records.size, 0);
  assert.equal((await save('A')).status, 302);
  assert.equal((await save('A')).status, 302);
  assert.equal(records.size, 2, 'ignore submissions for a student outside the roster');
  assert.equal(records.get(`12:${today}`).parent_absence_notice, undefined, 'approved leave suppresses alerts');
  const response = await parent('20');
  assert.equal(response.headers.get('cache-control'), 'private, no-store');
  assert.deepEqual((await response.json()).absenceNotices,
    [{ studentId: 11, childName: 'Example Student', date: today, isToday: true }]);
  assert.deepEqual((await (await parent('21')).json()).absenceNotices, []);
  await save('P');
  assert.deepEqual((await (await parent('20')).json()).absenceNotices, []);
});

test('EJS dashboard compiles and escapes notification names', () => {
  const fs = require('node:fs');
  const ejs = require('ejs');
  const source = fs.readFileSync(require.resolve('../views/parent/dashboard.ejs'), 'utf8');
  const notice = source.slice(source.indexOf('<% if (absenceNotices.length)'), source.indexOf('<% if (!children.length)'));
  const rendered = ejs.render(notice, { absenceNotices: [{ studentId: 11, childName: '<sample>', isToday: true }],
    absenceText: require('../src/services/absenceNotices').absenceTranslator('en'),
    t: require('../src/i18n').translator('en'), icon: () => '', utils: {} });
  assert.match(rendered, /&lt;sample&gt; was marked absent today/);
  assert.match(rendered, /href="\/parent\/child\/11"/);
  assert.doesNotMatch(rendered, /<sample>/);
});
