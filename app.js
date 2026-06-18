// ===== CONFIG =====
const SUPABASE_URL = 'https://poxmscfmrlphpfpeugym.supabase.co';
const SUPABASE_KEY = 'sb_publishable_qSgllFIrTImWZyTyQc_1kQ_CpwM_nrH';
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// ===== STATE =====
let currentUser = null;
let currentProfile = null;
let allStudents = [];
let selectedStudent = null;
let lang = 'th';

// ===== LANG =====
function setLang(l) {
  lang = l;
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('lang-' + l)?.classList.add('active');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toISOString().split('T')[0];
  const ld = document.getElementById('leave-date');
  if (ld) ld.min = today;
  const rd = document.getElementById('roster-date');
  if (rd) rd.value = today;
  initAuth();
  loadStudentListForLogin();
});

// ===== AUTH =====
async function initAuth() {
  // เช็ค teacher session ก่อน
  const { data: { session } } = await sb.auth.getSession();
  if (session) { await loadProfile(session.user); return; }
  // เช็ค student session จาก localStorage
  const saved = localStorage.getItem('mbu_student');
  if (saved) {
    try {
      const prof = JSON.parse(saved);
      currentProfile = prof;
      currentUser = { id: prof.id };
      document.getElementById('user-name-display').textContent = prof.full_name;
      document.getElementById('user-info').classList.remove('hide');
      showPage('student');
      loadStudentHome();
    } catch(e) { localStorage.removeItem('mbu_student'); }
  }
}

async function loadProfile(user) {
  currentUser = user;
  const { data } = await sb.from('profiles').select('*').eq('id', user.id).single();
  if (!data) { await sb.auth.signOut(); showPage('login'); return; }
  currentProfile = data;
  document.getElementById('user-name-display').textContent = data.full_name;
  document.getElementById('user-info').classList.remove('hide');
  if (data.role === 'teacher') {
    showPage('teacher');
    loadTeacherDash();
    loadAllStudents();
  } else {
    showPage('student');
    loadStudentHome();
  }
}

// ===== STUDENT LOGIN (ไม่ต้องสมัคร) =====
async function loadStudentListForLogin() {
  const el = document.getElementById('student-list');
  const { data, error } = await sb.from('profiles')
    .select('id, full_name, student_id')
    .eq('role', 'student')
    .order('full_name');
  if (!data || data.length === 0) {
    el.innerHTML = '<div class="empty" style="padding:1.5rem;text-align:center;color:var(--muted);font-size:13px;">ยังไม่มีรายชื่อ อาจารย์ยังไม่ได้อัปโหลดรายชื่อครับ</div>';
    return;
  }
  allStudents = data;
  renderStudentList(data);
}

function renderStudentList(list) {
  const el = document.getElementById('student-list');
  if (list.length === 0) {
    el.innerHTML = '<div style="padding:1rem;text-align:center;color:var(--muted);font-size:13px;">ไม่พบชื่อที่ค้นหา</div>';
    return;
  }
  el.innerHTML = list.map(s => `
    <div class="student-item" onclick="selectStudent('${s.id}','${s.full_name}','${s.student_id}')">
      <span>👤</span>
      <div>${s.full_name}</div>
    </div>`).join('');
}

function filterStudents() {
  const q = document.getElementById('search-name').value.toLowerCase();
  const filtered = allStudents.filter(s =>
    s.full_name.toLowerCase().includes(q) || s.student_id.includes(q)
  );
  renderStudentList(filtered);
}

function selectStudent(id, name, studentId) {
  selectedStudent = { id, name, studentId };
  document.getElementById('selected-name-display').innerHTML = `✅ ${name} <span style="font-size:12px;font-weight:400;">(${studentId})</span>`;
  document.getElementById('selected-wrap').classList.remove('hide');
  document.getElementById('student-list-wrap').classList.add('hide');
  document.getElementById('search-name').closest('.field')?.classList.add('hide');
  document.getElementById('login-pin').focus();
}

function clearSelection() {
  selectedStudent = null;
  document.getElementById('selected-wrap').classList.add('hide');
  document.getElementById('student-list-wrap').classList.remove('hide');
  document.getElementById('search-name').closest('.field')?.classList.remove('hide');
  document.getElementById('login-pin').value = '';
  document.getElementById('login-error').classList.add('hide');
}

async function studentLogin() {
  if (!selectedStudent) return;
  const pin = document.getElementById('login-pin').value.trim();
  const err = document.getElementById('login-error');
  err.classList.add('hide');
  if (pin.length !== 4) { err.textContent = '⚠️ กรุณาใส่รหัส 4 ตัว'; err.classList.remove('hide'); return; }
  // ตรวจสอบ 4 ตัวท้ายของรหัสนักศึกษา
  const last4 = selectedStudent.studentId.slice(-4);
  if (pin !== last4) {
    err.textContent = '❌ รหัสไม่ถูกต้อง กรุณาใส่ 4 ตัวท้ายของรหัสนักศึกษา';
    err.classList.remove('hide');
    return;
  }
  // ล็อกอินด้วย magic session (ใช้ email จาก profile)
  const { data: prof } = await sb.from('profiles').select('*').eq('id', selectedStudent.id).single();
  if (!prof) { err.textContent = '❌ ไม่พบข้อมูล'; err.classList.remove('hide'); return; }
  currentProfile = prof;
  currentUser = { id: prof.id };
  // บันทึก session ไว้ใน localStorage
  localStorage.setItem('mbu_student', JSON.stringify(prof));
  document.getElementById('user-name-display').textContent = prof.full_name;
  document.getElementById('user-info').classList.remove('hide');
  showPage('student');
  loadStudentHome();
}

// ===== TEACHER LOGIN =====
function showTeacherLogin() { showPage('teacher-login'); }

async function teacherLogin() {
  const email = document.getElementById('t-email').value.trim();
  const pw = document.getElementById('t-password').value;
  const err = document.getElementById('t-login-error');
  err.classList.add('hide');
  const { error } = await sb.auth.signInWithPassword({ email, password: pw });
  if (error) { err.textContent = '❌ ' + error.message; err.classList.remove('hide'); }
}

async function signOut() {
  await sb.auth.signOut();
  localStorage.removeItem('mbu_student');
  currentUser = null; currentProfile = null; selectedStudent = null;
  document.getElementById('user-info').classList.add('hide');
  document.getElementById('login-pin').value = '';
  clearSelection();
  showPage('login');
  loadStudentListForLogin();
}

// ===== NAVIGATION =====
function showPage(p) {
  ['login','teacher-login','student','teacher'].forEach(x =>
    document.getElementById('page-' + x)?.classList.add('hide')
  );
  document.getElementById('page-' + p)?.classList.remove('hide');
}

function showStudentTab(tab, btn) {
  document.querySelectorAll('#page-student .stab').forEach(s => s.classList.add('hide'));
  document.getElementById('stab-' + tab)?.classList.remove('hide');
  document.querySelectorAll('#page-student .nav-btn').forEach(b => b.classList.remove('active'));
  btn?.classList.add('active');
  if (tab === 'checkin') loadAttendHistory();
  if (tab === 'leave') loadLeaveHistory();
  if (tab === 'assign') loadStudentAssign();
  if (tab === 'msg') loadMsgHistory();
}

function showTeacherTab(tab, btn) {
  document.querySelectorAll('#page-teacher .stab').forEach(s => s.classList.add('hide'));
  document.getElementById('ttab-' + tab)?.classList.remove('hide');
  document.querySelectorAll('#page-teacher .nav-btn').forEach(b => b.classList.remove('active'));
  btn?.classList.add('active');
  if (tab === 'dash') loadTeacherDash();
  if (tab === 'roster') loadRoster();
  if (tab === 'announce') loadAnnounceTeacher();
  if (tab === 'assign') loadTeacherAssign();
  if (tab === 'inbox') loadInbox();
  if (tab === 'students') loadAllStudents();
  if (tab === 'leaves') loadTeacherLeaves('pending');
}

// ===== TEACHER: ใบลา =====
let leaveFilter = 'pending';
async function loadTeacherLeaves(filter) {
  leaveFilter = filter;
  // อัปเดตปุ่ม active
  ['pending','approved','rejected','all'].forEach(f=>{
    const btn = document.getElementById('lf-'+f);
    if (btn) {
      btn.classList.toggle('primary', f === filter);
    }
  });
  const el = document.getElementById('teacher-leaves-list');
  el.innerHTML = '<div class="loading">...</div>';
  let q = sb.from('leave_requests').select('*, profiles(full_name, student_id)').order('created_at', {ascending:false});
  if (filter !== 'all') q = q.eq('status', filter);
  const { data } = await q;
  if (!data || data.length === 0) {
    el.innerHTML = '<div class="empty">ยังไม่มีใบลา</div>';
    return;
  }
  const statusMap = { pending:'รอพิจารณา', approved:'อนุมัติ', rejected:'ไม่อนุมัติ' };
  const badgeMap = { pending:'b-pending', approved:'b-present', rejected:'b-absent' };
  el.innerHTML = data.map(r => `
    <div class="card" style="margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
        <div style="flex:1;min-width:200px;">
          <div style="font-weight:600;color:var(--gold-deep);font-size:15px;">👤 ${r.profiles?.full_name || '-'}</div>
          <div style="font-size:11px;color:var(--muted);">รหัส: ${r.profiles?.student_id || '-'}</div>
          <div style="margin-top:8px;font-size:13px;">
            <strong>📅 วันที่ลา:</strong> ${new Date(r.leave_date).toLocaleDateString('th-TH', {year:'numeric',month:'long',day:'numeric'})}
          </div>
          <div style="margin-top:4px;font-size:13px;">
            <strong>📝 เหตุผล:</strong> ${r.reason || '-'}
          </div>
          <div style="margin-top:4px;font-size:11px;color:var(--muted);">
            ส่งเมื่อ: ${new Date(r.created_at).toLocaleString('th-TH')}
          </div>
        </div>
        <span class="badge ${badgeMap[r.status]}">${statusMap[r.status]}</span>
      </div>
      ${r.status === 'pending' ? `
      <div style="display:flex;gap:8px;margin-top:12px;">
        <button class="btn primary" style="flex:1;" onclick="approveLeave('${r.id}')">✅ อนุมัติ</button>
        <button class="btn danger" style="flex:1;" onclick="rejectLeave('${r.id}')">❌ ไม่อนุมัติ</button>
      </div>` : ''}
    </div>`).join('');
}

async function approveLeave(id) {
  await sb.from('leave_requests').update({ status: 'approved' }).eq('id', id);
  loadTeacherLeaves(leaveFilter);
}

async function rejectLeave(id) {
  await sb.from('leave_requests').update({ status: 'rejected' }).eq('id', id);
  loadTeacherLeaves(leaveFilter);
}

// ===== EXCEL UPLOAD =====
async function uploadExcel(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async (e) => {
    const wb = XLSX.read(e.target.result, { type: 'binary' });
    const ws = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });
    // หา header row
    let headerRow = -1;
    let nameCol = -1, idCol = -1;
    for (let i = 0; i < Math.min(5, rows.length); i++) {
      const row = rows[i].map(c => String(c || '').toLowerCase());
      for (let j = 0; j < row.length; j++) {
        if (row[j].includes('ชื่อ') || row[j].includes('name')) nameCol = j;
        if (row[j].includes('รหัส') || row[j].includes('id')) idCol = j;
      }
      if (nameCol >= 0 && idCol >= 0) { headerRow = i; break; }
    }
    if (nameCol < 0 || idCol < 0) {
      showMsg(document.getElementById('upload-msg'), '❌ ไม่พบคอลัมน์ชื่อหรือรหัสนักศึกษา กรุณาตรวจสอบไฟล์', 'error');
      return;
    }
    const students = [];
    for (let i = headerRow + 1; i < rows.length; i++) {
      const row = rows[i];
      const name = String(row[nameCol] || '').trim();
      const sid = String(row[idCol] || '').trim();
      if (name && sid) students.push({ name, sid });
    }
    if (students.length === 0) {
      showMsg(document.getElementById('upload-msg'), '❌ ไม่พบข้อมูลนักศึกษาในไฟล์', 'error');
      return;
    }
    // แสดง preview
    const prev = document.getElementById('upload-preview');
    prev.classList.remove('hide');
    prev.innerHTML = `
      <div style="font-size:13px;color:var(--muted);margin-bottom:8px;">พบ <strong style="color:var(--gold-deep);">${students.length} คน</strong> — ตรวจสอบแล้วกด "บันทึก"</div>
      <table class="preview-table">
        <tr><th>#</th><th>ชื่อ-นามสกุล</th><th>รหัสนักศึกษา</th></tr>
        ${students.slice(0,5).map((s,i) => `<tr><td>${i+1}</td><td>${s.name}</td><td>${s.sid}</td></tr>`).join('')}
        ${students.length > 5 ? `<tr><td colspan="3" style="text-align:center;color:var(--muted);">...และอีก ${students.length-5} คน</td></tr>` : ''}
      </table>
      <button class="btn primary" style="margin-top:10px;width:100%;" onclick="saveStudents(${JSON.stringify(students).replace(/"/g,'&quot;')})">💾 บันทึกรายชื่อทั้งหมด</button>`;
  };
  reader.readAsBinaryString(file);
}

async function saveStudents(students) {
  const msg = document.getElementById('upload-msg');
  showMsg(msg, '⏳ กำลังบันทึก...', 'success');
  let ok = 0, fail = 0;
  for (const s of students) {
    // สร้าง UUID สำหรับนักศึกษา
    const uid = crypto.randomUUID();
    const { error } = await sb.from('profiles').upsert({
      id: uid,
      full_name: s.name,
      student_id: s.sid,
      role: 'student'
    }, { onConflict: 'student_id', ignoreDuplicates: false });
    if (error) {
      // ถ้า student_id ซ้ำ ให้ update ชื่อแทน
      await sb.from('profiles').update({ full_name: s.name }).eq('student_id', s.sid);
    }
    ok++;
  }
  showMsg(msg, `✅ บันทึกสำเร็จ ${ok} คน`, 'success');
  document.getElementById('upload-preview').classList.add('hide');
  document.getElementById('excel-file').value = '';
  loadAllStudents();
  loadStudentListForLogin();
}

async function loadAllStudents() {
  const el = document.getElementById('all-students-list');
  if (!el) return;
  const { data } = await sb.from('profiles').select('*').eq('role','student').order('full_name');
  if (!data || data.length === 0) { el.innerHTML = '<div class="empty">ยังไม่มีรายชื่อ</div>'; return; }
  el.innerHTML = `<div style="background:var(--white);border-radius:var(--radius-sm);border:1px solid var(--border);overflow:hidden;">` +
    data.map(p => `
      <div class="list-item" style="padding:8px 14px;">
        <div><div class="name">${p.full_name}</div><div class="sub">${p.student_id}</div></div>
        <button class="btn danger" style="font-size:11px;padding:3px 8px;" onclick="deleteStudent('${p.id}')">🗑️</button>
      </div>`).join('') + `</div>
    <div style="font-size:12px;color:var(--muted);margin-top:8px;">รวม ${data.length} คน</div>`;
}

async function deleteStudent(id) {
  if (!confirm('ลบนักศึกษาคนนี้?')) return;
  await sb.from('profiles').delete().eq('id', id);
  loadAllStudents();
  loadStudentListForLogin();
}

async function clearAllStudents() {
  if (!confirm('ล้างรายชื่อนักศึกษาทั้งหมด?')) return;
  await sb.from('profiles').delete().eq('role', 'student');
  loadAllStudents();
  loadStudentListForLogin();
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
  if (!data || data.length === 0) { el.innerHTML = '<div class="empty">ยังไม่มีประกาศ</div>'; return; }
  el.innerHTML = data.map(a => `
    <div class="announce-card">
      <div class="title">${a.title}</div>
      <div class="body">${a.body || ''}</div>
      <div class="date">${new Date(a.created_at).toLocaleDateString('th-TH',{year:'numeric',month:'long',day:'numeric'})}</div>
    </div>`).join('');
}

async function loadMyAttendStats() {
  if (!currentProfile) return;
  const el = document.getElementById('my-attend-stats');
  const { data } = await sb.from('attendance').select('status').eq('student_id', currentProfile.id);
  const present = data?.filter(r=>r.status==='present').length||0;
  const leave = data?.filter(r=>r.status==='leave').length||0;
  const absent = data?.filter(r=>r.status==='absent').length||0;
  const total = present + leave + absent;
  const pct = total > 0 ? Math.round((present/total)*100) : 0;
  // วาด SVG วงกลม
  const r = 54; const circ = 2*Math.PI*r;
  const presentDash = total>0 ? (present/total)*circ : 0;
  const leaveDash  = total>0 ? (leave/total)*circ : 0;
  const absentDash = total>0 ? (absent/total)*circ : 0;
  const p2 = presentDash;
  const p3 = presentDash + leaveDash;
  el.innerHTML = `
  <div style="display:flex;flex-direction:column;align-items:center;gap:16px;">
    <div style="position:relative;width:140px;height:140px;">
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="${r}" fill="none" stroke="#f0e6d3" stroke-width="16"/>
        ${total===0 ? `<circle cx="70" cy="70" r="${r}" fill="none" stroke="#e8d9c0" stroke-width="16"/>` : `
        <circle cx="70" cy="70" r="${r}" fill="none" stroke="#1D9E75" stroke-width="16"
          stroke-dasharray="${presentDash} ${circ}" stroke-dashoffset="0"
          transform="rotate(-90 70 70)"/>
        <circle cx="70" cy="70" r="${r}" fill="none" stroke="#EF9F27" stroke-width="16"
          stroke-dasharray="${leaveDash} ${circ}" stroke-dashoffset="${-p2}"
          transform="rotate(-90 70 70)"/>
        <circle cx="70" cy="70" r="${r}" fill="none" stroke="#A32D2D" stroke-width="16"
          stroke-dasharray="${absentDash} ${circ}" stroke-dashoffset="${-p3}"
          transform="rotate(-90 70 70)"/>`}
      </svg>
      <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;">
        <div style="font-size:22px;font-weight:700;color:#412402;">${pct}%</div>
        <div style="font-size:10px;color:#7A5C3A;">เข้าเรียน</div>
      </div>
    </div>
    <div style="display:flex;gap:16px;flex-wrap:wrap;justify-content:center;">
      <div style="display:flex;align-items:center;gap:6px;font-size:13px;">
        <div style="width:12px;height:12px;border-radius:50%;background:#1D9E75;"></div>
        <span>มาเรียน <strong>${present}</strong></span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;font-size:13px;">
        <div style="width:12px;height:12px;border-radius:50%;background:#EF9F27;"></div>
        <span>ลา <strong>${leave}</strong></span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;font-size:13px;">
        <div style="width:12px;height:12px;border-radius:50%;background:#A32D2D;"></div>
        <span>ขาด <strong>${absent}</strong></span>
      </div>
    </div>
    <div style="font-size:12px;color:#7A5C3A;">รวม ${total} คาบ</div>
  </div>`;
}

async function doCheckin() {
  const code = document.getElementById('checkin-code').value.trim();
  const msg = document.getElementById('checkin-msg');
  if (!currentProfile) { showMsg(msg,'❌ กรุณาล็อกอินก่อน','error'); return; }
  if (!code||code.length!==4) { showMsg(msg,'❌ กรุณากรอกรหัส 4 หลัก','error'); return; }
  const today = new Date().toISOString().split('T')[0];
  // หา checkin code ที่เปิดอยู่ (ไม่ต้องตรงวันก็ได้ เพื่อยืดหยุ่น)
  const { data: codes } = await sb.from('checkin_codes')
    .select('*').eq('code',code).eq('is_open',true)
    .order('created_at',{ascending:false}).limit(1);
  const codeRow = codes?.[0];
  if (!codeRow) { showMsg(msg,'❌ รหัสไม่ถูกต้อง หรือยังไม่เปิดรับเช็คชื่อ','error'); return; }
  // เช็คว่าเช็คชื่อแล้วหรือยัง
  const { data: existing } = await sb.from('attendance')
    .select('id').eq('student_id',currentProfile.id).eq('checkin_code_id',codeRow.id);
  if (existing && existing.length > 0) { showMsg(msg,'⚠️ คุณเช็คชื่อแล้วในคาบนี้','error'); return; }
  const { error } = await sb.from('attendance').insert({ 
    student_id: currentProfile.id, 
    checkin_code_id: codeRow.id, 
    status: 'present' 
  });
  if (error) { showMsg(msg,'❌ เกิดข้อผิดพลาด: '+error.message,'error'); return; }
  showMsg(msg,'✅ เช็คชื่อสำเร็จ!','success');
  document.getElementById('checkin-code').value='';
  loadMyAttendStats();
  loadAttendHistory();
}

async function loadAttendHistory() {
  const el = document.getElementById('attend-history');
  el.innerHTML='<div class="loading">...</div>';
  const { data } = await sb.from('attendance')
    .select('*,checkin_codes(class_date)').eq('student_id',currentProfile.id)
    .order('checked_at',{ascending:false}).limit(20);
  if (!data||data.length===0) { el.innerHTML='<div class="empty">ยังไม่มีประวัติ</div>'; return; }
  const statusMap = {present:'มาเรียน',leave:'ลา',absent:'ขาด'};
  el.innerHTML = data.map(r=>`
    <div class="list-item">
      <div><div class="name">${r.checkin_codes?.class_date?new Date(r.checkin_codes.class_date).toLocaleDateString('th-TH'):'-'}</div></div>
      <span class="badge b-${r.status}">${statusMap[r.status]||r.status}</span>
    </div>`).join('');
}

async function submitLeave() {
  const date=document.getElementById('leave-date').value;
  const reason=document.getElementById('leave-reason').value.trim();
  const msg=document.getElementById('leave-msg');
  if (!date||!reason) { showMsg(msg,'❌ กรุณากรอกวันที่และเหตุผล','error'); return; }
  const today=new Date().toISOString().split('T')[0];
  if (date<=today) { showMsg(msg,'⚠️ ลาได้ก่อนถึงวันเรียนเท่านั้น','error'); return; }
  await sb.from('leave_requests').insert({student_id:currentProfile.id,leave_date:date,reason,status:'pending'});
  showMsg(msg,'✅ ส่งใบลาสำเร็จ','success');
  document.getElementById('leave-date').value='';
  document.getElementById('leave-reason').value='';
  loadLeaveHistory();
}

async function loadLeaveHistory() {
  const el=document.getElementById('leave-history');
  el.innerHTML='<div class="loading">...</div>';
  const { data }=await sb.from('leave_requests').select('*').eq('student_id',currentProfile.id).order('created_at',{ascending:false});
  if (!data||data.length===0) { el.innerHTML='<div class="empty">ยังไม่มีประวัติ</div>'; return; }
  const statusMap={pending:'รอพิจารณา',approved:'อนุมัติ',rejected:'ไม่อนุมัติ'};
  el.innerHTML=data.map(r=>`
    <div class="list-item">
      <div><div class="name">${new Date(r.leave_date).toLocaleDateString('th-TH')}</div><div class="sub">${r.reason}</div></div>
      <span class="badge b-pending">${statusMap[r.status]||r.status}</span>
    </div>`).join('');
}

async function loadStudentAssign() {
  const el=document.getElementById('assign-list');
  el.innerHTML='<div class="loading">...</div>';
  const { data:assigns }=await sb.from('assignments').select('*').order('created_at',{ascending:false});
  if (!assigns||assigns.length===0) { el.innerHTML='<div class="empty">ยังไม่มีงาน</div>'; return; }
  const { data:subs }=await sb.from('submissions').select('assignment_id').eq('student_id',currentProfile.id);
  const done=new Set(subs?.map(s=>s.assignment_id)||[]);
  el.innerHTML=assigns.map(a=>`
    <div class="assign-card">
      <div class="title">${a.title}</div>
      <div class="desc">${a.description||''}</div>
      <div class="due">📅 กำหนดส่ง: ${a.due_date?new Date(a.due_date).toLocaleDateString('th-TH'):'-'}</div>
      <div class="actions">
        ${done.has(a.id)
          ? '<span class="badge b-submitted">✅ ส่งแล้ว</span>'
          : `<button class="btn primary" onclick="submitAssign('${a.id}')">📤 ส่งงาน</button>`}
      </div>
    </div>`).join('');
}

async function submitAssign(id) {
  await sb.from('submissions').insert({assignment_id:id,student_id:currentProfile.id,file_url:'submitted'});
  loadStudentAssign();
}

async function sendMsg() {
  const body=document.getElementById('msg-body').value.trim();
  const msg=document.getElementById('msg-result');
  if (!body) return;
  await sb.from('messages').insert({student_id:currentProfile.id,body});
  showMsg(msg,'✅ ส่งข้อความสำเร็จ','success');
  document.getElementById('msg-body').value='';
  loadMsgHistory();
}

async function loadMsgHistory() {
  const el=document.getElementById('msg-history');
  el.innerHTML='<div class="loading">...</div>';
  const { data }=await sb.from('messages').select('*').eq('student_id',currentProfile.id).order('created_at',{ascending:false});
  if (!data||data.length===0) { el.innerHTML='<div class="empty">ยังไม่มีข้อความ</div>'; return; }
  el.innerHTML=data.map(m=>`
    <div class="inbox-item">
      <div class="body">${m.body}</div>
      <div class="time">${new Date(m.created_at).toLocaleString('th-TH')}</div>
    </div>`).join('');
}

// ===== TEACHER FUNCTIONS =====
async function loadTeacherDash() {
  const today=new Date().toISOString().split('T')[0];
  const { data }=await sb.from('attendance').select('status,checked_at').gte('checked_at',today+'T00:00:00');
  const present=data?.filter(r=>r.status==='present').length||0;
  const leave=data?.filter(r=>r.status==='leave').length||0;
  const absent=data?.filter(r=>r.status==='absent').length||0;
  document.getElementById('teacher-metrics').innerHTML=`
    <div class="metric"><div class="n n-green">${present}</div><div class="l">มาเรียน</div></div>
    <div class="metric"><div class="n n-gold">${leave}</div><div class="l">ลา</div></div>
    <div class="metric"><div class="n n-red">${absent}</div><div class="l">ขาด</div></div>`;
  const { data:recent }=await sb.from('attendance')
    .select('*,profiles(full_name)').order('checked_at',{ascending:false}).limit(10);
  const el=document.getElementById('recent-attend');
  if (!recent||recent.length===0) { el.innerHTML='<div class="empty">ยังไม่มีข้อมูล</div>'; return; }
  const statusMap={present:'มาเรียน',leave:'ลา',absent:'ขาด'};
  el.innerHTML=recent.map(r=>`
    <div class="list-item">
      <div><div class="name">${r.profiles?.full_name||'-'}</div><div class="sub">${new Date(r.checked_at).toLocaleString('th-TH')}</div></div>
      <span class="badge b-${r.status}">${statusMap[r.status]||r.status}</span>
    </div>`).join('');
}

function randomPin() {
  document.getElementById('pin-input').value=String(Math.floor(1000+Math.random()*9000));
}

async function openCheckin() {
  const pin=document.getElementById('pin-input').value.trim();
  const msg=document.getElementById('pin-status');
  const disp=document.getElementById('pin-display');
  if (!pin||pin.length!==4) { showMsg(msg,'กรุณากรอกรหัส 4 หลัก','error'); return; }
  const today=new Date().toISOString().split('T')[0];
  await sb.from('checkin_codes').update({is_open:false}).eq('class_date',today);
  await sb.from('checkin_codes').insert({code:pin,class_date:today,is_open:true});
  showMsg(msg,`✅ เปิดรับเช็คชื่อแล้ว รหัส: ${pin}`,'success');
  disp.textContent=pin; disp.classList.remove('hide');
}

async function closeCheckin() {
  const today=new Date().toISOString().split('T')[0];
  await sb.from('checkin_codes').update({is_open:false}).eq('class_date',today);
  document.getElementById('pin-display').classList.add('hide');
  showMsg(document.getElementById('pin-status'),'🔒 ปิดรับเช็คชื่อแล้ว','error');
}

async function loadRoster() {
  const dateEl=document.getElementById('roster-date');
  if (!dateEl.value) dateEl.value=new Date().toISOString().split('T')[0];
  const date=dateEl.value;
  const el=document.getElementById('roster-list');
  el.innerHTML='<div class="loading">...</div>';
  const { data:code }=await sb.from('checkin_codes').select('id').eq('class_date',date).single();
  const { data:profiles }=await sb.from('profiles').select('*').eq('role','student').order('full_name');
  if (!profiles||profiles.length===0) { el.innerHTML='<div class="empty">ยังไม่มีรายชื่อนักศึกษา</div>'; return; }
  let attendMap={};
  if (code) {
    const { data:att }=await sb.from('attendance').select('student_id,status').eq('checkin_code_id',code.id);
    att?.forEach(a=>attendMap[a.student_id]=a.status);
  }
  const { data:leaves }=await sb.from('leave_requests').select('student_id').eq('leave_date',date).eq('status','pending');
  leaves?.forEach(l=>{ if (!attendMap[l.student_id]) attendMap[l.student_id]='leave'; });
  const statusMap={present:'มาเรียน',leave:'ลา',absent:'ขาด'};
  const counts={present:0,leave:0,absent:0};
  profiles.forEach(p=>{ const s=attendMap[p.id]||'absent'; counts[s]++; });
  el.innerHTML=`
    <div class="metric-grid" style="margin-bottom:12px;">
      <div class="metric"><div class="n n-green">${counts.present}</div><div class="l">มาเรียน</div></div>
      <div class="metric"><div class="n n-gold">${counts.leave}</div><div class="l">ลา</div></div>
      <div class="metric"><div class="n n-red">${counts.absent}</div><div class="l">ขาด</div></div>
    </div>
    <div style="background:var(--white);border-radius:var(--radius);border:1px solid var(--border);overflow:hidden;">` +
    profiles.map(p=>{
      const status=attendMap[p.id]||'absent';
      return `<div class="list-item" style="padding:10px 14px;">
        <div><div class="name">${p.full_name}</div><div class="sub">${p.student_id||''}</div></div>
        <span class="badge b-${status}">${statusMap[status]}</span>
      </div>`;
    }).join('')+'</div>';
}

async function exportExcel() {
  const date=document.getElementById('roster-date').value||new Date().toISOString().split('T')[0];
  const { data:profiles }=await sb.from('profiles').select('*').eq('role','student').order('full_name');
  const { data:code }=await sb.from('checkin_codes').select('id').eq('class_date',date).single();
  let attendMap={};
  if (code) {
    const { data:att }=await sb.from('attendance').select('student_id,status').eq('checkin_code_id',code.id);
    att?.forEach(a=>attendMap[a.student_id]=a.status);
  }
  const statusMap={present:'มาเรียน',leave:'ลา',absent:'ขาด'};
  let csv='\uFEFFชื่อ-นามสกุล,รหัสนักศึกษา,สถานะ\n';
  profiles?.forEach(p=>{
    const st=attendMap[p.id]||'absent';
    csv+=`"${p.full_name}","${p.student_id||''}","${statusMap[st]}"\n`;
  });
  const blob=new Blob([csv],{type:'text/csv;charset=utf-8;'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
  a.download=`attendance-${date}.csv`; a.click();
}

async function postAnnounce() {
  const title=document.getElementById('ann-title').value.trim();
  const body=document.getElementById('ann-body').value.trim();
  const msg=document.getElementById('ann-msg');
  if (!title) return;
  await sb.from('announcements').insert({title,body});
  showMsg(msg,'✅ โพสต์ประกาศสำเร็จ','success');
  document.getElementById('ann-title').value='';
  document.getElementById('ann-body').value='';
  loadAnnounceTeacher();
}

async function loadAnnounceTeacher() {
  const el=document.getElementById('ann-list');
  el.innerHTML='<div class="loading">...</div>';
  const { data }=await sb.from('announcements').select('*').order('created_at',{ascending:false});
  if (!data||data.length===0) { el.innerHTML='<div class="empty">ยังไม่มีประกาศ</div>'; return; }
  el.innerHTML=data.map(a=>`
    <div class="announce-card">
      <div style="display:flex;justify-content:space-between;">
        <div class="title">${a.title}</div>
        <button class="btn" style="padding:3px 10px;font-size:11px;" onclick="deleteAnnounce('${a.id}')">🗑️</button>
      </div>
      <div class="body">${a.body||''}</div>
      <div class="date">${new Date(a.created_at).toLocaleDateString('th-TH',{year:'numeric',month:'long',day:'numeric'})}</div>
    </div>`).join('');
}

async function deleteAnnounce(id) {
  await sb.from('announcements').delete().eq('id',id);
  loadAnnounceTeacher();
}

async function createAssign() {
  const title=document.getElementById('new-assign-title').value.trim();
  const desc=document.getElementById('new-assign-desc').value.trim();
  const due=document.getElementById('new-assign-due').value;
  const msg=document.getElementById('assign-msg');
  if (!title) return;
  await sb.from('assignments').insert({title,description:desc,due_date:due||null});
  showMsg(msg,'✅ สร้างงานสำเร็จ','success');
  document.getElementById('new-assign-title').value='';
  document.getElementById('new-assign-desc').value='';
  document.getElementById('new-assign-due').value='';
  loadTeacherAssign();
}

async function loadTeacherAssign() {
  const el=document.getElementById('teacher-assign-list');
  el.innerHTML='<div class="loading">...</div>';
  const { data }=await sb.from('assignments').select('*,submissions(id)').order('created_at',{ascending:false});
  if (!data||data.length===0) { el.innerHTML='<div class="empty">ยังไม่มีงาน</div>'; return; }
  el.innerHTML=data.map(a=>`
    <div class="assign-card">
      <div style="display:flex;justify-content:space-between;">
        <div class="title">${a.title}</div>
        <button class="btn" style="padding:3px 10px;font-size:11px;" onclick="deleteAssign('${a.id}')">🗑️</button>
      </div>
      <div class="desc">${a.description||''}</div>
      <div class="due">📅 ${a.due_date?new Date(a.due_date).toLocaleDateString('th-TH'):'-'} | ส่งแล้ว: ${a.submissions?.length||0} คน</div>
    </div>`).join('');
}

async function deleteAssign(id) {
  await sb.from('submissions').delete().eq('assignment_id',id);
  await sb.from('assignments').delete().eq('id',id);
  loadTeacherAssign();
}

async function loadInbox() {
  const el=document.getElementById('inbox-list');
  el.innerHTML='<div class="loading">...</div>';
  const { data }=await sb.from('messages').select('*,profiles(full_name)').order('created_at',{ascending:false});
  if (!data||data.length===0) { el.innerHTML='<div class="empty">ยังไม่มีข้อความ</div>'; return; }
  el.innerHTML=data.map(m=>`
    <div class="inbox-item ${m.is_read?'':'unread'}">
      <div class="from">👤 ${m.profiles?.full_name||'-'}</div>
      <div class="body">${m.body}</div>
      <div class="time">${new Date(m.created_at).toLocaleString('th-TH')}</div>
    </div>`).join('');
  const ids=data.filter(m=>!m.is_read).map(m=>m.id);
  if (ids.length>0) await sb.from('messages').update({is_read:true}).in('id',ids);
}

// ===== UTILS =====
function showMsg(el,text,type) {
  el.textContent=text; el.className='msg-box '+type;
  el.classList.remove('hide');
  setTimeout(()=>el.classList.add('hide'),4000);
}
