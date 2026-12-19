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

const copy = {
  "en": {
    "absenceNotices": "Attendance notices",
    "childAbsentToday": "Your child {name} was marked absent today.",
    "childAbsentOnDate": "Your child {name} was marked absent on {date}.",
    "absenceNoticeTeacherHint": "Saving an absence for today posts an alert in the linked parent\u2019s portal. Approved leave does not trigger an alert."
  },
  "hi": {
    "absenceNotices": "\u0909\u092a\u0938\u094d\u0925\u093f\u0924\u093f \u0938\u0942\u091a\u0928\u093e\u090f\u0901",
    "childAbsentToday": "\u0906\u092a\u0915\u0947 \u092c\u091a\u094d\u091a\u0947 {name} \u0915\u0940 \u0906\u091c \u0905\u0928\u0941\u092a\u0938\u094d\u0925\u093f\u0924\u093f \u0926\u0930\u094d\u091c \u0915\u0940 \u0917\u0908 \u0939\u0948\u0964",
    "childAbsentOnDate": "\u0906\u092a\u0915\u0947 \u092c\u091a\u094d\u091a\u0947 {name} \u0915\u0940 {date} \u0915\u094b \u0905\u0928\u0941\u092a\u0938\u094d\u0925\u093f\u0924\u093f \u0926\u0930\u094d\u091c \u0915\u0940 \u0917\u0908 \u0925\u0940\u0964",
    "absenceNoticeTeacherHint": "\u0906\u091c \u0915\u0940 \u0905\u0928\u0941\u092a\u0938\u094d\u0925\u093f\u0924\u093f \u0938\u0939\u0947\u091c\u0928\u0947 \u092a\u0930 \u091c\u0941\u0921\u093c\u0947 \u0905\u092d\u093f\u092d\u093e\u0935\u0915 \u0915\u0947 \u092a\u094b\u0930\u094d\u091f\u0932 \u092e\u0947\u0902 \u0938\u0942\u091a\u0928\u093e \u0926\u093f\u0916\u093e\u0908 \u0926\u0947\u0917\u0940\u0964 \u0938\u094d\u0935\u0940\u0915\u0943\u0924 \u0905\u0935\u0915\u093e\u0936 \u092a\u0930 \u0938\u0942\u091a\u0928\u093e \u0928\u0939\u0940\u0902 \u091c\u093e\u090f\u0917\u0940\u0964"
  },
  "te": {
    "absenceNotices": "\u0c39\u0c3e\u0c1c\u0c30\u0c41 \u0c38\u0c42\u0c1a\u0c28\u0c32\u0c41",
    "childAbsentToday": "\u0c2e\u0c40 \u0c2a\u0c3f\u0c32\u0c4d\u0c32\u0c32\u0c41 {name} \u0c08 \u0c30\u0c4b\u0c1c\u0c41 \u0c17\u0c48\u0c30\u0c4d\u0c39\u0c3e\u0c1c\u0c30\u0c41\u0c17\u0c3e \u0c28\u0c2e\u0c4b\u0c26\u0c2f\u0c4d\u0c2f\u0c3e\u0c30\u0c41.",
    "childAbsentOnDate": "\u0c2e\u0c40 \u0c2a\u0c3f\u0c32\u0c4d\u0c32\u0c32\u0c41 {name} {date} \u0c28 \u0c17\u0c48\u0c30\u0c4d\u0c39\u0c3e\u0c1c\u0c30\u0c41\u0c17\u0c3e \u0c28\u0c2e\u0c4b\u0c26\u0c2f\u0c4d\u0c2f\u0c3e\u0c30\u0c41.",
    "absenceNoticeTeacherHint": "\u0c08 \u0c30\u0c4b\u0c1c\u0c41 \u0c17\u0c48\u0c30\u0c4d\u0c39\u0c3e\u0c1c\u0c30\u0c41\u0c28\u0c41 \u0c38\u0c47\u0c35\u0c4d \u0c1a\u0c47\u0c38\u0c4d\u0c24\u0c47 \u0c38\u0c02\u0c2c\u0c02\u0c27\u0c3f\u0c24 \u0c24\u0c32\u0c4d\u0c32\u0c3f\u0c26\u0c02\u0c21\u0c4d\u0c30\u0c41\u0c32 \u0c2a\u0c4b\u0c30\u0c4d\u0c1f\u0c32\u0c4d\u200c\u0c32\u0c4b \u0c38\u0c42\u0c1a\u0c28 \u0c15\u0c28\u0c3f\u0c2a\u0c3f\u0c38\u0c4d\u0c24\u0c41\u0c02\u0c26\u0c3f. \u0c06\u0c2e\u0c4b\u0c26\u0c3f\u0c02\u0c1a\u0c3f\u0c28 \u0c38\u0c46\u0c32\u0c35\u0c41\u0c15\u0c41 \u0c38\u0c42\u0c1a\u0c28 \u0c30\u0c3e\u0c26\u0c41."
  }
};

function absenceTranslator(lang) {
  const table = Object.hasOwn(copy, lang) ? copy[lang] : copy.en;
  return (key, args = {}) => table[key].replace(/\{(name|date)\}/g, (match, variable) => args[variable] ?? match);
}
module.exports = { attendanceUpdate, parentAbsenceNotices, absenceTranslator };
