'use strict';

// Interface labels in English, Hindi and Telugu. Missing keys fall back to English, then to the key itself.
const dict = {
  en: {
    absenceNotices: "Attendance notices",
    childAbsentToday: "Your child {name} was marked absent today.",
    childAbsentOnDate: "Your child {name} was marked absent on {date}.",
    absenceNoticeTeacherHint: "Saving an absence for today posts an alert in the linked parent’s portal. Approved leave does not trigger an alert.",
    dashboard: 'Dashboard', students: 'Students', teachers: 'Teachers', parents: 'Parents',
    users: 'Users', classes: 'Classes', subjects: 'Subjects', exams: 'Exams',
    attendance: 'Attendance', marks: 'Marks Entry', homework: 'Homework', notices: 'Notices',
    calendar: 'Academic Calendar', timetable: 'Timetable', reportCard: 'Report Card',
    leave: 'Leave Applications', grievances: 'Grievances & Suggestions',
    mdm: 'Mid-Day Meal (PM POSHAN)', scholarships: 'Scholarships',
    entitlements: 'Free Textbooks & Uniforms', reports: 'Attendance Reports',
    staffAttendance: 'Staff Attendance', auditLog: 'Audit Log', schoolProfile: 'School Profile',
    profile: 'My Profile', changePassword: 'Change Password', logout: 'Logout', login: 'Login',
    username: 'Username', password: 'Password', welcome: 'Welcome', myChildren: 'My Children',
    headmaster: 'Headmaster', teacher: 'Teacher', student: 'Student', parent: 'Parent',
    present: 'Present', absent: 'Absent', onLeave: 'Leave', save: 'Save',
    myStudents: 'My Students', applyLeave: 'Apply for Leave', loginTitle: 'Sign in to your account',
    loginHint: 'Use the username and password given by your school.',
    // Landing page & role login
    home: 'Home', language: 'Language',
    schoolPortal: 'School Portal', india: 'India', ourSchool: 'Our school', schemesNav: 'Schemes', eventsNav: 'Events',
    accessPortal: 'Access portal', choosePortal: 'Choose your portal',
    previousQuote: 'Previous quote', nextQuote: 'Next quote',
    forgotHint: 'Forgot your password? Ask the school office or headmaster to reset it.',
    tagline: 'Quality education for every child',
    hl_free: 'Free education', hl_free_d: 'Class 6 to 10',
    hl_meal: 'Hot mid-day meal', hl_meal_d: 'Every school day',
    hl_books: 'Free books & uniform', hl_books_d: 'For every student',
    hl_digital: 'Digital school', hl_digital_d: 'Attendance & marks online',
    loginAs: 'Log in as {role}', chooseRole: 'Choose your role',
    headmasterDesc: 'Manage the school, staff, reports and government schemes',
    teacherDesc: 'Mark attendance, enter marks, give homework, approve leave',
    studentDesc: 'See your attendance, report card, homework and timetable',
    parentDesc: "Follow your child's progress and apply for leave online",
    roleHint_headmaster: 'Headmaster / school administrator account.',
    roleHint_teacher: 'Use the username given to you by the headmaster.',
    roleHint_student: "Ask your class teacher if you don't know your username.",
    roleHint_parent: 'One parent account shows all your children studying in this school.',
    wrongRole: 'This account is not a {role} account. Please choose the correct role above.',
    thoughtForDay: 'Thought for the day', wordsToInspire: 'Words to inspire',
    aboutSchool: 'About our school', facilities: 'Facilities', usefulInfo: 'Useful information',
    schemes: 'Government schemes for students', upcomingEvents: 'Upcoming events',
    schoolTimings: 'School timings', contact: 'Contact', address: 'Address',
    childHelpline: 'Child helpline (CHILDLINE)', emergency: 'Emergency',
    admissions: 'Admissions',
    admissionsText: 'Education is free and compulsory for children aged 6–14 under the RTE Act. Parents can visit the school office with the birth certificate and Aadhaar card of the child.',
    scheme_mdm: 'PM POSHAN – free hot cooked mid-day meal every school day',
    scheme_books: 'Free textbooks and uniforms under Samagra Shiksha',
    scheme_scholar: 'Pre-matric and NMMS scholarships for eligible students',
    scheme_rte: 'Right to Education (RTE) – free and compulsory schooling up to class 8',
    scheme_apaar: 'APAAR ID – a lifelong digital academic ID for every student',
    noEvents: 'No upcoming events.', viewAll: 'View all',
    // Registration
    register: 'Register', registerAs: 'Register as', newHere: 'New here?', createAccount: 'Create an account',
    registerNote: 'Your class teacher will verify your details before your account is activated.',
    registerNote_teacher: 'The headmaster will verify your details before your account is activated.',
    alreadyHaveAccount: 'Already have an account?', registrations: 'Registrations',
    fullName: 'Full name', mobile: 'Mobile number', emailOptional: 'Email (optional)',
    chooseUsername: 'Choose a username', confirmPassword: 'Confirm password',
    passwordRule: 'At least 8 characters with letters and numbers.',
    usernameRule: '3–30 characters: small letters, numbers, dot, dash or underscore.',
    class: 'Class', selectClass: 'Select class', select: 'Select', dob: 'Date of birth', gender: 'Gender',
    boy: 'Boy', girl: 'Girl', other: 'Other',
    admissionNoOptional: 'Admission number (if already admitted)', guardianName: 'Parent / guardian name',
    guardianPhone: 'Parent / guardian mobile', childrenAdm: "Your children's admission numbers",
    childrenHint: "Separate with commas. Ask the class teacher if you don't know them.",
    relation: 'Relation', father: 'Father', mother: 'Mother', guardian: 'Guardian',
    employeeId: 'Employee ID', designation: 'Designation', designationHint: 'e.g. School Assistant (Maths), SGT, PET',
    qualification: 'Qualification', submitRegistration: 'Submit registration',
    registrationReceived: 'Registration received! You can log in once the school verifies your details.',
    pendingApproval: 'Your registration is still waiting for verification (by the class teacher for students and parents, by the headmaster for teachers). Please try again later.',
    registrationRejected: 'Your registration was not approved. Please contact the school office.',
    err_username: 'Username must be 3–30 characters: small letters, numbers, dot, dash or underscore.',
    err_taken: 'That username is already taken. Please choose another.',
    err_name: 'Please enter your full name.', err_phone: 'Enter a valid 10-digit mobile number.',
    err_email: 'Enter a valid email address.',
    err_password: 'Password must be at least 8 characters, contain letters and numbers, and must not contain the username.',
    err_mismatch: 'Passwords do not match.', err_class: 'Please select a class.', err_dob: 'Enter a valid date of birth.',
    err_children: "Enter at least one child's admission number.",
    err_rate: 'Too many registrations from this device. Please try again later.',
    // Navigation & interface
    sec_overview: 'Overview', sec_people: 'People', sec_academics: 'Academics', sec_welfare: 'Welfare schemes',
    sec_communication: 'Communication', sec_admin: 'Administration', sec_classroom: 'Classroom', sec_requests: 'Requests',
    sec_learning: 'Learning', sec_school: 'School', sec_account: 'Account',
    goodMorning: 'Good morning', goodAfternoon: 'Good afternoon', goodEvening: 'Good evening',
    quickJump: 'Search pages…', quickJumpHint: 'Type to find a page, then press Enter', noResults: 'No matching pages',
    themeToggle: 'Switch light / dark theme', skipToContent: 'Skip to content', showPassword: 'Show password',
    hidePassword: 'Hide password', close: 'Close', menu: 'Menu', collapseMenu: 'Collapse or expand menu', backToTop: 'Back to top',
    howTitle: 'How it works', howSub: 'From registration to daily learning in four simple steps',
    step1_t: 'Register online', step1_d: 'Students, parents and teachers fill in a short form.',
    step2_t: 'School verifies', step2_d: 'The class teacher verifies students and parents; the headmaster verifies teachers.',
    step3_t: 'Log in by role', step3_d: 'Choose Student, Parent, Teacher or Headmaster and sign in.',
    step4_t: 'Learn and track', step4_d: 'See attendance, marks, homework and notices every day.',
    pauseAnim: 'Pause animation', playAnim: 'Play animation', getStarted: 'Get started', cancel: 'Cancel', confirm: 'Confirm',
    more: 'More', shortcuts: 'Keyboard shortcuts', search: 'Search', results: 'results', all: 'All',
  },
  hi: {
    absenceNotices: "उपस्थिति सूचनाएँ",
    childAbsentToday: "आपके बच्चे {name} की आज अनुपस्थिति दर्ज की गई है।",
    childAbsentOnDate: "आपके बच्चे {name} की {date} को अनुपस्थिति दर्ज की गई थी।",
    absenceNoticeTeacherHint: "आज की अनुपस्थिति सहेजने पर जुड़े अभिभावक के पोर्टल में सूचना दिखाई देगी। स्वीकृत अवकाश पर सूचना नहीं जाएगी।",
    dashboard: 'डैशबोर्ड', students: 'विद्यार्थी', teachers: 'शिक्षक', parents: 'अभिभावक',
    users: 'उपयोगकर्ता', classes: 'कक्षाएँ', subjects: 'विषय', exams: 'परीक्षाएँ',
    attendance: 'उपस्थिति', marks: 'अंक प्रविष्टि', homework: 'गृहकार्य', notices: 'सूचनाएँ',
    calendar: 'शैक्षणिक कैलेंडर', timetable: 'समय सारिणी', reportCard: 'प्रगति पत्र',
    leave: 'अवकाश आवेदन', grievances: 'शिकायत एवं सुझाव',
    mdm: 'मध्याह्न भोजन (पीएम पोषण)', scholarships: 'छात्रवृत्ति',
    entitlements: 'निःशुल्क पुस्तकें एवं गणवेश', reports: 'उपस्थिति रिपोर्ट',
    staffAttendance: 'स्टाफ उपस्थिति', auditLog: 'ऑडिट लॉग', schoolProfile: 'विद्यालय विवरण',
    profile: 'मेरी प्रोफ़ाइल', changePassword: 'पासवर्ड बदलें', logout: 'लॉग आउट', login: 'लॉग इन',
    username: 'उपयोगकर्ता नाम', password: 'पासवर्ड', welcome: 'स्वागत है', myChildren: 'मेरे बच्चे',
    headmaster: 'प्रधानाध्यापक', teacher: 'शिक्षक', student: 'विद्यार्थी', parent: 'अभिभावक',
    present: 'उपस्थित', absent: 'अनुपस्थित', onLeave: 'अवकाश', save: 'सहेजें',
    myStudents: 'मेरे विद्यार्थी', applyLeave: 'अवकाश हेतु आवेदन', loginTitle: 'अपने खाते में लॉग इन करें',
    loginHint: 'विद्यालय द्वारा दिया गया उपयोगकर्ता नाम और पासवर्ड प्रयोग करें।',
    home: 'मुख्य पृष्ठ', language: 'भाषा',
    schoolPortal: 'विद्यालय पोर्टल', india: 'भारत', ourSchool: 'हमारा विद्यालय', schemesNav: 'योजनाएँ', eventsNav: 'कार्यक्रम',
    accessPortal: 'पोर्टल खोलें', choosePortal: 'अपना पोर्टल चुनें',
    previousQuote: 'पिछला विचार', nextQuote: 'अगला विचार',
    forgotHint: 'पासवर्ड भूल गए? इसे रीसेट करने के लिए विद्यालय कार्यालय या प्रधानाध्यापक से संपर्क करें।',
    tagline: 'हर बच्चे के लिए गुणवत्तापूर्ण शिक्षा',
    hl_free: 'निःशुल्क शिक्षा', hl_free_d: 'कक्षा 6 से 10',
    hl_meal: 'गर्म मध्याह्न भोजन', hl_meal_d: 'हर विद्यालय दिवस',
    hl_books: 'मुफ़्त किताबें व वर्दी', hl_books_d: 'हर विद्यार्थी के लिए',
    hl_digital: 'डिजिटल विद्यालय', hl_digital_d: 'उपस्थिति व अंक ऑनलाइन',
    loginAs: '{role} के रूप में लॉग इन करें', chooseRole: 'चुनें कि आप कौन हैं',
    headmasterDesc: 'विद्यालय, स्टाफ, रिपोर्ट और सरकारी योजनाओं का प्रबंधन',
    teacherDesc: 'उपस्थिति, अंक प्रविष्टि, गृहकार्य और अवकाश स्वीकृति',
    studentDesc: 'अपनी उपस्थिति, प्रगति पत्र, गृहकार्य और समय सारिणी देखें',
    parentDesc: 'अपने बच्चे की प्रगति देखें और ऑनलाइन अवकाश आवेदन करें',
    roleHint_headmaster: 'प्रधानाध्यापक / विद्यालय प्रशासक खाता।',
    roleHint_teacher: 'प्रधानाध्यापक द्वारा दिया गया उपयोगकर्ता नाम प्रयोग करें।',
    roleHint_student: 'उपयोगकर्ता नाम न पता हो तो अपने कक्षा शिक्षक से पूछें।',
    roleHint_parent: 'एक अभिभावक खाते में इस विद्यालय में पढ़ने वाले आपके सभी बच्चे दिखते हैं।',
    wrongRole: 'यह {role} खाता नहीं है। कृपया ऊपर सही भूमिका चुनें।',
    thoughtForDay: 'आज का सुविचार', wordsToInspire: 'प्रेरक विचार',
    aboutSchool: 'हमारे विद्यालय के बारे में', facilities: 'सुविधाएँ', usefulInfo: 'उपयोगी जानकारी',
    schemes: 'विद्यार्थियों के लिए सरकारी योजनाएँ', upcomingEvents: 'आगामी कार्यक्रम',
    schoolTimings: 'विद्यालय का समय', contact: 'संपर्क', address: 'पता',
    childHelpline: 'चाइल्ड हेल्पलाइन (CHILDLINE)', emergency: 'आपातकाल',
    admissions: 'प्रवेश',
    admissionsText: 'शिक्षा का अधिकार (RTE) अधिनियम के अंतर्गत 6–14 वर्ष के बच्चों के लिए शिक्षा निःशुल्क और अनिवार्य है। अभिभावक बच्चे के जन्म प्रमाण पत्र और आधार कार्ड के साथ विद्यालय कार्यालय आएँ।',
    scheme_mdm: 'पीएम पोषण – हर विद्यालय दिवस पर निःशुल्क गर्म पका हुआ मध्याह्न भोजन',
    scheme_books: 'समग्र शिक्षा के अंतर्गत निःशुल्क पाठ्यपुस्तकें और गणवेश',
    scheme_scholar: 'पात्र विद्यार्थियों के लिए प्री-मैट्रिक और NMMS छात्रवृत्ति',
    scheme_rte: 'शिक्षा का अधिकार (RTE) – कक्षा 8 तक निःशुल्क और अनिवार्य शिक्षा',
    scheme_apaar: 'अपार (APAAR) आईडी – हर विद्यार्थी के लिए आजीवन डिजिटल शैक्षणिक पहचान',
    noEvents: 'कोई आगामी कार्यक्रम नहीं।', viewAll: 'सभी देखें',
    register: 'पंजीकरण', registerAs: 'इस रूप में पंजीकरण करें', newHere: 'नए उपयोगकर्ता?', createAccount: 'खाता बनाएँ',
    registerNote: 'खाता सक्रिय होने से पहले आपके कक्षा शिक्षक आपके विवरण की जाँच करेंगे।',
    registerNote_teacher: 'खाता सक्रिय होने से पहले प्रधानाध्यापक आपके विवरण की जाँच करेंगे।',
    alreadyHaveAccount: 'पहले से खाता है?', registrations: 'पंजीकरण अनुरोध',
    fullName: 'पूरा नाम', mobile: 'मोबाइल नंबर', emailOptional: 'ईमेल (वैकल्पिक)',
    chooseUsername: 'उपयोगकर्ता नाम चुनें', confirmPassword: 'पासवर्ड की पुष्टि करें',
    passwordRule: 'कम से कम 8 अक्षर, जिनमें अक्षर और अंक दोनों हों।',
    usernameRule: '3–30 अक्षर: छोटे अंग्रेज़ी अक्षर, अंक, बिंदु, डैश या अंडरस्कोर।',
    class: 'कक्षा', sele…8546 tokens truncated…t.id) }, status: 'approved',
    from_date: { $lte: date }, to_date: { $gte: date },
  }));
  const ops = students.map((student) => attendanceUpdate({
    studentId: student.id, teacherId: req.user.id, date, today,
    status: req.body[`status_${student.id}`], approvedLeave: approvedLeave.has(student.id),
  })).filter(Boolean);
  // Upserts are idempotent, so re-submitting after a partial failure saves the remaining rows.
  if (ops.length) await col('attendance').bulkWrite(ops, { ordered: false });
  req.flash('success', `Attendance saved for ${ops.length} student(s) on ${date}.`);
  res.redirect(`/teacher/attendance?class_id=${classId}&date=${date}`);
});

/* ---------------- Marks entry (subject teacher) ---------------- */

router.get('/marks', async (req, res) => {
  const [assignments, exams] = await Promise.all([
    A.teacherAssignments(req.user.id),
    col('exams').find({ academic_year: academicYear() }, { projection: { _id: 0 } }).sort({ exam_date: 1, id: 1 }).toArray(),
  ]);
  const examId = toInt(req.query.exam_id);
  const [classId, subjectId] = String(req.query.assignment || '').split('-').map((x) => toInt(x));
  const assignment = assignments.find((a) => a.class_id === classId && a.subject_id === subjectId) || null;
  const exam = exams.find((e) => e.id === examId) || null;
  let students = [];
  if (assignment && exam) {
    const rows = await col('marks').find({ exam_id: exam.id, subject_id: subjectId }).toArray();
    const existing = Object.fromEntries(rows.map((r) => [r.student_id, r.marks_obtained]));
    students = (await A.studentsInClass(classId)).map((s) => ({ ...s, marks: existing[s.id] ?? '' }));
  }
  res.render('teacher/marks', { title: 'Marks Entry', assignments, exams, exam, assignment, students });
});

router.post('/marks', async (req, res) => {
  const examId = toInt(req.body.exam_id);
  const classId = toInt(req.body.class_id);
  const subjectId = toInt(req.body.subject_id);
  const [exam, assignments] = await Promise.all([col('exams').findOne({ id: examId }), A.teacherAssignments(req.user.id)]);
  const allowed = assignments.some((a) => a.class_id === classId && a.subject_id === subjectId);
  const back = `/teacher/marks?exam_id=${examId}&assignment=${classId}-${subjectId}`;
  if (!exam || !allowed) {
    req.flash('error', 'You can only enter marks for subjects assigned to you.');
    return res.redirect('/teacher/marks');
  }
  const invalid = [];
  const ops = [];
  let saved = 0;
  for (const s of await A.studentsInClass(classId)) {
    const key = { exam_id: examId, student_id: s.id, subject_id: subjectId };
    const raw = String(req.body[`marks_${s.id}`] ?? '').trim();
    if (raw === '') {
      ops.push({ deleteOne: { filter: key } });
      continue;
    }
    const m = Number(raw);
    if (!Number.isFinite(m) || m < 0 || m > exam.max_marks) {
      invalid.push(s.full_name);
      continue;
    }
    ops.push({ updateOne: { filter: key, update: { $set: { marks_obtained: Math.round(m * 10) / 10, entered_by: req.user.id } }, upsert: true } });
    saved++;
  }
  if (ops.length) await col('marks').bulkWrite(ops, { ordered: false });
  if (invalid.length) req.flash('error', `Marks must be between 0 and ${exam.max_marks}. Not saved for: ${invalid.join(', ')}`);
  req.flash('success', `Marks saved for ${saved} student(s).`);
  res.redirect(back);
});

/* ---------------- Homework ---------------- */

router.get('/homework', async (req, res) => {
  const list = await col('homework').find({ teacher_id: req.user.id }, { projection: { _id: 0 } }).sort({ id: -1 }).limit(100).toArray();
  const [subjects, classes, assignments] = await Promise.all([
    byIds('subjects', list.map((h) => h.subject_id)), byIds('classes', list.map((h) => h.class_id)), A.teacherAssignments(req.user.id),
  ]);
  const rows = list.filter((h) => subjects.has(h.subject_id) && classes.has(h.class_id)).map((h) => {
    const c = classes.get(h.class_id);
    return { ...h, due_date: h.due_date || null, subject_name: subjects.get(h.subject_id).name, class_name: c.name, section: c.section };
  });
  res.render('teacher/homework', { title: 'Homework', rows, assignments, today: localDate() });
});

router.post('/homework', async (req, res) => {
  const [classId, subjectId] = String(req.body.assignment || '').split('-').map((x) => toInt(x));
  const allowed = (await A.teacherAssignments(req.user.id)).some((a) => a.class_id === classId && a.subject_id === subjectId);
  const title = str(req.body.title, 150);
  const due = str(req.body.due_date, 10);
  if (!allowed || !title || (due && !isValidDate(due))) {
    req.flash('error', 'Choose one of your class/subject assignments, a title and a valid due date.');
    return res.redirect('/teacher/homework');
  }
  await insertWithId('homework', {
    class_id: classId, subject_id: subjectId, teacher_id: req.user.id, title,
    description: str(req.body.description, 3000) || null, due_date: due || null, created_at: nowLocal(),
  });
  req.flash('success', 'Homework posted. Students and parents can see it now.');
  res.redirect('/teacher/homework');
});

router.post('/homework/:id/delete', async (req, res) => {
  const r = await col('homework').deleteOne({ id: toInt(req.params.id), teacher_id: req.user.id });
  req.flash(r.deletedCount ? 'success' : 'error', r.deletedCount ? 'Homework deleted.' : 'Homework not found.');
  res.redirect('/teacher/homework');
});

/* ---------------- Students ---------------- */

router.get('/students', async (req, res) => {
  const classes = await A.teacherClasses(req.user.id);
  const classId = classes.some((c) => c.id === toInt(req.query.class_id)) ? toInt(req.query.class_id) : (classes[0] && classes[0].id);
  let students = [];
  if (classId) {
    const list = await A.studentsInClass(classId);
    students = await Promise.all(list.map(async (s) => ({ ...s, att: await A.attendanceSummary(s.id) })));
  }
  res.render('teacher/students', { title: 'My Students', classes, classId, students });
});

router.get('/students/:id', async (req, res) => {
  const id = toInt(req.params.id);
  if (!(await A.teacherCanViewStudent(req.user.id, id))) {
    return res.status(403).render('error', { title: 'Access denied', status: 403, message: 'This student is not in any of your classes.' });
  }
  const overview = await A.studentOverview(id, monthParam(req.query.month));
  res.render('teacher/student_detail', { title: overview.student.full_name, overview });
});

/* ---------------- Leave requests ---------------- */

/** Leave request `id` if it belongs to a student in one of this teacher's own classes. */
async function ownLeave(teacherId, id) {
  const lr = await col('leave_requests').findOne({ id });
  if (!lr) return null;
  const s = await col('users').findOne({ id: lr.student_id, role: 'student' }, { projection: { class_id: 1 } });
  if (!s || !s.class_id) return null;
  const cls = await col('classes').findOne({ id: s.class_id, class_teacher_id: teacherId });
  return cls ? lr : null;
}

router.get('/leaves', async (req, res) => {
  const classes = await col('classes').find({ class_teacher_id: req.user.id }).toArray();
  const students = classes.length
    ? await col('users').find({ role: 'student', class_id: { $in: classes.map((c) => c.id) } }, { projection: { _id: 0, id: 1, full_name: 1, roll_no: 1, class_id: 1 } }).toArray()
    : [];
  const studentMap = new Map(students.map((s) => [s.id, s]));
  const classMap = new Map(classes.map((c) => [c.id, c]));
  const list = students.length
    ? await col('leave_requests').aggregate([
      { $match: { student_id: { $in: students.map((s) => s.id) } } },
      { $addFields: { notPending: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] } } },
      { $sort: { notPending: 1, from_date: -1, id: -1 } },
      { $limit: 200 },
      { $project: { _id: 0, notPending: 0 } },
    ]).toArray()
    : [];
  const parents = await byIds('users', list.map((l) => l.requested_by), { id: 1, full_name: 1, phone: 1 });
  const rows = list.map((lr) => {
    const s = studentMap.get(lr.student_id);
    const c = classMap.get(s.class_id);
    const p = parents.get(lr.requested_by);
    return {
      ...lr, student_name: s.full_name, roll_no: s.roll_no ?? null, class_name: c.name, section: c.section,
      parent_name: p ? p.full_name : null, parent_phone: p ? p.phone || null : null,
    };
  });
  res.render('teacher/leaves', { title: 'Leave Applications', rows });
});

router.post('/leaves/:id', async (req, res) => {
  const status = ['approved', 'rejected'].includes(req.body.status) ? req.body.status : null;
  const lr = await ownLeave(req.user.id, toInt(req.params.id));
  if (!lr || !status) {
    req.flash('error', 'Leave application not found.');
    return res.redirect('/teacher/leaves');
  }
  await col('leave_requests').updateOne({ id: lr.id }, { $set: { status, reviewed_by: req.user.id, reviewed_at: nowLocal() } });
  if (status === 'approved') {
    // Convert already-recorded absences in the leave period into approved leave; fill unmarked days with leave.
    const end = lr.to_date < localDate() ? lr.to_date : localDate();
    const ops = [];
    for (let d = lr.from_date; d <= end; d = addDays(d, 1)) {
      if (dayOfWeek(d) === 0) continue;
      const key = { student_id: lr.student_id, date: d };
      ops.push({ updateOne: { filter: key, update: { $setOnInsert: { status: 'L', marked_by: req.user.id } }, upsert: true } });
      ops.push({ updateOne: { filter: { ...key, status: 'A' }, update: { $set: { status: 'L' }, $unset: { parent_absence_notice: '' } } } });
    }
    if (ops.length) await col('attendance').bulkWrite(ops, { ordered: true });
  }
  req.flash('success', `Leave ${status}.`);
  res.redirect('/teacher/leaves');
});

router.get('/timetable', async (req, res) => {
  res.render('teacher/timetable', { title: 'My Timetable', timetable: await A.timetableForTeacher(req.user.id) });
});

/* ---------------- Self-registrations: class teacher verifies students and parents of their class ---------------- */

require('./registrationReview')(router, '/teacher/registrations');

module.exports = router;
module.exports.dashboard = dashboard;
