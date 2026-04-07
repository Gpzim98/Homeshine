// ═══════════════════════════════════════════════════════════════
//  TRANSLATIONS
// ═══════════════════════════════════════════════════════════════
const TRANSLATIONS = {
  pt: {
    welcome:'Bem-vinda!', username:'Usuário', password:'Senha', enter:'Entrar',
    loginError:'Usuário ou senha incorretos.',
    home:'INÍCIO', history:'HISTÓRICO', calendar:'CALENDÁRIO', logout:'SAIR',
    schedule:'AGENDA', clients:'CLIENTES', team:'EQUIPE',
    yourDay:'Seu dia de hoje', greeting:'Olá',
    noJobs:'Você não tem serviços hoje.', restDay:'Aproveite seu dia de descanso!',
    progress:'Progresso', tasks:'Tarefas',
    pending:'Pendente', inProgress:'Em andamento', done:'Concluída',
    finishJob:'🎉 Marcar limpeza como concluída',
    cleaningDone:'Limpeza concluída!',
    finishAlert:'✨ Limpeza marcada como concluída! Ótimo trabalho!',
    adminPanel:'Painel Admin', weekSchedule:'Programação da Semana',
    manage:'Gerenciar', clientsRoutes:'Clientes & Roteiros', employees:'Funcionárias',
    noServiceDay:'Nenhum serviço neste dia.', tapPlus:'Toque em + para programar.',
    checkedAt:'Concluído às',
    routeInfoLabel:'Roteiro do Dia',
    routeInfoModalLabel:'🗺️ Informações do Roteiro',
    routeInfoPlaceholder:'Ex: Entrada pela garagem, chave no cofre #3...',
    calTitle:'Calendário', calGreeting:'Seus agendamentos',
    noJobsDay:'Nenhum serviço neste dia.',
    days:['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'],
    months:['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'],
    bookTitle:'Book', bookClient:'Cliente', bookProfile:'Perfil', bookNotes:'Notas', noNotes:'Nenhuma nota adicionada.',
    addNote:'Nova Nota', editNote:'Editar Nota', noteTitle:'Título', noteContent:'Conteúdo',
    noteTitlePlaceholder:'Ex: Certificações, Contato de emergência...',
    noteContentPlaceholder:'Informações...', deleteNote:'🗑 Excluir Nota',
    yourCleanings:'Suas limpezas', histTitle:'Histórico',
    noCleaning:'Nenhuma limpeza concluída ainda.', tasksDone:'tarefas concluídas',
    newSchedule:'Nova Programação', editSchedule:'Editar Programação',
    date:'Data', client:'Cliente', cleaners:'Funcionárias',
    obs:'Observação (opcional)', obsPh:'Instruções especiais...',
    save:'Salvar', cancel:'Cancelar',
    deleteSchedule:'🗑 Excluir', deleteScheduleConfirm:'Excluir esta programação?',
    newClient:'Novo Cliente', editClient:'Editar Cliente',
    clientName:'Nome do cliente / casa', clientAddr:'Endereço',
    cleaningRoute:'Roteiro de Limpeza', addRoom:'+ Adicionar Cômodo',
    deleteClient:'🗑 Excluir Cliente', deleteClientConfirm:'Excluir este cliente?',
    newEmployee:'Nova Funcionária', editEmployee:'Editar Funcionária',
    fullName:'Nome completo', loginUser:'Usuário (login)',
    deleteEmployee:'🗑 Excluir Funcionária', deleteEmployeeConfirm:'Excluir esta funcionária?',
    fillFields:'Preencha todos os campos.', passMin:'A senha deve ter pelo menos 4 caracteres.',
    userExists:'Este usuário já existe.',
    fillNameAddr:'Preencha nome e endereço.',
    fillSchedule:'Preencha todos os campos e selecione ao menos uma funcionária.',
    statusPending:'🕐 Pendente', statusInProgress:'⏳ Em andamento', statusDone:'✔ Concluída',
  },
  en: {
    welcome:'Welcome!', username:'Username', password:'Password', enter:'Sign In',
    loginError:'Incorrect username or password.',
    home:'HOME', history:'HISTORY', calendar:'CALENDAR', logout:'LOGOUT',
    schedule:'SCHEDULE', clients:'CLIENTS', team:'TEAM',
    yourDay:'Your day today', greeting:'Hello',
    noJobs:'You have no services today.', restDay:'Enjoy your day off!',
    progress:'Progress', tasks:'Tasks',
    pending:'Pending', inProgress:'In progress', done:'Done',
    finishJob:'🎉 Mark cleaning as complete',
    cleaningDone:'Cleaning complete!',
    finishAlert:'✨ Cleaning marked as complete! Great work!',
    adminPanel:'Admin Panel', weekSchedule:'Weekly Schedule',
    manage:'Manage', clientsRoutes:'Clients & Routes', employees:'Cleaners',
    noServiceDay:'No services on this day.', tapPlus:'Tap + to schedule.',
    checkedAt:'Done at',
    routeInfoLabel:'Day Route',
    routeInfoModalLabel:'🗺️ Route Information',
    routeInfoPlaceholder:'e.g. Enter through garage, key in safe #3...',
    calTitle:'Calendar', calGreeting:'Your schedule',
    noJobsDay:'No services on this day.',
    days:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
    months:['January','February','March','April','May','June','July','August','September','October','November','December'],
    bookTitle:'Book', bookClient:'Client', bookProfile:'Profile', bookNotes:'Notes', noNotes:'No notes added.',
    addNote:'New Note', editNote:'Edit Note', noteTitle:'Title', noteContent:'Content',
    noteTitlePlaceholder:'e.g. Certifications, Emergency contact...',
    noteContentPlaceholder:'Information...', deleteNote:'🗑 Delete Note',
    yourCleanings:'Your cleanings', histTitle:'History',
    noCleaning:'No completed cleanings yet.', tasksDone:'tasks completed',
    newSchedule:'New Schedule', editSchedule:'Edit Schedule',
    date:'Date', client:'Client', cleaners:'Cleaners',
    obs:'Note (optional)', obsPh:'Special instructions...',
    save:'Save', cancel:'Cancel',
    deleteSchedule:'🗑 Delete', deleteScheduleConfirm:'Delete this schedule?',
    newClient:'New Client', editClient:'Edit Client',
    clientName:'Client / house name', clientAddr:'Address',
    cleaningRoute:'Cleaning Route', addRoom:'+ Add Room',
    deleteClient:'🗑 Delete Client', deleteClientConfirm:'Delete this client?',
    newEmployee:'New Cleaner', editEmployee:'Edit Cleaner',
    fullName:'Full name', loginUser:'Username (login)',
    deleteEmployee:'🗑 Delete Cleaner', deleteEmployeeConfirm:'Delete this cleaner?',
    fillFields:'Please fill in all fields.', passMin:'Password must be at least 4 characters.',
    userExists:'This username already exists.',
    fillNameAddr:'Please fill in name and address.',
    fillSchedule:'Fill all fields and select at least one cleaner.',
    statusPending:'🕐 Pending', statusInProgress:'⏳ In progress', statusDone:'✔ Done',
  },
  es: {
    welcome:'¡Bienvenido/a!', username:'Usuario', password:'Contraseña', enter:'Entrar',
    loginError:'Usuario o contraseña incorrectos.',
    home:'INICIO', history:'HISTORIAL', calendar:'CALENDARIO', logout:'SALIR',
    schedule:'AGENDA', clients:'CLIENTES', team:'EQUIPO',
    yourDay:'Tu día de hoy', greeting:'Hola',
    noJobs:'No tienes servicios hoy.', restDay:'¡Disfruta tu día de descanso!',
    progress:'Progreso', tasks:'Tareas',
    pending:'Pendiente', inProgress:'En progreso', done:'Completado',
    finishJob:'🎉 Marcar limpieza como completada',
    cleaningDone:'¡Limpieza completada!',
    finishAlert:'✨ ¡Limpieza completada! ¡Excelente trabajo!',
    adminPanel:'Panel Admin', weekSchedule:'Programación Semanal',
    manage:'Gestionar', clientsRoutes:'Clientes & Rutas', employees:'Limpiadoras',
    noServiceDay:'Ningún servicio este día.', tapPlus:'Toca + para programar.',
    checkedAt:'Completado a las',
    routeInfoLabel:'Ruta del Día',
    routeInfoModalLabel:'🗺️ Información de Ruta',
    routeInfoPlaceholder:'Ej: Entrar por el garaje, llave en caja #3...',
    calTitle:'Calendario', calGreeting:'Tus agendamientos',
    noJobsDay:'Ningún servicio este día.',
    days:['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'],
    months:['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],
    bookTitle:'Book', bookClient:'Cliente', bookProfile:'Perfil', bookNotes:'Notas', noNotes:'No hay notas añadidas.',
    addNote:'Nueva Nota', editNote:'Editar Nota', noteTitle:'Título', noteContent:'Contenido',
    noteTitlePlaceholder:'Ej: Certificaciones, Contacto de emergencia...',
    noteContentPlaceholder:'Información...', deleteNote:'🗑 Eliminar Nota',
    yourCleanings:'Tus limpiezas', histTitle:'Historial',
    noCleaning:'Ninguna limpieza completada aún.', tasksDone:'tareas completadas',
    newSchedule:'Nueva Programación', editSchedule:'Editar Programación',
    date:'Fecha', client:'Cliente', cleaners:'Limpiadoras',
    obs:'Observación (opcional)', obsPh:'Instrucciones especiales...',
    save:'Guardar', cancel:'Cancelar',
    deleteSchedule:'🗑 Eliminar', deleteScheduleConfirm:'¿Eliminar esta programación?',
    newClient:'Nuevo Cliente', editClient:'Editar Cliente',
    clientName:'Nombre del cliente / casa', clientAddr:'Dirección',
    cleaningRoute:'Ruta de Limpieza', addRoom:'+ Agregar Habitación',
    deleteClient:'🗑 Eliminar Cliente', deleteClientConfirm:'¿Eliminar este cliente?',
    newEmployee:'Nueva Limpiadora', editEmployee:'Editar Limpiadora',
    fullName:'Nombre completo', loginUser:'Usuario (login)',
    deleteEmployee:'🗑 Eliminar Limpiadora', deleteEmployeeConfirm:'¿Eliminar esta limpiadora?',
    fillFields:'Por favor completa todos los campos.', passMin:'La contraseña debe tener al menos 4 caracteres.',
    userExists:'Este usuario ya existe.',
    fillNameAddr:'Completa el nombre y la dirección.',
    fillSchedule:'Completa todos los campos y selecciona al menos una limpiadora.',
    statusPending:'🕐 Pendiente', statusInProgress:'⏳ En progreso', statusDone:'✔ Completado',
  }
};

let currentLang = localStorage.getItem('hs_lang') || 'pt';
function t(key) { return TRANSLATIONS[currentLang][key] || key; }

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('hs_lang', lang);
  ['pt','en','es'].forEach(l => {
    const btn = document.getElementById('lang-'+l);
    if (btn) btn.classList.toggle('active', l === lang);
  });
  applyTranslations();
}

function applyTranslations() {
  // Login screen
  const el = (id) => document.getElementById(id);
  if (el('login-title'))    el('login-title').textContent    = t('welcome');
  if (el('label-username')) el('label-username').textContent = t('username');
  if (el('label-password')) el('label-password').textContent = t('password');
  if (el('btn-enter'))      el('btn-enter').textContent      = t('enter');
  if (el('login-error'))    el('login-error').textContent    = t('loginError');

  // All data-i18n elements (nav labels)
  document.querySelectorAll('[data-i18n]').forEach(node => {
    node.textContent = t(node.getAttribute('data-i18n'));
  });

  // Modal labels
  if (el('lbl-sch-date'))   el('lbl-sch-date').textContent   = t('date');
  if (el('lbl-sch-client')) el('lbl-sch-client').textContent = t('client');
  if (el('lbl-sch-emp'))    el('lbl-sch-emp').textContent    = t('cleaners');
  if (el('lbl-sch-route'))  el('lbl-sch-route').textContent  = t('routeInfoModalLabel');
  if (el('lbl-sch-obs'))    el('lbl-sch-obs').textContent    = t('obs');
  if (el('sch-obs'))        el('sch-obs').placeholder        = t('obsPh');
  if (el('sch-route-info')) el('sch-route-info').placeholder = t('routeInfoPlaceholder');
  if (el('btn-sch-cancel')) el('btn-sch-cancel').textContent = t('cancel');
  if (el('btn-sch-save'))   el('btn-sch-save').textContent   = t('save');
  if (el('lbl-cli-name'))   el('lbl-cli-name').textContent   = t('clientName');
  if (el('lbl-cli-addr'))   el('lbl-cli-addr').textContent   = t('clientAddr');
  if (el('lbl-cleaning-route')) el('lbl-cleaning-route').textContent = t('cleaningRoute');
  if (el('btn-add-room'))   el('btn-add-room').textContent   = t('addRoom');
  if (el('btn-cli-cancel')) el('btn-cli-cancel').textContent = t('cancel');
  if (el('btn-cli-save'))   el('btn-cli-save').textContent   = t('save');
  if (el('btn-cli-del'))    el('btn-cli-del').textContent    = t('deleteClient');
  if (el('lbl-emp-name'))   el('lbl-emp-name').textContent   = t('fullName');
  if (el('lbl-emp-user'))   el('lbl-emp-user').textContent   = t('loginUser');
  if (el('btn-emp-cancel')) el('btn-emp-cancel').textContent = t('cancel');
  if (el('btn-emp-save'))   el('btn-emp-save').textContent   = t('save');
  if (el('btn-emp-del'))    el('btn-emp-del').textContent    = t('deleteEmployee');
  if (el('lbl-note-title'))   el('lbl-note-title').textContent   = t('noteTitle');
  if (el('lbl-note-content')) el('lbl-note-content').textContent = t('noteContent');
  if (el('note-title'))       el('note-title').placeholder       = t('noteTitlePlaceholder');
  if (el('note-content'))     el('note-content').placeholder     = t('noteContentPlaceholder');
  if (el('btn-note-cancel'))  el('btn-note-cancel').textContent  = t('cancel');
  if (el('btn-note-save'))    el('btn-note-save').textContent    = t('save');
  if (el('route-info-label-text')) el('route-info-label-text').textContent = t('routeInfoLabel');
  if (el('cl-prog-text'))     el('cl-prog-text').textContent     = t('progress');
  if (el('btn-finish-job'))   el('btn-finish-job').textContent   = t('finishJob');
  if (el('hist-greeting'))    el('hist-greeting').textContent    = t('yourCleanings');
  if (el('hist-title'))       el('hist-title').textContent       = t('histTitle');
  if (el('cal-title'))        el('cal-title').textContent        = t('calTitle');
  if (el('cal-greeting'))     el('cal-greeting').textContent     = t('calGreeting');
  if (el('adm-greeting'))     el('adm-greeting').textContent     = t('adminPanel');
  if (el('adm-week-title'))   el('adm-week-title').textContent   = t('weekSchedule');
  if (el('adm-cli-greeting')) el('adm-cli-greeting').textContent = t('manage');
  if (el('adm-cli-title'))    el('adm-cli-title').textContent    = t('clientsRoutes');
  if (el('adm-emp-greeting')) el('adm-emp-greeting').textContent = t('manage');
  if (el('adm-emp-title'))    el('adm-emp-title').textContent    = t('employees');

  // Re-render current screen content
  if (currentUser) {
    const active = document.querySelector('.screen.active');
    if (!active) return;
    const id = active.id;
    if (id === 'screen-emp-home')       renderEmpHome();
    else if (id === 'screen-emp-history')   renderEmpHistory();
    else if (id === 'screen-emp-calendar')  renderCalendar();
    else if (id === 'screen-admin-home')    renderAdminSchedule();
    else if (id === 'screen-admin-clients') renderAdminClients();
    else if (id === 'screen-admin-employees') renderAdminEmployees();
    else if (id === 'screen-admin-book')    renderBookContent();
  }
}

// ═══════════════════════════════════════════════════════════════
//  DATA LAYER — localStorage
// ═══════════════════════════════════════════════════════════════
const DB = {
  get(k)      { try { return JSON.parse(localStorage.getItem('brilho_'+k)) || null; } catch { return null; } },
  set(k,v)    { localStorage.setItem('brilho_'+k, JSON.stringify(v)); },
  getArr(k)   { return this.get(k) || []; },
};

function seed() {
  if (DB.get('seeded')) return;
  // ⚠️ Acesse como admin e cadastre os usuários reais pelo painel.
  const users = [
    { id:'u1', name:'Admin', username:'admin', password:'admin', role:'admin' },
  ];
  const clients = [];
  DB.set('users', users);
  DB.set('clients', clients);
  DB.set('schedules', []);
  DB.set('checklists', []);
  DB.set('books', []);
  DB.set('seeded', true);
}
seed();

// ═══════════════════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════════════════
let currentUser         = null;
let currentJobId        = null;
let selectedWeekOffset  = 0;
let selectedDayIndex    = new Date().getDay() === 0 ? 0 : new Date().getDay() - 1;
let editingClientRooms  = [];
let calYear             = new Date().getFullYear();
let calMonth            = new Date().getMonth();
let calSelectedDay      = null;

// ═══════════════════════════════════════════════════════════════
//  AUTH
// ═══════════════════════════════════════════════════════════════
function doLogin() {
  const u = document.getElementById('login-user').value.trim().toLowerCase();
  const p = document.getElementById('login-pass').value;
  const user = DB.getArr('users').find(x => x.username.toLowerCase() === u && x.password === p);
  if (!user) { document.getElementById('login-error').style.display='block'; return; }
  currentUser = user;
  document.getElementById('login-error').style.display='none';
  if (user.role === 'admin') showAdminTab('schedule');
  else showEmpTab('home');
}

document.getElementById('login-pass').addEventListener('keydown', e => { if(e.key==='Enter') doLogin(); });
document.getElementById('login-user').addEventListener('keydown', e => { if(e.key==='Enter') document.getElementById('login-pass').focus(); });

function logout() {
  currentUser = null;
  showScreen('screen-login');
  document.getElementById('login-user').value='';
  document.getElementById('login-pass').value='';
}

// ═══════════════════════════════════════════════════════════════
//  SCREENS
// ═══════════════════════════════════════════════════════════════
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

let lastScreen = null;
function goBack() { if (lastScreen) showScreen(lastScreen); }

// ═══════════════════════════════════════════════════════════════
//  EMPLOYEE TABS
// ═══════════════════════════════════════════════════════════════
function showEmpTab(tab) {
  if (tab === 'home')     { renderEmpHome();    showScreen('screen-emp-home'); }
  else if (tab === 'history')  { renderEmpHistory(); showScreen('screen-emp-history'); }
  else if (tab === 'calendar') { renderCalendar();   showScreen('screen-emp-calendar'); }
}

function renderEmpHome() {
  document.getElementById('emp-greeting-name').textContent = currentUser.name.split(' ')[0];
  document.getElementById('emp-home-subtitle').textContent = t('yourDay');
  const today = new Date();
  document.getElementById('emp-date-badge').textContent =
    today.toLocaleDateString('pt-BR', {weekday:'long',day:'numeric',month:'long'});
  const todayStr   = today.toISOString().split('T')[0];
  const schedules  = DB.getArr('schedules');
  const clients    = DB.getArr('clients');
  const checklists = DB.getArr('checklists');
  const todayJobs  = schedules.filter(s => s.date === todayStr && s.employeeIds.includes(currentUser.id));
  const wrap = document.getElementById('emp-jobs-wrap');
  if (todayJobs.length === 0) {
    wrap.innerHTML = `<div style="height:24px"></div><div class="no-job-card"><div class="emoji">🎉</div><p>${t('noJobs')}<br>${t('restDay')}</p></div>`;
    return;
  }
  wrap.innerHTML = '<div style="height:12px"></div>' + todayJobs.map(job => {
    const client = clients.find(c => c.id === job.clientId);
    if (!client) return '';
    const cl = checklists.find(x => x.scheduleId===job.id && x.employeeId===currentUser.id);
    const totalTasks = client.rooms.reduce((a,r) => a+r.tasks.length, 0);
    const doneTasks  = cl ? cl.items.filter(i=>i.done).length : 0;
    const pct = totalTasks ? Math.round(doneTasks/totalTasks*100) : 0;
    let statusHtml = '';
    if (cl && cl.completedAt)  statusHtml = `<span class="status-badge done">${t('statusDone')}</span>`;
    else if (doneTasks > 0)    statusHtml = `<span class="status-badge in-progress">${t('statusInProgress')}</span>`;
    else                       statusHtml = `<span class="status-badge pending">${t('statusPending')}</span>`;
    return `<div class="job-card" onclick="openChecklist('${job.id}')">
      <div class="job-card-header">
        <div class="job-icon green">🏡</div>
        <div class="job-card-info">
          <div class="client-name">${client.name}</div>
          <div class="client-addr">📍 ${client.address}</div>
          ${statusHtml}
        </div>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-label"><span>${t('tasks')}</span><span>${doneTasks}/${totalTasks}</span></div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
    </div>`;
  }).join('');
}

function renderEmpHistory() {
  document.getElementById('hist-greeting').textContent = t('yourCleanings');
  document.getElementById('hist-title').textContent    = t('histTitle');
  const checklists = DB.getArr('checklists').filter(x => x.employeeId===currentUser.id && x.completedAt);
  const clients    = DB.getArr('clients');
  const schedules  = DB.getArr('schedules');
  const el = document.getElementById('emp-history-list');
  if (checklists.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="es-icon">📋</div><p>${t('noCleaning')}</p></div>`;
    return;
  }
  const sorted = [...checklists].sort((a,b) => new Date(b.completedAt)-new Date(a.completedAt));
  el.innerHTML = sorted.map(cl => {
    const sch    = schedules.find(s => s.id===cl.scheduleId);
    const client = sch ? clients.find(c => c.id===sch.clientId) : null;
    if (!client) return '';
    const total = cl.items.length;
    const done  = cl.items.filter(i => i.done).length;
    const date  = new Date(cl.completedAt).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
    return `<div class="history-item">
      <div class="history-icon">✅</div>
      <div class="history-info">
        <div class="h-client">${client.name}</div>
        <div class="h-date">📅 ${date}</div>
        <div class="h-tasks">✔ ${done}/${total} ${t('tasksDone')}</div>
      </div>
    </div>`;
  }).join('');
}

// ═══════════════════════════════════════════════════════════════
//  CALENDAR — current week only (no navigation)
// ═══════════════════════════════════════════════════════════════
function getWeekDatesEmp() {
  // Returns [Mon, Tue, Wed, Thu, Fri, Sat, Sun] of the current week
  const today  = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  monday.setHours(0,0,0,0);
  return Array.from({length:7}, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

function renderCalendar() {
  document.getElementById('cal-title').textContent    = t('calTitle');
  document.getElementById('cal-greeting').textContent = t('calGreeting');

  const days      = t('days'); // ['Dom','Seg',...]
  const todayStr  = new Date().toISOString().split('T')[0];
  const weekDays  = getWeekDatesEmp();
  const schedules = DB.getArr('schedules');
  const jobDays   = new Set(
    schedules.filter(s => s.employeeIds.includes(currentUser.id)).map(s => s.date)
  );

  // Week label (e.g. "7 – 13 Abril")
  const months   = t('months');
  const first    = weekDays[0];
  const last     = weekDays[6];
  const rangeLabel = first.getMonth() === last.getMonth()
    ? `${first.getDate()} – ${last.getDate()} ${months[first.getMonth()]}`
    : `${first.getDate()} ${months[first.getMonth()]} – ${last.getDate()} ${months[last.getMonth()]}`;
  document.getElementById('cal-week-label').textContent = rangeLabel;

  // Auto-select today if not set or not in this week
  const weekStrs = weekDays.map(d => d.toISOString().split('T')[0]);
  if (!calSelectedDay || !weekStrs.includes(calSelectedDay)) {
    calSelectedDay = weekStrs.includes(todayStr) ? todayStr : weekStrs[0];
  }

  // Day tabs
  document.getElementById('week-tabs').innerHTML = weekDays.map((d, i) => {
    const dateStr   = d.toISOString().split('T')[0];
    const isToday   = dateStr === todayStr;
    const hasJob    = jobDays.has(dateStr);
    const isSelected = dateStr === calSelectedDay;
    // day name: days array is [Dom,Seg,...] indexed by getDay() (0=Sun)
    const dayName = days[d.getDay()];
    let cls = 'week-tab';
    if (isSelected) cls += ' active';
    if (isToday && !isSelected) cls += ' today';
    return `<div class="${cls}" onclick="selectCalDay('${dateStr}')">
      <div class="wt-day">${dayName}</div>
      <div class="wt-num">${d.getDate()}</div>
      ${hasJob ? '<div class="wt-dot"></div>' : '<div class="wt-dot hidden"></div>'}
    </div>`;
  }).join('');

  renderCalDayDetail(calSelectedDay);
}

function selectCalDay(dateStr) {
  calSelectedDay = dateStr;
  renderCalendar();
}

function renderCalDayDetail(dateStr) {
  const schedules  = DB.getArr('schedules').filter(s => s.date===dateStr && s.employeeIds.includes(currentUser.id));
  const clients    = DB.getArr('clients');
  const checklists = DB.getArr('checklists');
  const d          = new Date(dateStr+'T12:00:00');
  const label      = `${d.getDate()} ${t('months')[d.getMonth()]}`;
  const el = document.getElementById('cal-day-detail');
  if (schedules.length === 0) {
    el.innerHTML = `<div class="cal-detail-title">${label}</div>
      <div class="empty-state" style="padding:24px 0;"><div class="es-icon">📅</div><p>${t('noJobsDay')}</p></div>`;
    return;
  }
  const cards = schedules.map(sch => {
    const client = clients.find(c => c.id===sch.clientId);
    if (!client) return '';
    const cl = checklists.find(x => x.scheduleId===sch.id && x.employeeId===currentUser.id);
    const total = client.rooms.reduce((a,r) => a+r.tasks.length, 0);
    const done  = cl ? cl.items.filter(i=>i.done).length : 0;
    let statusHtml = '';
    if (cl && cl.completedAt) statusHtml = `<span class="status-badge done">${t('statusDone')}</span>`;
    else if (done > 0)        statusHtml = `<span class="status-badge in-progress">${t('statusInProgress')}</span>`;
    else                      statusHtml = `<span class="status-badge pending">${t('statusPending')}</span>`;
    return `<div class="job-card" onclick="openChecklist('${sch.id}')">
      <div class="job-card-header">
        <div class="job-icon green">🏡</div>
        <div class="job-card-info">
          <div class="client-name">${client.name}</div>
          <div class="client-addr">📍 ${client.address}</div>
          ${statusHtml}
        </div>
      </div>
    </div>`;
  }).join('');
  el.innerHTML = `<div class="cal-detail-title">${label}</div>${cards}`;
}

// ═══════════════════════════════════════════════════════════════
//  CHECKLIST
// ═══════════════════════════════════════════════════════════════
function openChecklist(scheduleId) {
  const schedules = DB.getArr('schedules');
  const clients   = DB.getArr('clients');
  const sch       = schedules.find(s => s.id===scheduleId);
  const client    = clients.find(c => c.id===sch.clientId);
  currentJobId = scheduleId;
  lastScreen = currentUser.role==='admin' ? 'screen-admin-home' : 'screen-emp-home';
  document.getElementById('cl-client-name').textContent = client.name;
  document.getElementById('cl-client-addr').textContent = '📍 '+client.address;
  document.getElementById('cl-prog-text').textContent   = t('progress');
  document.getElementById('btn-finish-job').textContent = t('finishJob');
  document.getElementById('route-info-label-text').textContent = t('routeInfoLabel');

  // Route info
  const routeCard = document.getElementById('cl-route-info');
  const routeText = document.getElementById('cl-route-text');
  if (sch.routeInfo && sch.routeInfo.trim()) {
    routeText.textContent = sch.routeInfo;
    routeCard.style.display = 'block';
  } else {
    routeCard.style.display = 'none';
  }

  let checklists = DB.getArr('checklists');
  const empId = currentUser.role==='admin' ? 'admin' : currentUser.id;
  let cl = checklists.find(x => x.scheduleId===scheduleId && x.employeeId===empId);
  if (!cl) {
    cl = {
      scheduleId,
      employeeId: empId,
      items: client.rooms.flatMap(r => r.tasks.map((_,ti) => ({roomId:r.id, taskIndex:ti, done:false, doneAt:null}))),
      completedAt: null
    };
    checklists.push(cl);
    DB.set('checklists', checklists);
  }
  renderChecklistRooms(client, cl);
  showScreen('screen-checklist');
}

function renderChecklistRooms(client, cl) {
  const total  = cl.items.length;
  const done   = cl.items.filter(i => i.done).length;
  const pct    = total ? Math.round(done/total*100) : 0;
  document.getElementById('cl-prog-label').textContent   = `${done} / ${total}`;
  document.getElementById('cl-prog-fill').style.width    = pct+'%';
  const allDone   = done===total && total>0;
  const finishWrap = document.getElementById('cl-finish-wrap');
  finishWrap.style.display = (allDone && !cl.completedAt) ? 'block' : 'none';

  const el = document.getElementById('cl-rooms');
  el.innerHTML = client.rooms.map(room => {
    const tasks = room.tasks.map((task, ti) => {
      const item    = cl.items.find(i => i.roomId===room.id && i.taskIndex===ti);
      const checked = item && item.done;
      const locked  = cl.completedAt ? 'pointer-events:none;opacity:.7;' : '';
      let tsHtml = '';
      if (checked && item.doneAt) {
        const ts = new Date(item.doneAt);
        const timeStr = ts.toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'});
        tsHtml = `<span class="task-timestamp">⏱ ${t('checkedAt')} ${timeStr}</span>`;
      }
      return `<div class="task-item ${checked?'checked':''}" style="${locked}" onclick="toggleTask('${room.id}',${ti})">
        <div class="task-checkbox"><span class="check-icon">✓</span></div>
        <div class="task-label-wrap">
          <span class="task-label">${task}</span>
          ${tsHtml}
        </div>
      </div>`;
    }).join('');
    return `<div class="room-section" style="padding:0 16px;">
      <div class="room-title">${room.name}</div>
      ${tasks}
    </div>`;
  }).join('');

  if (cl.completedAt) {
    el.innerHTML += `<div style="text-align:center;padding:20px 16px;">
      <div style="font-size:32px">🎉</div>
      <div style="font-size:14px;color:var(--text-soft);margin-top:6px;">${t('cleaningDone')}</div>
    </div>`;
  }
}

function toggleTask(roomId, taskIndex) {
  let checklists = DB.getArr('checklists');
  const empId = currentUser.role==='admin' ? 'admin' : currentUser.id;
  const cl = checklists.find(x => x.scheduleId===currentJobId && x.employeeId===empId);
  if (!cl || cl.completedAt) return;
  const item = cl.items.find(i => i.roomId===roomId && i.taskIndex===taskIndex);
  if (item) {
    item.done  = !item.done;
    item.doneAt = item.done ? new Date().toISOString() : null;
  }
  DB.set('checklists', checklists);
  const sch    = DB.getArr('schedules').find(s => s.id===currentJobId);
  const client = DB.getArr('clients').find(c => c.id===sch.clientId);
  renderChecklistRooms(client, cl);
}

function finishJob() {
  let checklists = DB.getArr('checklists');
  const empId = currentUser.role==='admin' ? 'admin' : currentUser.id;
  const cl = checklists.find(x => x.scheduleId===currentJobId && x.employeeId===empId);
  if (!cl) return;
  cl.completedAt = new Date().toISOString();
  DB.set('checklists', checklists);
  const sch    = DB.getArr('schedules').find(s => s.id===currentJobId);
  const client = DB.getArr('clients').find(c => c.id===sch.clientId);
  renderChecklistRooms(client, cl);
  document.getElementById('cl-finish-wrap').style.display='none';
  setTimeout(() => alert(t('finishAlert')), 300);
}

// ═══════════════════════════════════════════════════════════════
//  ADMIN TABS
// ═══════════════════════════════════════════════════════════════
function showAdminTab(tab) {
  if (tab==='schedule')  { renderAdminSchedule();  showScreen('screen-admin-home'); }
  else if (tab==='clients')   { renderAdminClients();  showScreen('screen-admin-clients'); }
  else if (tab==='employees') { renderAdminEmployees(); showScreen('screen-admin-employees'); }
}

// ─── ADMIN SCHEDULE ──────────────────────────────────────────
function getWeekDates(offset=0) {
  const today  = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay()+6)%7) + offset*7);
  return Array.from({length:7}, (_,i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate()+i);
    return d;
  });
}

function renderAdminSchedule() {
  document.getElementById('adm-greeting').textContent   = t('adminPanel');
  document.getElementById('adm-week-title').textContent = t('weekSchedule');
  const days     = getWeekDates(selectedWeekOffset);
  const dayNames = t('days');
  const today    = new Date().toISOString().split('T')[0];
  if (selectedWeekOffset===0) {
    const idx = days.findIndex(d => d.toISOString().split('T')[0]===today);
    if (idx>=0) selectedDayIndex=idx;
  }
  const tabsEl = document.getElementById('day-tabs-row');
  tabsEl.innerHTML = days.map((d,i) => {
    const isToday = d.toISOString().split('T')[0]===today;
    // Map JS getDay() (0=Sun) to our array index (0=Sun)
    const dayLabel = dayNames[d.getDay()];
    return `<div class="day-tab ${i===selectedDayIndex?'active':''}" onclick="selectDay(${i})">
      <div class="dt-day">${dayLabel}</div>
      <div class="dt-num">${d.getDate()}${isToday?'·':''}</div>
    </div>`;
  }).join('');
  renderDaySchedule(days[selectedDayIndex]);
}

function selectDay(i) { selectedDayIndex=i; renderAdminSchedule(); }

function renderDaySchedule(date) {
  const dateStr    = date.toISOString().split('T')[0];
  const schedules  = DB.getArr('schedules').filter(s => s.date===dateStr);
  const clients    = DB.getArr('clients');
  const users      = DB.getArr('users');
  const checklists = DB.getArr('checklists');
  const el = document.getElementById('admin-schedule-list');
  if (schedules.length===0) {
    el.innerHTML=`<div class="empty-state"><div class="es-icon">📅</div><p>${t('noServiceDay')}<br>${t('tapPlus')}</p></div>`;
    return;
  }
  el.innerHTML = `<div style="padding:12px 16px;">` + schedules.map(sch => {
    const client = clients.find(c => c.id===sch.clientId);
    if (!client) return '';
    const empNames  = sch.employeeIds.map(id => { const u=users.find(x=>x.id===id); return u?u.name.split(' ')[0]:'?'; }).join(', ');
    const totalTasks = client.rooms.reduce((a,r) => a+r.tasks.length, 0);
    let doneTasks=0, totalDone=0;
    sch.employeeIds.forEach(eid => {
      const cl = checklists.find(x => x.scheduleId===sch.id && x.employeeId===eid);
      if(cl) doneTasks += cl.items.filter(i=>i.done).length;
      totalDone += totalTasks;
    });
    const statusInfo = doneTasks===0 ? t('pending') : doneTasks===totalDone ? t('done') : t('inProgress');
    return `<div class="schedule-card" onclick="openChecklistAdmin('${sch.id}')">
      <div class="sc-icon">🏡</div>
      <div class="sc-info">
        <div class="sc-client">${client.name}</div>
        <div class="sc-team">👩 ${empNames}</div>
        <div class="sc-progress">${statusInfo} · ${doneTasks}/${totalDone||totalTasks} ${t('tasks').toLowerCase()}</div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <button class="btn btn-outline btn-sm" style="padding:6px 10px;" onclick="event.stopPropagation();openEditSchedule('${sch.id}')">✏️</button>
        <span class="sc-arrow">›</span>
      </div>
    </div>`;
  }).join('') + '</div>';
}

function openChecklistAdmin(scheduleId) {
  const sch      = DB.getArr('schedules').find(s => s.id===scheduleId);
  const viewAsId = sch.employeeIds[0] || 'admin';
  const savedUser = currentUser;
  currentUser = DB.getArr('users').find(u => u.id===viewAsId) || {id:'admin',role:'admin',name:'Admin'};
  openChecklist(scheduleId);
  currentUser = savedUser;
  openChecklist(scheduleId);
}

function openAddSchedule() {
  document.getElementById('edit-sch-id').value = '';
  document.getElementById('modal-sch-title').textContent = t('newSchedule');
  const days = getWeekDates(selectedWeekOffset);
  document.getElementById('sch-date').value = days[selectedDayIndex].toISOString().split('T')[0];
  document.getElementById('sch-route-info').value = '';
  populateSchModal(null);
  document.getElementById('modal-sch-del-wrap').style.display='none';
  applyTranslations();
  openModal('modal-schedule');
}

function openEditSchedule(id) {
  const sch = DB.getArr('schedules').find(s => s.id===id);
  document.getElementById('edit-sch-id').value  = id;
  document.getElementById('modal-sch-title').textContent = t('editSchedule');
  document.getElementById('sch-date').value     = sch.date;
  document.getElementById('sch-obs').value      = sch.obs||'';
  document.getElementById('sch-route-info').value = sch.routeInfo||'';
  populateSchModal(sch);
  document.getElementById('modal-sch-del-wrap').style.display='block';
  applyTranslations();
  openModal('modal-schedule');
}

function populateSchModal(sch) {
  const clients = DB.getArr('clients');
  const users   = DB.getArr('users').filter(u => u.role==='employee');
  const sel = document.getElementById('sch-client');
  sel.innerHTML = clients.map(c => `<option value="${c.id}" ${sch&&sch.clientId===c.id?'selected':''}>${c.name}</option>`).join('');
  const empWrap = document.getElementById('sch-emp-checkboxes');
  empWrap.innerHTML = users.map(u => `
    <label style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--bg);border-radius:8px;margin-bottom:6px;cursor:pointer;">
      <input type="checkbox" value="${u.id}" ${sch&&sch.employeeIds.includes(u.id)?'checked':''} style="width:18px;height:18px;accent-color:var(--primary);">
      <span style="font-size:14px;font-weight:600;">${u.name}</span>
    </label>`).join('');
}

function saveSchedule() {
  const id        = document.getElementById('edit-sch-id').value;
  const date      = document.getElementById('sch-date').value;
  const clientId  = document.getElementById('sch-client').value;
  const obs       = document.getElementById('sch-obs').value;
  const routeInfo = document.getElementById('sch-route-info').value;
  const empIds    = [...document.querySelectorAll('#sch-emp-checkboxes input:checked')].map(i => i.value);
  if (!date||!clientId||empIds.length===0) { alert(t('fillSchedule')); return; }
  let schedules = DB.getArr('schedules');
  if (id) {
    const idx = schedules.findIndex(s => s.id===id);
    schedules[idx] = {...schedules[idx], date, clientId, employeeIds:empIds, obs, routeInfo};
  } else {
    schedules.push({id:'s'+Date.now(), date, clientId, employeeIds:empIds, obs, routeInfo});
  }
  DB.set('schedules', schedules);
  closeModal('modal-schedule');
  renderAdminSchedule();
}

function deleteSchedule() {
  const id = document.getElementById('edit-sch-id').value;
  if (!confirm(t('deleteScheduleConfirm'))) return;
  DB.set('schedules', DB.getArr('schedules').filter(s => s.id!==id));
  closeModal('modal-schedule');
  renderAdminSchedule();
}

// ─── ADMIN CLIENTS ────────────────────────────────────────────
function renderAdminClients() {
  document.getElementById('adm-cli-greeting').textContent = t('manage');
  document.getElementById('adm-cli-title').textContent    = t('clientsRoutes');
  const clients = DB.getArr('clients');
  const el = document.getElementById('admin-clients-list');
  if (clients.length===0) {
    el.innerHTML=`<div class="empty-state"><div class="es-icon">🏡</div><p>Nenhum cliente cadastrado.</p></div>`;
    return;
  }
  el.innerHTML = clients.map(c => `
    <div class="schedule-card">
      <div class="sc-icon">🏡</div>
      <div class="sc-info" style="flex:1;">
        <div class="sc-client">${c.name}</div>
        <div class="sc-team">📍 ${c.address}</div>
        <div class="sc-progress">${c.rooms.length} cômodos · ${c.rooms.reduce((a,r)=>a+r.tasks.length,0)} ${t('tasks').toLowerCase()}</div>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-outline btn-sm" onclick="openClientBook('${c.id}')">📖 Book</button>
        <button class="btn btn-outline btn-sm" onclick="openEditClient('${c.id}')">✏️</button>
      </div>
    </div>`).join('');
}

function openAddClient() {
  document.getElementById('edit-cli-id').value = '';
  document.getElementById('modal-cli-title').textContent = t('newClient');
  document.getElementById('cli-name').value = '';
  document.getElementById('cli-addr').value = '';
  editingClientRooms = [{id:'nr'+Date.now(), name:'', tasks:['']}];
  renderRoomEditor();
  document.getElementById('modal-cli-del-wrap').style.display='none';
  applyTranslations();
  openModal('modal-client');
}

function openEditClient(id) {
  const client = DB.getArr('clients').find(c => c.id===id);
  document.getElementById('edit-cli-id').value = id;
  document.getElementById('modal-cli-title').textContent = t('editClient');
  document.getElementById('cli-name').value = client.name;
  document.getElementById('cli-addr').value = client.address;
  editingClientRooms = JSON.parse(JSON.stringify(client.rooms));
  renderRoomEditor();
  document.getElementById('modal-cli-del-wrap').style.display='block';
  applyTranslations();
  openModal('modal-client');
}

function renderRoomEditor() {
  const el = document.getElementById('cli-rooms-editor');
  el.innerHTML = editingClientRooms.map((room,ri) => `
    <div class="room-editor">
      <div class="room-editor-header">
        <input type="text" placeholder="Nome do cômodo (ex: 🛋️ Sala)" value="${room.name}" oninput="editingClientRooms[${ri}].name=this.value">
        <button class="icon-btn" onclick="removeRoom(${ri})" title="Remover cômodo">🗑</button>
      </div>
      ${room.tasks.map((task,ti) => `
        <div class="task-editor-row">
          <span style="color:var(--text-xsoft);font-size:12px;">▸</span>
          <input type="text" placeholder="Tarefa" value="${task}" oninput="editingClientRooms[${ri}].tasks[${ti}]=this.value">
          <button class="icon-btn" onclick="removeTask(${ri},${ti})">✕</button>
        </div>`).join('')}
      <button class="btn btn-outline btn-sm" style="margin-top:6px;" onclick="addTask(${ri})">+ Tarefa</button>
    </div>`).join('');
}

function addRoom()            { editingClientRooms.push({id:'nr'+Date.now(),name:'',tasks:['']}); renderRoomEditor(); }
function removeRoom(ri)       { editingClientRooms.splice(ri,1); renderRoomEditor(); }
function addTask(ri)          { editingClientRooms[ri].tasks.push(''); renderRoomEditor(); }
function removeTask(ri,ti)    { editingClientRooms[ri].tasks.splice(ti,1); renderRoomEditor(); }

function saveClient() {
  const id      = document.getElementById('edit-cli-id').value;
  const name    = document.getElementById('cli-name').value.trim();
  const address = document.getElementById('cli-addr').value.trim();
  if (!name||!address) { alert(t('fillNameAddr')); return; }
  const rooms = editingClientRooms.map(r=>({...r,tasks:r.tasks.filter(t=>t.trim())})).filter(r=>r.name.trim());
  let clients = DB.getArr('clients');
  if (id) {
    const idx = clients.findIndex(c => c.id===id);
    clients[idx] = {...clients[idx], name, address, rooms};
  } else {
    clients.push({id:'c'+Date.now(), name, address, rooms});
  }
  DB.set('clients', clients);
  closeModal('modal-client');
  renderAdminClients();
}

function deleteClient() {
  const id = document.getElementById('edit-cli-id').value;
  if (!confirm(t('deleteClientConfirm'))) return;
  DB.set('clients', DB.getArr('clients').filter(c => c.id!==id));
  closeModal('modal-client');
  renderAdminClients();
}

// ─── ADMIN EMPLOYEES ──────────────────────────────────────────
function renderAdminEmployees() {
  document.getElementById('adm-emp-greeting').textContent = t('manage');
  document.getElementById('adm-emp-title').textContent    = t('employees');
  const users = DB.getArr('users').filter(u => u.role==='employee');
  const el = document.getElementById('admin-emp-list');
  if (users.length===0) {
    el.innerHTML=`<div class="empty-state"><div class="es-icon">👩</div><p>${t('noCleaning')}</p></div>`;
    return;
  }
  el.innerHTML = users.map(u => `
    <div class="schedule-card">
      <div class="sc-icon" style="background:#FEF3C7;">👩</div>
      <div class="sc-info" style="flex:1;">
        <div class="sc-client">${u.name}</div>
        <div class="sc-team">🔑 @${u.username}</div>
      </div>
      <button class="btn btn-outline btn-sm" onclick="openEditEmployee('${u.id}')">✏️ Editar</button>
    </div>`).join('');
}

function openAddEmployee() {
  document.getElementById('edit-emp-id').value='';
  document.getElementById('modal-emp-title').textContent = t('newEmployee');
  document.getElementById('emp-name').value='';
  document.getElementById('emp-username').value='';
  document.getElementById('emp-pass').value='';
  document.getElementById('modal-emp-del-wrap').style.display='none';
  applyTranslations();
  openModal('modal-employee');
}

function openEditEmployee(id) {
  const u = DB.getArr('users').find(x => x.id===id);
  document.getElementById('edit-emp-id').value='';
  document.getElementById('edit-emp-id').value=id;
  document.getElementById('modal-emp-title').textContent = t('editEmployee');
  document.getElementById('emp-name').value=u.name;
  document.getElementById('emp-username').value=u.username;
  document.getElementById('emp-pass').value=u.password;
  document.getElementById('modal-emp-del-wrap').style.display='block';
  applyTranslations();
  openModal('modal-employee');
}

function saveEmployee() {
  const id       = document.getElementById('edit-emp-id').value;
  const name     = document.getElementById('emp-name').value.trim();
  const username = document.getElementById('emp-username').value.trim();
  const password = document.getElementById('emp-pass').value;
  if (!name||!username||!password) { alert(t('fillFields')); return; }
  if (password.length<4)           { alert(t('passMin'));    return; }
  let users = DB.getArr('users');
  const dup = users.find(u => u.username===username && u.id!==id);
  if (dup) { alert(t('userExists')); return; }
  if (id) {
    const idx = users.findIndex(u => u.id===id);
    users[idx] = {...users[idx], name, username, password};
  } else {
    users.push({id:'u'+Date.now(), name, username, password, role:'employee'});
  }
  DB.set('users', users);
  closeModal('modal-employee');
  renderAdminEmployees();
}

function deleteEmployee() {
  const id = document.getElementById('edit-emp-id').value;
  if (!confirm(t('deleteEmployeeConfirm'))) return;
  DB.set('users', DB.getArr('users').filter(u => u.id!==id));
  closeModal('modal-employee');
  renderAdminEmployees();
}

// ═══════════════════════════════════════════════════════════════
//  BOOK (per client)
// ═══════════════════════════════════════════════════════════════
function openClientBook(clientId) {
  currentBookClientId = clientId;
  const client = DB.getArr('clients').find(c => c.id===clientId);
  document.getElementById('book-cli-role').textContent      = t('bookClient');
  document.getElementById('book-cli-name-title').textContent = client ? client.name : '';
  renderBookContent();
  showScreen('screen-admin-book');
}

function renderBookContent() {
  const client = DB.getArr('clients').find(c => c.id===currentBookClientId);
  const books  = DB.getArr('books');
  const book   = books.find(b => b.clientId===currentBookClientId);
  const notes  = book ? book.notes : [];
  const el     = document.getElementById('book-content');

  const headerHtml = `
    <div class="book-emp-header">
      <div class="book-emp-avatar">🏡</div>
      <div class="book-emp-info">
        <div class="book-emp-name">${client ? client.name : ''}</div>
        <div class="book-emp-user">📍 ${client ? client.address : ''}</div>
      </div>
    </div>`;

  if (notes.length === 0) {
    el.innerHTML = headerHtml +
      `<div class="book-section-label">${t('bookNotes')}</div>
       <div class="empty-state" style="padding:32px 0;">
         <div class="es-icon">📝</div>
         <p>${t('noNotes')}</p>
       </div>`;
    return;
  }

  const sorted = [...notes].sort((a,b) => new Date(b.createdAt)-new Date(a.createdAt));
  const notesHtml = sorted.map(note => {
    const date = new Date(note.createdAt).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'});
    return `<div class="book-note-card" onclick="openEditNote('${note.id}')">
      <div class="book-note-header">
        <div>
          <div class="book-note-title">${note.title}</div>
          <div class="book-note-date">📅 ${date}</div>
        </div>
        <span style="color:var(--text-xsoft);font-size:18px;">›</span>
      </div>
      <div class="book-note-content">${note.content}</div>
    </div>`;
  }).join('');

  el.innerHTML = headerHtml +
    `<div class="book-section-label">${t('bookNotes')}</div>` +
    notesHtml;
}

function openAddNote() {
  document.getElementById('edit-note-id').value = '';
  document.getElementById('modal-note-title').textContent = t('addNote');
  document.getElementById('note-title').value   = '';
  document.getElementById('note-content').value = '';
  document.getElementById('modal-note-del-wrap').style.display='none';
  applyTranslations();
  openModal('modal-note');
}

function openEditNote(noteId) {
  const books = DB.getArr('books');
  const book  = books.find(b => b.clientId===currentBookClientId);
  const note  = book ? book.notes.find(n => n.id===noteId) : null;
  if (!note) return;
  document.getElementById('edit-note-id').value  = noteId;
  document.getElementById('modal-note-title').textContent = t('editNote');
  document.getElementById('note-title').value    = note.title;
  document.getElementById('note-content').value  = note.content;
  document.getElementById('modal-note-del-wrap').style.display='block';
  applyTranslations();
  openModal('modal-note');
}

function saveNote() {
  const noteId  = document.getElementById('edit-note-id').value;
  const title   = document.getElementById('note-title').value.trim();
  const content = document.getElementById('note-content').value.trim();
  if (!title||!content) { alert(t('fillFields')); return; }
  let books = DB.getArr('books');
  let book  = books.find(b => b.clientId===currentBookClientId);
  if (!book) { book = {clientId:currentBookClientId, notes:[]}; books.push(book); }
  if (noteId) {
    const idx = book.notes.findIndex(n => n.id===noteId);
    if (idx>=0) book.notes[idx] = {...book.notes[idx], title, content};
  } else {
    book.notes.push({id:'n'+Date.now(), title, content, createdAt:new Date().toISOString()});
  }
  DB.set('books', books);
  closeModal('modal-note');
  renderBookContent();
}

function deleteNote() {
  const noteId = document.getElementById('edit-note-id').value;
  if (!noteId) return;
  let books = DB.getArr('books');
  const book = books.find(b => b.clientId===currentBookClientId);
  if (!book) return;
  book.notes = book.notes.filter(n => n.id!==noteId);
  DB.set('books', books);
  closeModal('modal-note');
  renderBookContent();
}

// ═══════════════════════════════════════════════════════════════
//  MODAL UTILS
// ═══════════════════════════════════════════════════════════════
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.querySelectorAll('.modal-overlay').forEach(el => {
  el.addEventListener('click', e => { if(e.target===el) el.classList.remove('open'); });
});

// Init language on page load
setLang(currentLang);
