// ===== CONFIG =====
// ใส่ค่าจาก Supabase ของคุณตรงนี้
const SUPABASE_URL = 'https://poxmscfmrlphpfpeugym.supabase.co';
const SUPABASE_KEY = 'sb_publishable_qSgllFIrTImWZyTyQc_1kQ_CpwM_nrH';

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ===== LANGUAGE =====
let lang = 'th';
const I18N = {
  th: {
    tabLogin:'เข้าสู่ระบบ', tabRegister:'สมัครสมาชิก',
    emailLabel:'อีเมล', pwLabel:'รหัสผ่าน',
    nameLabel:'ชื่อ-นามสกุล', stdIdLabel:'รหัสนักศึกษา',
    loginBtn:'เข้าสู่ระบบ', registerBtn:'สมัครสมาชิก',
    regSuccess:'สมัครสำเร็จ! กรุณาตรวจสอบอีเมลเพื่อยืนยัน',
    navHome:'🏠 หน้าแรก', navCheckin:'✅ เช็คชื่อ', navLeave:'📋 ลา',
    navAssign:'📤 ส่งงาน', navMsg:'💬 ติดต่อ',
    announceTitle:'📢 ประกาศ', myAttend:'📊 การเข้าเรียนของฉัน',
    checkinTitle:'✅ เช็คชื่อเข้าเรียน',
    checkinDesc:'กรอกรหัส 4 หลักที่อาจารย์แสดงหน้าชั้นเรียน',
    checkinBtn:'ยืนยันการเข้าเรียน',
    checkinNote:'⏰ รหัสใช้ได้เฉพาะในช่วงเวลาเรียนเท่านั้น เลยเวลาถือว่าขาด',
    myHistory:'ประวัติการเข้าเรียน',
    leaveTitle:'📋 แจ้งลา', leaveDateLabel:'วันที่ลา',
    leaveReasonLabel:'เหตุผล', leaveBtn:'ส่งใบลา',
    leaveNote:'⚠️ ต้องแจ้งลาก่อนถึงวันเรียน เลยเวลาถือว่าขาด',
    myLeaves:'ประวัติการลา',
    assignTitle:'📤 งานที่มอบหมาย',
    msgTitle:'💬 ติดต่ออาจารย์', msgLabel:'ข้อความ',
    msgBtn:'ส่งข้อความ', msgHistory:'ข้อความที่ส่งแล้ว',
    tNavDash:'📊 ภาพรวม', tNavPin:'🔑 รหัส', tNavRoster:'📋 รายชื่อ',
    tNavAnnounce:'📢 ประกาศ', tNavAssign:'📝 งาน', tNavInbox:'💬 กล่องข้อความ',
    todaySummary:'สรุปวันนี้', recentActivity:'กิจกรรมล่าสุด',
    pinTitle:'🔑 รหัสเช็คชื่อคาบนี้',
    pinDesc:'ตั้งรหัส 4 หลัก แล้วแสดงให้นักศึกษาเห็นหน้าชั้นเรียน',
    pinInputLabel:'รหัส 4 หลัก', randomPin:'🎲 สุ่มรหัส',
    openCheckin:'✅ เปิดให้เช็คชื่อ', closeCheckin:'🔒 ปิดรับ',
    rosterTitle:'📋 รายชื่อ', exportBtn:'📥 Excel',
    annTitle:'📢 โพสต์ประกาศ', annTitleLabel:'หัวข้อ',
    annBodyLabel:'รายละเอียด', annPost:'โพสต์ประกาศ',
    createAssign:'📝 สร้างงาน', assignTitleLabel:'ชื่องาน',
    assignDescLabel:'คำอธิบาย', assignDueLabel:'กำหนดส่ง',
    assignCreate:'สร้างงาน', inboxTitle:'💬 กล่องข้อความนักศึกษา',
    schedule:'ทุกพฤหัสบดี 12:30–16:00',
    courseTh:'คอมพิวเตอร์และเทคโนโลยีดิจิทัลเพื่ออาชีพทางภาษาอังกฤษ',
    signout:'ออกจากระบบ',
    mPresent:'มาเรียน', mLeave:'ลา', mAbsent:'ขาด',
    present:'มาเรียน', leave:'ลา', absent:'ขาด', pending:'รอพิจารณา',
    submitted:'ส่งแล้ว', notSubmit:'ยังไม่ส่ง',
    noAnnounce:'ยังไม่มีประกาศ', noAssign:'ยังไม่มีงาน',
    noMsg:'ยังไม่มีข้อความ', noRoster:'ไม่พบข้อมูล',
    checkinSuccess:'✅ เช็คชื่อสำเร็จ!',
    checkinFail:'❌ รหัสไม่ถูกต้อง หรือยังไม่เปิดรับเช็คชื่อ',
    alreadyChecked:'⚠️ คุณเช็คชื่อแล้วในคาบนี้',
    leaveSuccess:'✅ ส่งใบลาสำเร็จ',
    leaveFail:'❌ ไม่สามารถส่งใบลาได้ กรุณาตรวจสอบวันที่',
    msgSuccess:'✅ ส่งข้อความสำเร็จ',
    annSuccess:'✅ โพสต์ประกาศสำเร็จ',
    assignSuccess:'✅ สร้างงานสำเร็จ',
    pinOpened:'✅ เปิดรับเช็คชื่อแล้ว รหัส:',
    pinClosed:'🔒 ปิดรับเช็คชื่อแล้ว',
  },
  en: {
    tabLogin:'Login', tabRegister:'Register',
    emailLabel:'Email', pwLabel:'Password',
    nameLabel:'Full Name', stdIdLabel:'Student ID',
    loginBtn:'Log In', registerBtn:'Register',
    regSuccess:'Registered! Please check your email to confirm.',
    navHome:'🏠 Home', navCheckin:'✅ Check-in', navLeave:'📋 Leave',
    navAssign:'📤 Work', navMsg:'💬 Contact',
    announceTitle:'📢 Announcements', myAttend:'📊 My Attendance',
    checkinTitle:'✅ Class Check-in',
    checkinDesc:'Enter the 4-digit code shown by your teacher',
    checkinBtn:'Confirm Attendance',
    checkinNote:'⏰ Code valid during class time only. Late = Absent',
    myHistory:'Attendance History',
    leaveTitle:'📋 Request Leave', leaveDateLabel:'Leave Date',
    leaveReasonLabel:'Reason', leaveBtn:'Submit Leave',
    leaveNote:'⚠️ Must request before class day. Late request = Absent',
    myLeaves:'Leave History',
    assignTitle:'📤 Assignments',
    msgTitle:'💬 Contact Teacher', msgLabel:'Message',
    msgBtn:'Send Message', msgHistory:'Sent Messages',
    tNavDash:'📊 Dashboard', tNavPin:'🔑 PIN', tNavRoster:'📋 Roster',
    tNavAnnounce:'📢 Announce', tNavAssign:'📝 Work', tNavInbox:'💬 Inbox',
    todaySummary:"Today's Summary", recentActivity:'Recent Activity',
    pinTitle:'🔑 Check-in Code',
    pinDesc:'Set a 4-digit code and show it to students in class',
    pinInputLabel:'4-digit code', randomPin:'🎲 Random',
    openCheckin:'✅ Open Check-in', closeCheckin:'🔒 Close',
    rosterTitle:'📋 Class Roster', exportBtn:'📥 Excel',
    annTitle:'📢 Post Announcement', annTitleLabel:'Title',
    annBodyLabel:'Details', annPost:'Post',
    createAssign:'📝 Create Assignment', assignTitleLabel:'Title',
    assignDescLabel:'Description', assignDueLabel:'Due Date',
    assignCreate:'Create', inboxTitle:'💬 Student Messages',
    schedule:'Every Thursday 12:30–16:00',
    courseTh:'คอมพิวเตอร์และเทคโนโลยีดิจิทัลเพื่ออาชีพทางภาษาอังกฤษ',
    signout:'Sign Out',
    mPresent:'Present', mLeave:'On Leave', mAbsent:'Absent',
    present:'Present', leave:'On Leave', absent:'Absent', pending:'Pending',
    submitted:'Submitted', notSubmit:'Not submitted',
    noAnnounce:'No announcements yet', noAssign:'No assignments yet',
    noMsg:'No messages yet', noRoster:'No data found',
    checkinSuccess:'✅ Checked in successfully!',
    checkinFail:'❌ Wrong code or check-in not open yet',
    alreadyChecked:'⚠️ You already checked in this session',
    leaveSuccess:'✅ Leave request submitted',
    leaveFail:'❌ Cannot submit leave. Check the date.',
    msgSuccess:'✅ Message sent',
    annSuccess:'✅ Announcement posted',
    assignSuccess:'✅ Assignment created',
    pinOpened:'✅ Check-in opened. Code:',
    pinClosed:'🔒 Check-in closed',
  }
};

function t(key) { return I18N[lang][key] || key; }

function setLang(l) {
  lang = l;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('lang-' + l)?.classList.add('active');
  document.querySelectorAll('[data-i]').forEach(el => {
    const k = el.getAttribute('data-i');
    if (I18N[l][k] !== undefined) el.innerHTML = I18N[l][k];
  });
  document.getElementById('schedule-text').textContent = t('schedule');
  document.getElementById('topbar-course').textContent = t('courseTh');
  document.getElementById('signout-btn').textContent = t('signout');
}

// ===== STATE =====
let currentUser = null;
let currentProfile = null;

// ===== AUTH =====
async function initAuth() {
  const { data: { session } } = await sb.auth.getSession();
  if (session) await loadProfile(session.user);
  sb.auth.onAuthStateChange(async (event, session) => {
    if (session) await loadProfile(session.user);
    else showPage('login');
  });
}

async function loadProfile(user) {
  currentUser = user;
  const { data } = await sb.from('profiles').select('*').eq('id', user.id).single();
  if (!data) { showPage('login'); return; }
  currentProfile = data;
  document.getElementById('user-name-display').textContent = data.full_name;
  document.getElementById('user-info').classList.remove('hide');
  if (data.role === 'teacher') {
    showPage('teacher');
    loadTeacherDash();
  } else {
    showPage('student');
    loadStudentHome();
  }
}

async function signIn() {
  const email = document.getElementById('login-email').value.trim();
  const pw = document.getElementById('login-password').value;
  const err = document.getElementById('login-error');
  err.classList.add('hide');
  const { error } = await sb.auth.signInWithPassword({ email, password: pw });
  if (error) { err.textContent = error.message; err.classList.remove('hide'); }
}

async function signUp() {
  const name = document.getElementById('reg-name').value.trim();
  const sid = document.getElementById('reg-stdid').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pw = document.getElementById('reg-password').value;
  const err = document.getElementById('reg-error');
  const suc = document.getElementById('reg-success');
  err.classList.add('hide'); suc.classList.add('hide');
  const { data, error } = await sb.auth.signUp({ email, password: pw });
  if (error) { err.textContent = error.message; err.classList.remove('hide'); return; }
  if (data.user) {
    await sb.from('profiles').insert({ id: data.user.id, full_name: name, student_id: sid, role: 'student' });
  }
  suc.classList.remove('hide');
}

async function signOut() {
  await sb.auth.signOut();
  currentUser = null; currentProfile = null;
  document.getElementById('user-info').classList.add('hide');
  showPage('login');
}

// ===== NAVIGATION =====
function showPage(p) {
  ['login','student','teacher'].forEach(x => document.getElementById('page-'+x).classList.add('hide'));
  document.getElementById('page-'+p).classList.remove('hide');
}

function showAuthTab(tab) {
  document.getElementById('form-login').classList.toggle('hide', tab !== 'login');
  document.getElementById('form-register').classList.toggle('hide', tab !== 'register');
  document.getElementById('tab-login').classList.toggle('active', tab === 'login');
  document.getElementById('tab-register').classList.toggle('active', tab === 'register');
}

function showStudentTab(tab) {
  document.querySelectorAll('#page-student .stab').forEach(s => s.classList.add('hide'));
  document.getElementById('stab-'+tab).classList.remove('hide');
  document.querySelectorAll('#page-student .nav-btn').forEach(b => b.classList.remove('active'));
  event.currentTarget.classList.add('active');
  if (tab === 'checkin') loadAttendHistory();
  if (tab === 'leave') loadLeaveHistory();
  if (tab === 'assign') loadStudentAssign();
  if (tab === 'msg') loadMsgHistory();
}

function showTeacherTab(tab) {
  document.querySelectorAll('#page-teacher .stab').forEach(s => s.classList.add('hide'));
  document.getElementById('ttab-'+tab).classList.remove('hide');
  document.querySelectorAll('#page-teacher .nav-btn').forEach(b => b.classList.remove('active'));
  event.currentTarget.classList.add('active');
  if (tab === 'dash') loadTeacherDash();
  if (tab === 'roster') loadRoster();
  if (tab === 'announce') loadAnnounceTeacher();
  if (tab === 'assign') loadTeacherAssign();
  if (tab === 'inbox') loadInbox();
}

// ===== STUDENT FUNCTIONS =====
async function loadStudentHome() {
  loadAnnounceStudent();
  loadMyAttendStats();
}

async function loadAnnounceStudent() {
  const el = document.getElementById('announce-list');
  el.innerHTML = '<div class="loading">กำลังโหลด...</div>';
  const { data } = await sb.from('announcements').select('*').order('created_at', { ascending: false }).limit(10);
  if (!data || data.length === 0) { el.innerHTML = `<div class="empty">${t('noAnnounce')}</div>`; return; }
  el.innerHTML = data.map(a => `
    <div class="announce-card">
      <div class="title">${a.title}</div>
      <div class="body">${a.body || ''}</div>
      <div class="date">${new Date(a.created_at).toLocaleDateString('th-TH', {year:'numeric',month:'long',day:'numeric'})}</div>
    </div>`).join('');
}

async function loadMyAttendStats() {
  if (!currentUser) return;
  const el = document.getElementById('my-attend-stats');
  const { data } = await sb.from('attendance').select('status').eq('student_id', currentUser.id);
  const present = data?.filter(r => r.status === 'present').length || 0;
  const leave = data?.filter(r => r.status === 'leave').length || 0;
  const absent = data?.filter(r => r.status === 'absent').length || 0;
  el.innerHTML = `
    <div class="metric"><div class="n n-green">${present}</div><div class="l">${t('mPresent')}</div></div>
    <div class="metric"><div class="n n-gold">${leave}</div><div class="l">${t('mLeave')}</div></div>
    <div class="metric"><div class="n n-red">${absent}</div><div class="l">${t('mAbsent')}</div></div>`;
}

async function doCheckin() {
  const code = document.getElementById('checkin-code').value.trim();
  const msg = document.getElementById('checkin-msg');
  msg.className = 'msg-box';
  if (!code || code.length !== 4) { showMsg(msg, t('checkinFail'), 'error'); return; }
  const today = new Date().toISOString().split('T')[0];
  const { data: codes } = await sb.from('checkin_codes')
    .select('*').eq('code', code).eq('class_date', today).eq('is_open', true).single();
  if (!codes) { showMsg(msg, t('checkinFail'), 'error'); return; }
  const { data: existing } = await sb.from('attendance')
    .select('id').eq('student_id', currentUser.id).eq('checkin_code_id', codes.id).single();
  if (existing) { showMsg(msg, t('alreadyChecked'), 'error'); return; }
  await sb.from('attendance').insert({ student_id: currentUser.id, checkin_code_id: codes.id, status: 'present' });
  showMsg(msg, t('checkinSuccess'), 'success');
  document.getElementById('checkin-code').value = '';
  loadMyAttendStats();
}

async function loadAttendHistory() {
  const el = document.getElementById('attend-history');
  el.innerHTML = '<div class="loading">...</div>';
  const { data } = await sb.from('attendance')
    .select('*, checkin_codes(class_date)').eq('student_id', currentUser.id)
    .order('checked_at', { ascending: false }).limit(20);
  if (!data || data.length === 0) { el.innerHTML = `<div class="empty">${t('noRoster')}</div>`; return; }
  el.innerHTML = data.map(r => `
    <div class="list-item">
      <div><div class="name">${r.checkin_codes?.class_date ? new Date(r.checkin_codes.class_date).toLocaleDateString('th-TH') : '-'}</div></div>
      <span class="badge b-${r.status}">${t(r.status)}</span>
    </div>`).join('');
}

async function submitLeave() {
  const date = document.getElementById('leave-date').value;
  const reason = document.getElementById('leave-reason').value.trim();
  const msg = document.getElementById('leave-msg');
  if (!date || !reason) { showMsg(msg, t('leaveFail'), 'error'); return; }
  const today = new Date().toISOString().split('T')[0];
  if (date <= today) { showMsg(msg, t('leaveNote'), 'error'); return; }
  await sb.from('leave_requests').insert({ student_id: currentUser.id, leave_date: date, reason, status: 'pending' });
  showMsg(msg, t('leaveSuccess'), 'success');
  document.getElementById('leave-date').value = '';
  document.getElementById('leave-reason').value = '';
  loadLeaveHistory();
}

async function loadLeaveHistory() {
  const el = document.getElementById('leave-history');
  el.innerHTML = '<div class="loading">...</div>';
  const { data } = await sb.from('leave_requests').select('*').eq('student_id', currentUser.id).order('created_at', { ascending: false });
  if (!data || data.length === 0) { el.innerHTML = `<div class="empty">${t('noMsg')}</div>`; return; }
  el.innerHTML = data.map(r => `
    <div class="list-item">
      <div><div class="name">${new Date(r.leave_date).toLocaleDateString('th-TH')}</div><div class="sub">${r.reason}</div></div>
      <span class="badge b-${r.status}">${t(r.status)}</span>
    </div>`).join('');
}

async function loadStudentAssign() {
  const el = document.getElementById('assign-list');
  el.innerHTML = '<div class="loading">...</div>';
  const { data: assigns } = await sb.from('assignments').select('*').order('created_at', { ascending: false });
  if (!assigns || assigns.length === 0) { el.innerHTML = `<div class="empty">${t('noAssign')}</div>`; return; }
  const { data: subs } = await sb.from('submissions').select('assignment_id').eq('student_id', currentUser.id);
  const submittedIds = new Set(subs?.map(s => s.assignment_id) || []);
  el.innerHTML = assigns.map(a => {
    const done = submittedIds.has(a.id);
    return `<div class="assign-card">
      <div class="title">${a.title}</div>
      <div class="desc">${a.description || ''}</div>
      <div class="due">📅 กำหนดส่ง: ${a.due_date ? new Date(a.due_date).toLocaleDateString('th-TH') : '-'}</div>
      <div class="actions">
        ${done
          ? `<span class="badge b-submitted">${t('submitted')}</span>`
          : `<button class="btn primary" onclick="submitAssign('${a.id}')">📤 ${t('leaveBtn').replace('ส่งใบลา','ส่งงาน').replace('Submit Leave','Submit')}</button>`}
      </div>
    </div>`;
  }).join('');
}

async function submitAssign(assignId) {
  await sb.from('submissions').insert({ assignment_id: assignId, student_id: currentUser.id, file_url: 'submitted' });
  loadStudentAssign();
}

async function sendMsg() {
  const body = document.getElementById('msg-body').value.trim();
  const msg = document.getElementById('msg-result');
  if (!body) return;
  await sb.from('messages').insert({ student_id: currentUser.id, body });
  showMsg(msg, t('msgSuccess'), 'success');
  document.getElementById('msg-body').value = '';
  loadMsgHistory();
}

async function loadMsgHistory() {
  const el = document.getElementById('msg-history');
  el.innerHTML = '<div class="loading">...</div>';
  const { data } = await sb.from('messages').select('*').eq('student_id', currentUser.id).order('created_at', { ascending: false });
  if (!data || data.length === 0) { el.innerHTML = `<div class="empty">${t('noMsg')}</div>`; return; }
  el.innerHTML = data.map(m => `
    <div class="inbox-item">
      <div class="body">${m.body}</div>
      <div class="time">${new Date(m.created_at).toLocaleString('th-TH')}</div>
    </div>`).join('');
}

// ===== TEACHER FUNCTIONS =====
async function loadTeacherDash() {
  const today = new Date().toISOString().split('T')[0];
  const { data } = await sb.from('attendance').select('status, checked_at').gte('checked_at', today + 'T00:00:00');
  const present = data?.filter(r => r.status === 'present').length || 0;
  const leave = data?.filter(r => r.status === 'leave').length || 0;
  const absent = data?.filter(r => r.status === 'absent').length || 0;
  document.getElementById('teacher-metrics').innerHTML = `
    <div class="metric"><div class="n n-green">${present}</div><div class="l">${t('mPresent')}</div></div>
    <div class="metric"><div class="n n-gold">${leave}</div><div class="l">${t('mLeave')}</div></div>
    <div class="metric"><div class="n n-red">${absent}</div><div class="l">${t('mAbsent')}</div></div>`;
  const el = document.getElementById('recent-attend');
  const { data: recent } = await sb.from('attendance')
    .select('*, profiles(full_name)').order('checked_at', { ascending: false }).limit(10);
  if (!recent || recent.length === 0) { el.innerHTML = `<div class="empty">${t('noRoster')}</div>`; return; }
  el.innerHTML = recent.map(r => `
    <div class="list-item">
      <div><div class="name">${r.profiles?.full_name || '-'}</div><div class="sub">${new Date(r.checked_at).toLocaleString('th-TH')}</div></div>
      <span class="badge b-${r.status}">${t(r.status)}</span>
    </div>`).join('');
}

function randomPin() {
  const pin = String(Math.floor(1000 + Math.random() * 9000));
  document.getElementById('pin-input').value = pin;
}

async function openCheckin() {
  const pin = document.getElementById('pin-input').value.trim();
  const msg = document.getElementById('pin-status');
  const disp = document.getElementById('pin-display');
  if (!pin || pin.length !== 4) { showMsg(msg, 'กรุณากรอกรหัส 4 หลัก', 'error'); return; }
  const today = new Date().toISOString().split('T')[0];
  await sb.from('checkin_codes').update({ is_open: false }).eq('class_date', today);
  await sb.from('checkin_codes').insert({ code: pin, class_date: today, is_open: true });
  showMsg(msg, `${t('pinOpened')} ${pin}`, 'success');
  disp.textContent = pin; disp.classList.remove('hide');
}

async function closeCheckin() {
  const today = new Date().toISOString().split('T')[0];
  await sb.from('checkin_codes').update({ is_open: false }).eq('class_date', today);
  const msg = document.getElementById('pin-status');
  document.getElementById('pin-display').classList.add('hide');
  showMsg(msg, t('pinClosed'), 'error');
}

async function loadRoster() {
  const dateEl = document.getElementById('roster-date');
  if (!dateEl.value) dateEl.value = new Date().toISOString().split('T')[0];
  const date = dateEl.value;
  const el = document.getElementById('roster-list');
  el.innerHTML = '<div class="loading">...</div>';
  const { data: code } = await sb.from('checkin_codes').select('id').eq('class_date', date).single();
  const { data: profiles } = await sb.from('profiles').select('*').eq('role', 'student').order('full_name');
  if (!profiles || profiles.length === 0) { el.innerHTML = `<div class="empty">${t('noRoster')}</div>`; return; }
  let attendMap = {};
  if (code) {
    const { data: att } = await sb.from('attendance').select('student_id, status').eq('checkin_code_id', code.id);
    att?.forEach(a => attendMap[a.student_id] = a.status);
  }
  const { data: leaves } = await sb.from('leave_requests').select('student_id, status').eq('leave_date', date).eq('status', 'pending');
  leaves?.forEach(l => { if (!attendMap[l.student_id]) attendMap[l.student_id] = 'leave'; });
  el.innerHTML = `<div style="background:var(--white);border-radius:var(--radius);border:1px solid var(--border);overflow:hidden;">` +
    profiles.map(p => {
      const status = attendMap[p.id] || 'absent';
      return `<div class="list-item" style="padding:10px 14px;">
        <div><div class="name">${p.full_name}</div><div class="sub">${p.student_id || ''}</div></div>
        <span class="badge b-${status}">${t(status)}</span>
      </div>`;
    }).join('') + '</div>';
}

async function exportExcel() {
  const date = document.getElementById('roster-date').value || new Date().toISOString().split('T')[0];
  const { data: profiles } = await sb.from('profiles').select('*').eq('role', 'student').order('full_name');
  const { data: code } = await sb.from('checkin_codes').select('id').eq('class_date', date).single();
  let attendMap = {};
  if (code) {
    const { data: att } = await sb.from('attendance').select('student_id, status').eq('checkin_code_id', code.id);
    att?.forEach(a => attendMap[a.student_id] = a.status);
  }
  const { data: leaves } = await sb.from('leave_requests').select('student_id').eq('leave_date', date);
  leaves?.forEach(l => { if (!attendMap[l.student_id]) attendMap[l.student_id] = 'leave'; });
  let csv = 'ชื่อ,รหัสนักศึกษา,สถานะ\n';
  profiles?.forEach(p => {
    const st = attendMap[p.id] || 'absent';
    csv += `"${p.full_name}","${p.student_id || ''}","${t(st)}"\n`;
  });
  const blob = new Blob(['\uFEFF'+csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `attendance-${date}.csv`; a.click();
}

async function postAnnounce() {
  const title = document.getElementById('ann-title').value.trim();
  const body = document.getElementById('ann-body').value.trim();
  const msg = document.getElementById('ann-msg');
  if (!title) return;
  await sb.from('announcements').insert({ title, body });
  showMsg(msg, t('annSuccess'), 'success');
  document.getElementById('ann-title').value = '';
  document.getElementById('ann-body').value = '';
  loadAnnounceTeacher();
}

async function loadAnnounceTeacher() {
  const el = document.getElementById('ann-list');
  el.innerHTML = '<div class="loading">...</div>';
  const { data } = await sb.from('announcements').select('*').order('created_at', { ascending: false });
  if (!data || data.length === 0) { el.innerHTML = `<div class="empty">${t('noAnnounce')}</div>`; return; }
  el.innerHTML = data.map(a => `
    <div class="announce-card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div class="title">${a.title}</div>
        <button class="btn" style="padding:3px 10px;font-size:11px;" onclick="deleteAnnounce('${a.id}')">🗑️</button>
      </div>
      <div class="body">${a.body || ''}</div>
      <div class="date">${new Date(a.created_at).toLocaleDateString('th-TH', {year:'numeric',month:'long',day:'numeric'})}</div>
    </div>`).join('');
}

async function deleteAnnounce(id) {
  await sb.from('announcements').delete().eq('id', id);
  loadAnnounceTeacher();
}

async function createAssign() {
  const title = document.getElementById('new-assign-title').value.trim();
  const desc = document.getElementById('new-assign-desc').value.trim();
  const due = document.getElementById('new-assign-due').value;
  const msg = document.getElementById('assign-msg');
  if (!title) return;
  await sb.from('assignments').insert({ title, description: desc, due_date: due || null });
  showMsg(msg, t('assignSuccess'), 'success');
  document.getElementById('new-assign-title').value = '';
  document.getElementById('new-assign-desc').value = '';
  document.getElementById('new-assign-due').value = '';
  loadTeacherAssign();
}

async function loadTeacherAssign() {
  const el = document.getElementById('teacher-assign-list');
  el.innerHTML = '<div class="loading">...</div>';
  const { data } = await sb.from('assignments').select('*, submissions(id)').order('created_at', { ascending: false });
  if (!data || data.length === 0) { el.innerHTML = `<div class="empty">${t('noAssign')}</div>`; return; }
  el.innerHTML = data.map(a => `
    <div class="assign-card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;">
        <div class="title">${a.title}</div>
        <button class="btn" style="padding:3px 10px;font-size:11px;" onclick="deleteAssign('${a.id}')">🗑️</button>
      </div>
      <div class="desc">${a.description || ''}</div>
      <div class="due">📅 ${a.due_date ? new Date(a.due_date).toLocaleDateString('th-TH') : '-'} | ส่งแล้ว: ${a.submissions?.length || 0} คน</div>
    </div>`).join('');
}

async function deleteAssign(id) {
  await sb.from('submissions').delete().eq('assignment_id', id);
  await sb.from('assignments').delete().eq('id', id);
  loadTeacherAssign();
}

async function loadInbox() {
  const el = document.getElementById('inbox-list');
  el.innerHTML = '<div class="loading">...</div>';
  const { data } = await sb.from('messages').select('*, profiles(full_name)').order('created_at', { ascending: false });
  if (!data || data.length === 0) { el.innerHTML = `<div class="empty">${t('noMsg')}</div>`; return; }
  el.innerHTML = data.map(m => `
    <div class="inbox-item ${m.is_read ? '' : 'unread'}">
      <div class="from">👤 ${m.profiles?.full_name || '-'}</div>
      <div class="body">${m.body}</div>
      <div class="time">${new Date(m.created_at).toLocaleString('th-TH')}</div>
    </div>`).join('');
  const unreadIds = data.filter(m => !m.is_read).map(m => m.id);
  if (unreadIds.length > 0) await sb.from('messages').update({ is_read: true }).in('id', unreadIds);
}

// ===== UTILS =====
function showMsg(el, text, type) {
  el.textContent = text;
  el.className = 'msg-box ' + type;
  el.classList.remove('hide');
  setTimeout(() => el.classList.add('hide'), 4000);
}

// ===== SET DEFAULT DATES =====
function setDefaultDates() {
  const today = new Date().toISOString().split('T')[0];
  const leaveDate = document.getElementById('leave-date');
  if (leaveDate) leaveDate.min = today;
  const rosterDate = document.getElementById('roster-date');
  if (rosterDate) rosterDate.value = today;
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  setDefaultDates();
  initAuth();
});
