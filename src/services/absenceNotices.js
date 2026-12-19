'use strict';

const { addDays } = require('../utils');
const NOTICE_WINDOW_DAYS = 7;

/** Build a write for one roster member. The notice flag and attendance status
 * are written atomically on the same student/day row. No extra messages can
 * be created by retrying the attendance save.
 */
function attendanceUpdate({ studentId, teacherId, date, today, status, approvedLeave }) {
  if (!['P', 'A', 'L'].includes(status)) return null;
  const update = { $set: { status, marked_by: teacherId } };
  if (status === 'A' && date === today && !approvedLeave) {
    update.$set.parent_absence_notice = true;
  } else if (status !== 'A' || approvedLeave) {
    update.$unset = { parent_absence_notice: '' };
  }
  return { updateOne: { filter: { student_id: studentId, date }, update, upsert: true } };
}

/** Scope retrieval and display to links the authenticated parent currently has. */
async function parentAbsenceNotices({ children, today, attendance, leaves }) {
  const studentIds = children.map(({ id }) => id);
  if (!studentIds.length) return [];
  const first = addDays(today, -(NOTICE_WINDOW_DAYS - 1));
  const [rows, approved] = await Promise.all([
    attendance.find({
      student_id: { $in: studentIds }, status: 'A', parent_absence_notice: true,
      date: { $gte: first, $lte: today },
    }, { projection: { _id: 0, student_id: 1, date: 1 } }).sort({ date: -1, student_id: 1 }).toArray(),
    leaves.find({
      student_id: { $in: studentIds }, status: 'approved', from_date: { $lte: today }, to_date: { $gte: first },
    }, { projection: { _id: 0, student_id: 1, from_date: 1, to_date: 1 } }).toArray(),
  ]);
  const linked = new Map(children.map((child) => [child.id, child.full_name]));
  const seen = new Set();
  return rows.flatMap((row) => {
    const key = `${row.student_id}:${row.date}`;
    if (!linked.has(row.student_id) || row.date < first || row.date > today || seen.has(key) ||
        approved.some((leave) => leave.student_id === row.student_id &&
          leave.from_date <= row.date && row.date <= leave.to_date)) return [];
    seen.add(key);
    return [{ studentId: row.student_id, childName: linked.get(row.student_id), date: row.date,
      isToday: row.date === today }];
  });
}

module.exports = { attendanceUpdate, parentAbsenceNotices };
