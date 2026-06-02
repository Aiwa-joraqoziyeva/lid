// ============================================================
// MOCK DATABASE - SmartTalim (LocalStorage Persistent)
// ============================================================

const delay = (ms = 200) => new Promise(res => setTimeout(res, ms));

// ---- LOCALSTORAGE HELPERS ----
const LS_KEY = 'smarttalim_mock_db';

const defaultData = {
  students: [
    { id: 1, full_name: 'Ali Valiyev', first_name: 'Ali', last_name: 'Valiyev', phone: '+998901234567', email: 'ali@mail.com', status: 'active', balance: -150000, group: 1, created_at: '2026-01-10' },
    { id: 2, full_name: 'Dilnoza Karimova', first_name: 'Dilnoza', last_name: 'Karimova', phone: '+998931112233', email: 'dilnoza@mail.com', status: 'active', balance: 0, group: 1, created_at: '2026-02-05' },
    { id: 3, full_name: 'Jasur Toshmatov', first_name: 'Jasur', last_name: 'Toshmatov', phone: '+998977778899', email: '', status: 'trial', balance: 0, group: 2, created_at: '2026-03-12' },
    { id: 4, full_name: 'Malika Yusupova', first_name: 'Malika', last_name: 'Yusupova', phone: '+998901111111', email: '', status: 'active', balance: 50000, group: 2, created_at: '2026-01-20' },
    { id: 5, full_name: 'Bobur Raximov', first_name: 'Bobur', last_name: 'Raximov', phone: '+998909090909', email: '', status: 'inactive', balance: -300000, group: null, created_at: '2025-12-01' },
    { id: 6, full_name: 'Zulfiya Mirzayeva', first_name: 'Zulfiya', last_name: 'Mirzayeva', phone: '+998901234568', email: 'zulfiya@mail.com', status: 'active', balance: 100000, group: 3, created_at: '2026-02-15' },
    { id: 7, full_name: 'Sherzod Nazarov', first_name: 'Sherzod', last_name: 'Nazarov', phone: '+998931234567', email: '', status: 'active', balance: 0, group: 3, created_at: '2026-03-01' },
    { id: 8, full_name: 'Feruza Xolmatova', first_name: 'Feruza', last_name: 'Xolmatova', phone: '+998971234568', email: '', status: 'trial', balance: 0, group: null, created_at: '2026-04-10' },
  ],
  groups: [
    { id: 1, name: 'English A1 - Ertalab', course: 'Ingliz tili', teacher: 'Sherzod Alimov', room: '1-xona', schedule: 'Du-Cho-Ju', time: '09:00', status: 'active', student_count: 12, max_students: 15, start_date: '2026-01-05' },
    { id: 2, name: 'Math - Kechki', course: 'Matematika', teacher: 'Nodira Xasanova', room: '2-xona', schedule: 'Se-Pa-Sh', time: '18:00', status: 'active', student_count: 8, max_students: 15, start_date: '2026-02-10' },
    { id: 3, name: 'Russian B1', course: 'Rus tili', teacher: 'Irina Petrova', room: '3-xona', schedule: 'Du-Cho-Ju', time: '14:00', status: 'active', student_count: 6, max_students: 12, start_date: '2026-03-01' },
    { id: 4, name: 'SMM - Asosiy', course: 'SMM va Marketing', teacher: 'Kamola Rashidova', room: '4-xona', schedule: 'Se-Pa', time: '15:00', status: 'active', student_count: 10, max_students: 12, start_date: '2026-04-01' },
    { id: 5, name: 'Frontend - Beginner', course: 'IT / Dasturlash', teacher: 'Behruz Tojiboyev', room: '5-xona', schedule: 'Du-Cho-Ju', time: '17:00', status: 'active', student_count: 14, max_students: 15, start_date: '2026-03-15' },
  ],
  teachers: [
    { id: 1, full_name: 'Sherzod Alimov', first_name: 'Sherzod', last_name: 'Alimov', phone: '+998901000001', subject: 'Ingliz tili', salary_type: 'percent', salary_value: 30, status: 'active', groups: [1] },
    { id: 2, full_name: 'Nodira Xasanova', first_name: 'Nodira', last_name: 'Xasanova', phone: '+998901000002', subject: 'Matematika', salary_type: 'fixed', salary_value: 3000000, status: 'active', groups: [2] },
    { id: 3, full_name: 'Irina Petrova', first_name: 'Irina', last_name: 'Petrova', phone: '+998901000003', subject: 'Rus tili', salary_type: 'percent', salary_value: 25, status: 'active', groups: [3] },
    { id: 4, full_name: 'Kamola Rashidova', first_name: 'Kamola', last_name: 'Rashidova', phone: '+998901000004', subject: 'SMM va Marketing', salary_type: 'percent', salary_value: 28, status: 'active', groups: [4] },
    { id: 5, full_name: 'Behruz Tojiboyev', first_name: 'Behruz', last_name: 'Tojiboyev', phone: '+998901000005', subject: 'IT / Dasturlash', salary_type: 'fixed', salary_value: 5000000, status: 'active', groups: [5] },
    { id: 6, full_name: 'Azimjon Yusupov', first_name: 'Azimjon', last_name: 'Yusupov', phone: '+998901000006', subject: 'Matematika', salary_type: 'percent', salary_value: 27, status: 'active', groups: [] },
    { id: 7, full_name: 'Maftuna Saidova', first_name: 'Maftuna', last_name: 'Saidova', phone: '+998901000007', subject: 'Kimyo', salary_type: 'fixed', salary_value: 2500000, status: 'active', groups: [] },
  ],
  courses: [
    { id: 1, name: 'Ingliz tili', price: 500000, duration: 3 },
    { id: 2, name: 'Matematika', price: 450000, duration: 3 },
    { id: 3, name: 'Rus tili', price: 400000, duration: 3 },
    { id: 4, name: 'IT / Dasturlash', price: 700000, duration: 6 },
    { id: 5, name: 'SMM va Marketing', price: 600000, duration: 2 },
    { id: 6, name: 'Grafik Dizayn', price: 650000, duration: 3 },
    { id: 7, name: 'Kimyo', price: 480000, duration: 3 },
    { id: 8, name: 'Fizika', price: 460000, duration: 3 },
    { id: 9, name: 'IELTS', price: 800000, duration: 4 },
    { id: 10, name: 'Nemis tili', price: 520000, duration: 4 },
  ],
  rooms: [
    { id: 1, name: '1-xona', capacity: 20 },
    { id: 2, name: '2-xona', capacity: 15 },
    { id: 3, name: '3-xona', capacity: 12 },
    { id: 4, name: '4-xona', capacity: 12 },
    { id: 5, name: '5-xona', capacity: 15 },
  ],
  leads: [
    { id: 1, full_name: 'Kamola Nazarova', phone: '+998901234500', source: '1', status: 'new', columnId: 1, sectionId: 1, created_at: '2026-05-10' },
    { id: 2, full_name: 'Temur Ismoilov', phone: '+998931234500', source: '2', status: 'contacted', columnId: 2, sectionId: 3, created_at: '2026-05-11' },
    { id: 3, full_name: 'Sarvar Mirzayev', phone: '+998971234500', source: '3', status: 'trial', columnId: 3, sectionId: 5, created_at: '2026-05-13' },
    { id: 4, full_name: 'Gulnora Tosheva', phone: '+998901111222', source: '1', status: 'new', columnId: 1, sectionId: 2, created_at: '2026-05-14' },
    { id: 5, full_name: 'Mansur Kamolov', phone: '+998931111222', source: '4', status: 'new', columnId: 1, sectionId: 2, created_at: '2026-05-15' },
  ],
  archivedLeads: [],
  archiveReasons: [
    { id: 1, text: "Narx qimmat", isSystem: false },
    { id: 2, text: "Telefonni ko'tarmadi", isSystem: false },
    { id: 3, text: "Vaqti yo'q", isSystem: false },
    { id: 4, text: "Boshqa joy tanladi", isSystem: false },
    { id: 5, text: "Qayta aloqa yo'q", isSystem: false },
  ],
  leadColumns: [
    { id: 1, name: 'Yangi', title: 'Yangi', position: 1, color: '#6366f1' },
    { id: 2, name: "Bog'lanildi", title: "Bog'lanildi", position: 2, color: '#f59e0b' },
    { id: 3, name: 'Sinov darsi', title: 'Sinov darsi', position: 3, color: '#10b981' },
    { id: 4, name: 'Rad etildi', title: 'Rad etildi', position: 4, color: '#ef4444' },
  ],
  leadSources: [
    { id: 1, name: 'Instagram' },
    { id: 2, name: 'Telefon' },
    { id: 3, name: "Do'st orqali" },
    { id: 4, name: 'Sayt' },
    { id: 5, name: 'Telegram' },
    { id: 6, name: 'Facebook' },
    { id: 7, name: 'YouTube' },
    { id: 8, name: 'TikTok' },
    { id: 9, name: 'Bannyer/Reklama' },
    { id: 10, name: 'Boshqa' },
  ],
  leadSections: [
    { id: 1, name: '2026-yil 1-nabor', title: '2026-yil 1-nabor', columnId: 1 },
    { id: 2, name: '2026-yil 2-nabor', title: '2026-yil 2-nabor', columnId: 1 },
    { id: 3, name: '2026-yil 1-nabor', title: '2026-yil 1-nabor', columnId: 2 },
    { id: 4, name: '2026-yil 2-nabor', title: '2026-yil 2-nabor', columnId: 2 },
    { id: 5, name: '2026-yil 1-nabor', title: '2026-yil 1-nabor', columnId: 3 },
    { id: 6, name: '2026-yil 2-nabor', title: '2026-yil 2-nabor', columnId: 3 },
    { id: 7, name: '2026-yil 1-nabor', title: '2026-yil 1-nabor', columnId: 4 },
  ],
  leadForms: [],
  transactions: [
    { id: 1, student: 1, student_id: 1, amount: 500000, type: 'payment', payment_method: 'cash', date: '2026-05-01', created_at: '2026-05-01T10:00:00Z' },
    { id: 2, student: 2, student_id: 2, amount: 500000, type: 'payment', payment_method: 'card', date: '2026-05-02', created_at: '2026-05-02T11:00:00Z' },
    { id: 3, student: 3, student_id: 3, amount: 200000, type: 'payment', payment_method: 'cash', date: '2026-05-05', created_at: '2026-05-05T09:00:00Z' },
  ],
  expenses: [
    { id: 1, title: 'Ijara tolovi', amount: 2000000, category: 'Ijara', category_id: 1, date: '2026-05-01', created_at: '2026-05-01' },
    { id: 2, title: 'Elektr energiyasi', amount: 450000, category: 'Kommunal', category_id: 2, date: '2026-05-05', created_at: '2026-05-05' },
    { id: 3, title: 'Internet', amount: 200000, category: 'Kommunal', category_id: 2, date: '2026-05-05', created_at: '2026-05-05' },
  ],
  expenseCategories: [
    { id: 1, name: 'Ijara' },
    { id: 2, name: 'Kommunal' },
    { id: 3, name: 'Ish haqi' },
    { id: 4, name: 'Boshqa' },
  ],
  paymentTypes: [
    { id: 1, name: 'Naqd' },
    { id: 2, name: 'Karta' },
    { id: 3, name: "Bank o'tkazmasi" },
  ],
  salaryRules: [
    { id: 1, teacher: 1, teacher_name: 'Sherzod Alimov', type: 'percent', value: 30 },
    { id: 2, teacher: 2, teacher_name: 'Nodira Xasanova', type: 'fixed', value: 3000000 },
  ],
  salaryCalculations: [],
  attendance: [
    { id: 1, group: 1, student: 1, date: '2026-05-12', status: 'present' },
    { id: 2, group: 1, student: 2, date: '2026-05-12', status: 'absent' },
  ],
  studentLeaves: [
    { id: 1, student: { id: 5, full_name: 'Bobur Raximov', first_name: 'Bobur' }, group: { id: 1, name: 'English A1' }, reason: 'Shaxsiy', leave_date: '2026-04-01', type: 'active', comment: '' },
  ],
  exams: [
    { id: 1, name: 'Aprel imtihoni', group: 1, date: '2026-04-20', status: 'completed' },
  ],
  studentGroupLeaves: [
    { id: 1, name: 'Shaxsiy sabab' },
    { id: 2, name: 'Moliyaviy muammo' },
    { id: 3, name: "Ko'chib ketdi" },
  ],
};

// --- Load/Save localStorage ---
function loadDB() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Merge: default qiymatlar bilan birlashtir (yangi keylar uchun)
      return { ...defaultData, ...parsed };
    }
  } catch(e) {}
  return JSON.parse(JSON.stringify(defaultData)); // deep copy
}

function saveDB(db) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(db));
  } catch(e) {}
}

// Har doim localStorage dan yuklab ishlash
let db = loadDB();

// Har o'zgarishdan keyin saqla
function persist() {
  saveDB(db);
}

// ---- HELPERS ----
const paginate = (arr, params = {}) => {
  const page = parseInt(params?.page) || 1;
  const size = parseInt(params?.page_size) || 100;
  const start = (page - 1) * size;
  return { count: arr.length, results: arr.slice(start, start + size) };
};

// ============================================================
// EXPORTED API OBJECTS
// ============================================================

export const dashboardApi = {
  students: { getAll: async (p) => { await delay(); return paginate(db.students, p); } },
  studentBalances: { getAll: async () => { await delay(); return db.students.map(s => ({ student: s.id, balance: s.balance })); } },
  groups: { getAll: async (p) => { await delay(); return paginate(db.groups, p); } },
  leads: {
    getAll: async (p) => { await delay(); return paginate(db.leads, p); },
    delete: async (id) => { await delay(); db.leads = db.leads.filter(l => l.id !== id); persist(); return {}; },
  },
  transactions: { getAll: async (p) => { await delay(); return paginate(db.transactions, p); } },
  studentLeaves: { getAll: async (p) => { await delay(); return paginate(db.studentLeaves, p); } },
  courses: { getAll: async () => { await delay(); return { count: db.courses.length, results: [...db.courses] }; } },
  teachers: { getAll: async () => { await delay(); return { count: db.teachers.length, results: [...db.teachers] }; } },
  leaveReasons: { getAll: async () => { await delay(); return { count: db.studentGroupLeaves.length, results: [...db.studentGroupLeaves] }; } },
};

export const studentsApi = {
  getStudents: async (p) => { await delay(); return paginate(db.students, p); },
  getStudent: async (id) => { await delay(); return db.students.find(s => s.id === +id) || null; },
  createStudent: async (data) => {
    await delay();
    const s = { ...data, id: Date.now(), created_at: new Date().toISOString().slice(0, 10), full_name: ((data.first_name || '') + ' ' + (data.last_name || '')).trim() };
    db.students.push(s); persist(); return s;
  },
  updateStudent: async (id, data) => {
    await delay();
    const i = db.students.findIndex(s => s.id === +id);
    if (i !== -1) db.students[i] = { ...db.students[i], ...data };
    persist(); return db.students[i];
  },
  deleteStudent: async (id) => { await delay(); db.students = db.students.filter(s => s.id !== +id); persist(); return {}; },
  addPayment: async (id, data) => {
    await delay();
    const tx = { ...data, id: Date.now(), student: +id, student_id: +id, created_at: new Date().toISOString() };
    db.transactions.push(tx); persist(); return tx;
  },
  getPaymentHistory: async (id) => { await delay(); return db.transactions.filter(t => t.student === +id || t.student_id === +id); },
  addStudentToGroup: async (studentId, groupId) => { await delay(); return { student: +studentId, group: +groupId }; },
  getGroupsFromGroups: async (studentId) => { await delay(); return db.groups.slice(0, 2); },
  getLeadHistory: async (id) => { await delay(); return []; },
  getStudentHistory: async (id) => { await delay(); return []; },
  sendSms: async (ids, msg) => { await delay(); return { sent: ids.length }; },
  balanceStatus: async () => { await delay(); return db.students.map(s => ({ student_id: s.id, balance: s.balance })); },
};

export const groupsApi = {
  getAllGroups: async (p) => { await delay(); return paginate(db.groups, p); },
  createGroup: async (data) => {
    await delay();
    const g = { ...data, id: Date.now(), student_count: 0 };
    db.groups.push(g); persist(); return g;
  },
  updateGroup: async (id, data) => {
    await delay();
    const i = db.groups.findIndex(g => g.id === +id);
    if (i !== -1) db.groups[i] = { ...db.groups[i], ...data };
    persist(); return db.groups[i];
  },
  deleteGroup: async (id) => { await delay(); db.groups = db.groups.filter(g => g.id !== +id); persist(); return {}; },
  archiveGroup: async (id) => {
    await delay();
    const i = db.groups.findIndex(g => g.id === +id);
    if (i !== -1) db.groups[i].status = 'archived';
    persist(); return db.groups[i];
  },
  getGroupStudents: async (groupId) => { await delay(); return paginate(db.students.filter(s => s.group === +groupId)); },
  getGroupHistory: async (groupId) => { await delay(); return { results: [] }; },
  getAllCourses: async () => { await delay(); return { results: [...db.courses] }; },
  getAllTeachers: async () => { await delay(); return { results: [...db.teachers] }; },
  getAllRooms: async () => { await delay(); return { results: [...db.rooms] }; },
  getAttendance: async (groupId) => { await delay(); return paginate(db.attendance.filter(a => a.group === +groupId)); },
  createAttendance: async (data) => {
    await delay();
    const rec = { ...data, id: Date.now() };
    db.attendance.push(rec); persist(); return rec;
  },
  updateAttendance: async (id, data) => {
    await delay();
    const i = db.attendance.findIndex(a => a.id === +id);
    if (i !== -1) db.attendance[i] = { ...db.attendance[i], ...data };
    persist(); return db.attendance[i];
  },
  deleteAttendance: async (id) => { await delay(); db.attendance = db.attendance.filter(a => a.id !== +id); persist(); return {}; },
  sendGroupSms: async (groupId, data) => { await delay(); return { sent: true }; },
};

export const teachersApi = {
  getTeachers: async (p) => { await delay(); return paginate(db.teachers, p); },
  createTeacher: async (data) => {
    await delay();
    const t = { ...data, id: Date.now(), full_name: ((data.first_name || '') + ' ' + (data.last_name || '')).trim() };
    db.teachers.push(t); persist(); return t;
  },
  updateTeacher: async (id, data) => {
    await delay();
    const i = db.teachers.findIndex(t => t.id === +id);
    if (i !== -1) db.teachers[i] = { ...db.teachers[i], ...data };
    persist(); return db.teachers[i];
  },
  deleteTeacher: async (id) => { await delay(); db.teachers = db.teachers.filter(t => t.id !== +id); persist(); return {}; },
};

export const leadsApi = {
  getLeads: async (p) => { await delay(); return paginate(db.leads, p); },
  createLead: async (data) => {
    await delay();
    const l = { ...data, id: Date.now(), created_at: new Date().toISOString().slice(0, 10) };
    db.leads.push(l); persist(); return l;
  },
  updateLead: async (id, data) => {
    await delay();
    const i = db.leads.findIndex(l => l.id === +id);
    if (i !== -1) {
      // full_name ni ham yangilaymiz
      const updated = { ...db.leads[i], ...data };
      if (data.title) updated.full_name = data.title;
      if (data.full_name) updated.title = data.full_name;
      db.leads[i] = updated;
    }
    persist(); return db.leads[i];
  },
  deleteLead: async (id) => {
    await delay();
    // Arxivga saqlab qo'yamiz
    const lead = db.leads.find(l => l.id === +id);
    if (lead) {
      db.archivedLeads = db.archivedLeads || [];
      db.archivedLeads.unshift({ ...lead, archivedAt: new Date().toISOString() });
    }
    db.leads = db.leads.filter(l => l.id !== +id);
    persist(); return {};
  },
  getArchivedLeads: async () => { await delay(); return [...(db.archivedLeads || [])]; },
  restoreLead: async (id) => {
    await delay();
    const lead = (db.archivedLeads || []).find(l => l.id === +id);
    if (lead) {
      const newLead = { ...lead, id: Date.now(), archivedAt: undefined };
      db.leads.push(newLead);
      db.archivedLeads = db.archivedLeads.filter(l => l.id !== +id);
      persist(); return newLead;
    }
    return null;
  },
  getColumns: async () => { await delay(); return [...db.leadColumns]; },
  createColumn: async (data) => {
    await delay();
    const c = { ...data, id: Date.now(), title: data.title || data.name };
    db.leadColumns.push(c); persist(); return c;
  },
  updateColumn: async (id, data) => {
    await delay();
    const i = db.leadColumns.findIndex(c => c.id === +id);
    if (i !== -1) db.leadColumns[i] = { ...db.leadColumns[i], ...data };
    persist(); return db.leadColumns[i];
  },
  deleteColumn: async (id) => { await delay(); db.leadColumns = db.leadColumns.filter(c => c.id !== +id); persist(); return {}; },
  deletePipeline: async (id) => { await delay(); db.leadColumns = db.leadColumns.filter(c => c.id !== +id); persist(); return {}; },
  getSources: async () => { await delay(); return [...db.leadSources]; },
  createSource: async (data) => {
    await delay();
    const s = { ...data, id: Date.now() };
    db.leadSources.push(s); persist(); return s;
  },
  updateSource: async (id, data) => {
    await delay();
    const i = db.leadSources.findIndex(s => s.id === +id);
    if (i !== -1) db.leadSources[i] = { ...db.leadSources[i], ...data };
    persist(); return db.leadSources[i];
  },
  deleteSource: async (id) => { await delay(); db.leadSources = db.leadSources.filter(s => s.id !== +id); persist(); return {}; },
  getSections: async () => { await delay(); return [...db.leadSections]; },
  createSection: async (data) => {
    await delay();
    const s = {
      ...data,
      id: Date.now(),
      title: data.title || data.name,
      name: data.name || data.title,
      columnId: data.columnId || data.pipeline
    };
    db.leadSections.push(s); persist(); return s;
  },
  updateSection: async (id, data) => {
    await delay();
    const i = db.leadSections.findIndex(s => s.id === +id || s.id === id);
    if (i !== -1) {
      db.leadSections[i] = { ...db.leadSections[i], ...data };
      if (data.title) db.leadSections[i].name = data.title;
      if (data.name) db.leadSections[i].title = data.name;
    }
    persist(); return db.leadSections[i];
  },
  deleteSection: async (id) => {
    await delay();
    db.leadSections = db.leadSections.filter(s => s.id !== +id && s.id !== id);
    persist(); return {};
  },
  getLeadForms: async () => { await delay(); return [...db.leadForms]; },
  createLeadForm: async (data) => {
    await delay();
    const f = { ...data, id: Date.now() };
    db.leadForms.push(f); persist(); return f;
  },
  updateLeadForm: async (id, data) => {
    await delay();
    const i = db.leadForms.findIndex(f => f.id === +id);
    if (i !== -1) db.leadForms[i] = { ...db.leadForms[i], ...data };
    persist(); return db.leadForms[i];
  },
  deleteLeadForm: async (id) => { await delay(); db.leadForms = db.leadForms.filter(f => f.id !== +id); persist(); return {}; },
  getCourses: async () => { await delay(); return { results: [...db.courses] }; },
  getEmployees: async () => { await delay(); return { results: [...db.teachers] }; },
  getGroups: async () => { await delay(); return { results: [...db.groups] }; },
  getArchiveReasons: async () => { await delay(); db.archiveReasons = db.archiveReasons || []; return [...db.archiveReasons]; },
  createArchiveReason: async (text) => {
    await delay();
    db.archiveReasons = db.archiveReasons || [];
    const r = { id: Date.now(), text, isSystem: false };
    db.archiveReasons.push(r); persist(); return r;
  },
  deleteArchiveReason: async (id) => {
    await delay();
    db.archiveReasons = (db.archiveReasons || []).filter(r => r.id !== +id && r.id !== id);
    persist(); return {};
  },
  hardDeleteArchivedLead: async (id) => {
    await delay();
    db.archivedLeads = (db.archivedLeads || []).filter(l => l.id !== +id && l.id !== id);
    persist(); return {};
  },
  createStudentFromLead: async (leadId, groupId, data) => {
    await delay();
    const lead = db.leads.find(l => l.id === +leadId);
    const student = { ...data, id: Date.now(), full_name: lead?.full_name || data.full_name || '', group: +groupId, status: 'active', balance: 0, created_at: new Date().toISOString().slice(0, 10) };
    db.students.push(student);
    // Lidni arxivga o'tkazamiz
    if (lead) {
      db.archivedLeads = db.archivedLeads || [];
      db.archivedLeads.unshift({ ...lead, archivedAt: new Date().toISOString(), archiveReason: 'Talabaga aylandi' });
    }
    db.leads = db.leads.filter(l => l.id !== +leadId);
    persist(); return student;
  },
};

export const financeApi = {
  payments: {
    getAll: async (p) => { await delay(); return paginate(db.transactions, p); },
    create: async (data) => {
      await delay();
      const tx = { ...data, id: Date.now(), created_at: new Date().toISOString() };
      db.transactions.push(tx); persist(); return tx;
    },
  },
  expenses: {
    getAll: async (p) => { await delay(); return paginate(db.expenses, p); },
    create: async (data) => {
      await delay();
      const e = { ...data, id: Date.now(), created_at: new Date().toISOString().slice(0, 10) };
      db.expenses.push(e); persist(); return e;
    },
    delete: async (id) => { await delay(); db.expenses = db.expenses.filter(e => e.id !== +id); persist(); return {}; },
  },
  expenseCategories: {
    getAll: async () => { await delay(); return { results: [...db.expenseCategories] }; },
    create: async (data) => {
      await delay();
      const c = { ...data, id: Date.now() };
      db.expenseCategories.push(c); persist(); return c;
    },
    update: async (id, data) => {
      await delay();
      const i = db.expenseCategories.findIndex(c => c.id === +id);
      if (i !== -1) db.expenseCategories[i] = { ...db.expenseCategories[i], ...data };
      persist(); return db.expenseCategories[i];
    },
    delete: async (id) => { await delay(); db.expenseCategories = db.expenseCategories.filter(c => c.id !== +id); persist(); return {}; },
  },
  paymentTypes: { getAll: async () => { await delay(); return { results: [...db.paymentTypes] }; } },
  salaryRules: {
    getAll: async () => { await delay(); return { results: [...db.salaryRules] }; },
    create: async (data) => {
      await delay();
      const r = { ...data, id: Date.now() };
      db.salaryRules.push(r); persist(); return r;
    },
    update: async (id, data) => {
      await delay();
      const i = db.salaryRules.findIndex(r => r.id === +id);
      if (i !== -1) db.salaryRules[i] = { ...db.salaryRules[i], ...data };
      persist(); return db.salaryRules[i];
    },
    delete: async (id) => { await delay(); db.salaryRules = db.salaryRules.filter(r => r.id !== +id); persist(); return {}; },
  },
  salaryCalculations: {
    calculate: async (params) => {
      await delay();
      return { id: Date.now(), month: params.month, status: 'calculated', results: db.teachers.map(t => ({ teacher: t.id, teacher_name: t.full_name, amount: t.salary_value || 2000000 })) };
    },
  },
};

export const reportsApi = {
  leadsReport: {
    getStatistics: async () => {
      await delay();
      return { total: db.leads.length, converted: 1, lost: 0, pending: db.leads.length - 1 };
    },
    getBarChart: async () => {
      await delay();
      return [
        { month: 'Yan', leads: 12, converted: 5 },
        { month: 'Fev', leads: 18, converted: 8 },
        { month: 'Mar', leads: 25, converted: 12 },
        { month: 'Apr', leads: 20, converted: 9 },
        { month: 'May', leads: db.leads.length, converted: 1 },
      ];
    },
    getPieChart: async () => {
      await delay();
      return db.leadSources.map(s => ({ source: s.name, count: db.leads.filter(l => l.source === String(s.id)).length || 1 }));
    },
  },
  conversionReports: {
    getBySource: async () => {
      await delay();
      return db.leadSources.map(s => ({ source: s.name, total: 5, converted: 2, rate: 40 }));
    },
    getByEmployee: async () => {
      await delay();
      return db.teachers.map(t => ({ employee: t.full_name, total: 8, converted: 3, rate: 37.5 }));
    },
    getFunnel: async () => {
      await delay();
      return db.leadColumns.map((c, i) => ({ stage: c.name, count: Math.max(1, 10 - i * 3) }));
    },
  },
};

export const settingsApi = {
  rooms: {
    getAll: async () => { await delay(); return { results: [...db.rooms] }; },
    create: async (data) => {
      await delay();
      const r = { ...data, id: Date.now() };
      db.rooms.push(r); persist(); return r;
    },
    update: async (id, data) => {
      await delay();
      const i = db.rooms.findIndex(r => r.id === +id);
      if (i !== -1) db.rooms[i] = { ...db.rooms[i], ...data };
      persist(); return db.rooms[i];
    },
    delete: async (id) => { await delay(); db.rooms = db.rooms.filter(r => r.id !== +id); persist(); return {}; },
  },
  exams: {
    getAll: async () => { await delay(); return { results: [...db.exams] }; },
    create: async (data) => {
      await delay();
      const e = { ...data, id: Date.now() };
      db.exams.push(e); persist(); return e;
    },
    update: async (id, data) => {
      await delay();
      const i = db.exams.findIndex(e => e.id === +id);
      if (i !== -1) db.exams[i] = { ...db.exams[i], ...data };
      persist(); return db.exams[i];
    },
    delete: async (id) => { await delay(); db.exams = db.exams.filter(e => e.id !== +id); persist(); return {}; },
  },
  examSettings: {
    get: async () => { await delay(); return { passing_score: 60, max_score: 100 }; },
    update: async (data) => { await delay(); return { ...data }; },
  },
  organization: {
    getSettings: async () => { await delay(); return { name: 'SmartTalim', phone: '+998712345678', address: 'Toshkent', logo: '' }; },
    updateSettings: async (data) => { await delay(); return { ...data }; },
  },
  studentGroupLeaves: {
    getAll: async () => { await delay(); return { results: [...db.studentGroupLeaves] }; },
    create: async (data) => {
      await delay();
      const r = { ...data, id: Date.now() };
      db.studentGroupLeaves.push(r); persist(); return r;
    },
    update: async (id, data) => {
      await delay();
      const i = db.studentGroupLeaves.findIndex(r => r.id === +id);
      if (i !== -1) db.studentGroupLeaves[i] = { ...db.studentGroupLeaves[i], ...data };
      persist(); return db.studentGroupLeaves[i];
    },
    delete: async (id) => { await delay(); db.studentGroupLeaves = db.studentGroupLeaves.filter(r => r.id !== +id); persist(); return {}; },
  },
  billing: {
    getCurrent: async () => { await delay(); return { plan: 'Pro', expires: '2026-12-31', students_limit: 500, students_used: db.students.length }; },
    getPlans: async () => { await delay(); return [{ id: 1, name: 'Basic', price: 100000, students: 100 }, { id: 2, name: 'Pro', price: 250000, students: 500 }, { id: 3, name: 'Enterprise', price: 500000, students: 2000 }]; },
    getHistory: async () => { await delay(); return [{ id: 1, plan: 'Pro', amount: 250000, date: '2026-01-01' }]; },
    pay: async (data) => { await delay(); return { success: true, ...data }; },
  },
  subscriptions: {
    get: async () => { await delay(); return { id: 1, plan: 'Pro', status: 'active', renew_date: '2026-12-31' }; },
    create: async (data) => { await delay(); return { ...data, id: Date.now() }; },
    update: async (id, data) => { await delay(); return { id: +id, ...data }; },
  },
};
