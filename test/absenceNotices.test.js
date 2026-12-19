'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { attendanceUpdate, parentAbsenceNotices } = require('../src/services/absenceNotices');
const { absenceTranslator: translator } = require('../src/services/absenceNotices');

const today = '2026-12-19';
const original = { studentId: 11, teacherId: 1, date: today, today, status: 'A' };
const op = (changes = {}) => attendanceUpdate({ ...original, ...changes })?.updateOne;
const coll = (rows, check = () => {}) => ({ find(filter, options) {
  check(filter, options);
  return { sort() { return this; }, async toArray() { return rows; } };
} });
const child = { id: 11, full_name: 'Example Student' };
const makeRow = (student_id, date = today) => ({ student_id, date });

test('today’s absence writes the flag and uses the unique student-date record', () => {
  assert.deepEqual(op(), { filter: { student_id: 11, date: today },
    update: { $set: { status: 'A', marked_by: 1, parent_absence_notice: true } }, upsert: true });
  assert.deepEqual(op(), op(), 'resaving produces an idempotent write');
});
test('backdated absence does not publish a new notice', () => {
  assert.equal(op({ date: '2026-12-18' }).update.$set.parent_absence_notice, undefined);
});
test('present, approved leave, and invalid values do not publish notices', () => {
  for (const status of ['P', 'L']) assert.ok(op({ status }).update.$unset);
  assert.ok(op({ approvedLeave: true }).update.$unset);
  assert.equal(op({ status: ['A'] }), undefined);
});
test('parents without linked children make no attendance or leave queries', async () => {
  const unexpected = { find() { assert.fail('must not query'); } };
  assert.deepEqual(await parentAbsenceNotices({ children: [], today, attendance: unexpected, leaves: unexpected }), []);
});
test('parent only sees current links, valid dates and one alert per child/day', async () => {
  const result = await parentAbsenceNotices({ children: [child], today,
    attendance: coll([makeRow(11), makeRow(11), makeRow(22), makeRow(11, '2026-12-10'),
      makeRow(11, '2026-12-20'), makeRow(11, '2026-12-18')], (filter, options) => {
      assert.deepEqual(filter, { student_id: { $in: [11] }, status: 'A',
        parent_absence_notice: true, date: { $gte: '2026-12-13', $lte: today } });
      assert.deepEqual(options.projection, { _id: 0, student_id: 1, date: 1 });
    }), leaves: coll([]),
  });
  assert.deepEqual(result, [ { studentId: 11, childName: 'Example Student', date: today, isToday: true },
    { studentId: 11, childName: 'Example Student', date: '2026-12-18', isToday: false } ]);
});
test('approved leave suppresses a stale absence flag', async () => {
  assert.deepEqual(await parentAbsenceNotices({ children: [child], today, attendance: coll([makeRow(11)]),
    leaves: coll([{ student_id: 11, from_date: today, to_date: today }], (filter) => assert.equal(filter.status, 'approved')),
  }), []);
});
test('the three supported languages interpolate the student without a provider', () => {
  for (const lang of ['en', 'hi', 'te']) {
    assert.match(translator(lang)('childAbsentToday', { name: 'Example Student' }), /Example Student/);
    assert.notEqual(translator(lang)('absenceNoticeTeacherHint'), 'absenceNoticeTeacherHint');
  }
});
