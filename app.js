// ============================================================================
// CONFIG — Paste your deployed Google Apps Script Web App URL here
// ============================================================================
const API_URL = 'https://script.google.com/macros/s/AKfycbzjBU7a1D8UKSgdOrhpBn9C8T00r-06fliWOr91P8218GSex_BQloWa3Pqvn7kYwIrT/exec';

const I18N = {
  EN: {
    tagline: 'Daily Discipline, Ethics & Focus',
    sign_in: 'Sign In',
    create_account: 'Create Account',
    mobile_number: 'Mobile Number',
    password: 'Password',
    full_name: 'Full Name',
    city: 'City',
    sim_provider: 'SIM Provider (Call Shield)',
    install: 'Install',
    install_app_btn: '📲 Install App on Phone',
    call_shield_title: 'Focus Call Shield',
    call_shield_desc: 'Forward calls to desk during OT, class, or deep work. Get filtered summary in the evening.',
    activate_shield: '🔇 Activate Shield',
    stop_shield: '🔊 Stop Forwarding',
    today_tasks: "Today's Discipline & Priority",
    add_btn: '+ Add',
    upcoming_targets: 'Tomorrow & Future Reminders',
    evening_review: 'Evening Ethics & 6 Inner Restraints',
    save_evening: 'Save Evening Review',
    add_expense: 'Log Daily Expense',
    category: 'Category',
    amount_inr: 'Amount (₹)',
    description: 'Description',
    payment_mode: 'Mode',
    save_expense: 'Save Entry',
    recent_expenses: 'Recent Entries',
    templates_title: '8-Pillar Master Templates (+ / −)',
    templates_desc: 'Select habits from Mahapurush & universal styles to build your personal daily routine.',
    score_8pillars: '8-Pillar Life Score',
    share_whatsapp: 'Share Weekly Report on WhatsApp',
    leaderboard_title: 'Weekly Rank & Level',
    nav_today: 'Today',
    nav_finance: 'Finance',
    nav_templates: 'Templates',
    nav_score: 'Score'
  },
  HI: {
    tagline: 'दैनिक अनुशासन, नैतिकता और एकाग्रता',
    sign_in: 'लॉगिन करें',
    create_account: 'नया खाता बनाएँ',
    mobile_number: 'मोबाइल नंबर',
    password: 'पासवर्ड',
    full_name: 'पूरा नाम',
    city: 'शहर',
    sim_provider: 'सिम प्रदाता (कॉल शील्ड)',
    install: 'इंस्टॉल',
    install_app_btn: '📲 फ़ोन में ऐप इंस्टॉल करें',
    call_shield_title: 'फोकस कॉल शील्ड',
    call_shield_desc: 'क्लास, ओटी या ज़रूरी काम के समय कॉल डेस्क पर फॉरवर्ड करें और शाम को फ़िल्टर रिपोर्ट पाएँ।',
    activate_shield: '🔇 शील्ड चालू करें',
    stop_shield: '🔊 फॉरवर्डिंग बंद करें',
    today_tasks: 'आज का अनुशासन और प्राथमिकता',
    add_btn: '+ जोड़ें',
    upcoming_targets: 'कल और भविष्य के रिमाइंडर',
    evening_review: 'शाम की नैतिक समीक्षा और 6 आंतरिक संयम',
    save_evening: 'शाम की समीक्षा सेव करें',
    add_expense: 'दैनिक खर्च दर्ज करें',
    category: 'श्रेणी',
    amount_inr: 'राशि (₹)',
    description: 'विवरण',
    payment_mode: 'माध्यम',
    save_expense: 'एंट्री सेव करें',
    recent_expenses: 'हाल के खर्च',
    templates_title: '8-स्तंभ मास्टर टेम्पलेट (+ / −)',
    templates_desc: 'महापुरुषों और सार्वभौमिक शैली से अपनी व्यक्तिगत दिनचर्या चुनें।',
    score_8pillars: '8-स्तंभ जीवन स्कोर',
    share_whatsapp: 'व्हाट्सऐप पर साप्ताहिक रिपोर्ट शेयर करें',
    leaderboard_title: 'साप्ताहिक रैंक और स्तर',
    nav_today: 'आज',
    nav_finance: 'वित्त',
    nav_templates: 'टेम्पलेट',
    nav_score: 'स्कोर'
  }
};

const DEFAULT_PROVIDER_CODES = {
  Jio:    { all: '*401*<DESK>',  no_answer: '*403*<DESK>',  busy: '*405*<DESK>',  stop: '*413' },
  Airtel: { all: '*21*<DESK>#', no_answer: '*61*<DESK>#', busy: '*67*<DESK>#', stop: '##002#' },
  Vi:     { all: '*21*<DESK>#', no_answer: '*61*<DESK>#', busy: '*67*<DESK>#', stop: '##002#' },
  BSNL:   { all: '*21*<DESK>#', no_answer: '*61*<DESK>#', busy: '*67*<DESK>#', stop: '##002#' }
};

let state = {
  lang: localStorage.getItem('aaina_lang') || 'EN',
  user: JSON.parse(localStorage.getItem('aaina_user') || 'null'),
  data: JSON.parse(localStorage.getItem('aaina_cache') || 'null'),
  deferredInstallPrompt: null
};

// ============================================================================
// PWA SERVICE WORKER & DEDICATED INSTALL BUTTON LOGIC
// ============================================================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  updateInstallButtonsVisibility();
});

window.addEventListener('appinstalled', () => {
  state.deferredInstallPrompt = null;
  updateInstallButtonsVisibility();
  showToast(state.lang === 'HI' ? 'ऐप सफलतापूर्वक इंस्टॉल हो गया!' : 'App installed successfully!');
});

function isStandaloneMode() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function updateInstallButtonsVisibility() {
  const installed = isStandaloneMode();
  const hBtn = document.getElementById('headerInstallBtn');
  const aWrap = document.getElementById('authInstallWrap');
  if (hBtn) hBtn.classList.toggle('hidden', installed);
  if (aWrap) aWrap.classList.toggle('hidden', installed);
}

async function triggerInstallApp() {
  if (state.deferredInstallPrompt) {
    state.deferredInstallPrompt.prompt();
    const choice = await state.deferredInstallPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      state.deferredInstallPrompt = null;
      updateInstallButtonsVisibility();
    }
    return;
  }

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const title = state.lang === 'HI' ? 'फ़ोन में ऐप इंस्टॉल करें' : 'Install App on Your Phone';
  const body = isIOS
    ? (state.lang === 'HI'
        ? '<p style="font-size:14px; margin-bottom:10px;">iPhone / iPad में इंस्टॉल करने के लिए:</p><ol style="padding-left:18px; font-size:14px; line-height:1.7;"><li>नीचे Safari के <b>Share (⬆️)</b> बटन पर टैप करें।</li><li>नीचे स्क्रॉल करके <b>"Add to Home Screen"</b> चुनें।</li><li>ऊपर <b>Add</b> दबाएँ — ऐप होम स्क्रीन पर आ जाएगा।</li></ol>'
        : '<p style="font-size:14px; margin-bottom:10px;">To install on iPhone / iPad:</p><ol style="padding-left:18px; font-size:14px; line-height:1.7;"><li>Tap the Safari <b>Share (⬆️)</b> icon at the bottom.</li><li>Scroll down and tap <b>"Add to Home Screen"</b>.</li><li>Tap <b>Add</b> — the app icon will appear on your home screen.</li></ol>')
    : (state.lang === 'HI'
        ? '<p style="font-size:14px; margin-bottom:10px;">Android Chrome में इंस्टॉल करने के लिए:</p><ol style="padding-left:18px; font-size:14px; line-height:1.7;"><li>ऊपर दाईं ओर ब्राउज़र मेनू <b>(⋮)</b> पर टैप करें।</li><li><b>"Install app"</b> या <b>"Add to Home screen"</b> चुनें।</li></ol>'
        : '<p style="font-size:14px; margin-bottom:10px;">To install on Android Chrome / Edge:</p><ol style="padding-left:18px; font-size:14px; line-height:1.7;"><li>Tap the browser menu <b>(⋮)</b> at the top right.</li><li>Select <b>"Install app"</b> or <b>"Add to Home screen"</b>.</li></ol>');

  openModal(`
    <h3 style="margin-bottom:10px; color:#1E3A8A;">📲 ${title}</h3>
    ${body}
    <button class="btn btn-primary" style="margin-top:16px;" onclick="hideModal()">OK</button>
  `);
}

// ============================================================================
// INIT & MASTER PORTAL SSO SNIPPET
// ============================================================================
document.addEventListener('DOMContentLoaded', async () => {
  applyLanguage();
  updateInstallButtonsVisibility();

  const ssoTriggered = await tryMasterPortalSSO();
  if (ssoTriggered) return;

  if (state.user) {
    showAppShell();
    if (state.data) renderAll();
    refreshFromServer();
  } else {
    document.getElementById('authScreen').classList.remove('hidden');
  }
});

async function tryMasterPortalSSO() {
  const params = new URLSearchParams(window.location.search);
  const urlMobile = params.get('sso_mobile') || params.get('mobile');
  const urlUid = params.get('sso_uid') || params.get('uid');
  const sharedRaw = localStorage.getItem('umbrella_master_session');
  let shared = null;
  try { shared = sharedRaw ? JSON.parse(sharedRaw) : null; } catch (e) {}

  const mobile = urlMobile || (shared && (shared.mobile || shared.Mobile_Number));
  const uid = urlUid || (shared && (shared.user_id || shared.User_ID));
  if (!mobile && !uid) return false;
  if (state.user && (state.user.mobile === mobile || state.user.user_id === uid)) return false;

  const res = await apiCall({ action: 'sso_login', user_id: uid || '', mobile: mobile || '' });
  if (res && res.ok && res.user) {
    state.user = res.user;
    localStorage.setItem('aaina_user', JSON.stringify(res.user));
    if (urlMobile || urlUid) window.history.replaceState({}, document.title, window.location.pathname);
    showAppShell();
    refreshFromServer();
    return true;
  }
  return false;
}

// ============================================================================
// AUTH HANDLERS
// ============================================================================
function switchAuthTab(mode) {
  document.getElementById('tabLoginBtn').classList.toggle('active', mode === 'login');
  document.getElementById('tabSignupBtn').classList.toggle('active', mode === 'signup');
  document.getElementById('loginForm').classList.toggle('hidden', mode !== 'login');
  document.getElementById('signupForm').classList.toggle('hidden', mode !== 'signup');
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const mobile = document.getElementById('loginMobile').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  showToast(state.lang === 'HI' ? 'लॉगिन हो रहा है...' : 'Signing in...');

  const res = await apiCall({ action: 'login', mobile, password });
  if (res.ok && res.user) {
    state.user = res.user;
    localStorage.setItem('aaina_user', JSON.stringify(res.user));
    showAppShell();
    refreshFromServer();
  } else {
    showToast(res.error || 'Login failed');
  }
}

async function handleSignupSubmit(e) {
  e.preventDefault();
  showToast(state.lang === 'HI' ? 'खाता बन रहा है...' : 'Creating account...');
  const res = await apiCall({
    action: 'signup',
    full_name: document.getElementById('regName').value.trim(),
    mobile: document.getElementById('regMobile').value.trim(),
    city: document.getElementById('regCity').value.trim(),
    sim_provider: document.getElementById('regSim').value,
    password: document.getElementById('regPassword').value.trim(),
    preferred_lang: state.lang
  });
  if (res.ok && res.user) {
    state.user = res.user;
    localStorage.setItem('aaina_user', JSON.stringify(res.user));
    showAppShell();
    refreshFromServer();
  } else {
    showToast(res.error || 'Signup failed');
  }
}

function showAppShell() {
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('appShell').classList.remove('hidden');
  document.getElementById('headerUserSub').textContent = `${state.user.full_name} • ${state.user.role}`;
  document.getElementById('simBadge').textContent = state.user.sim_provider || 'Jio';
  document.getElementById('adminDrawerBtn').classList.toggle('hidden', !state.user.is_admin);
  updateInstallButtonsVisibility();
}

function logout() {
  localStorage.removeItem('aaina_user');
  localStorage.removeItem('aaina_cache');
  state.user = null;
  state.data = null;
  hideModal();
  document.getElementById('appShell').classList.add('hidden');
  document.getElementById('authScreen').classList.remove('hidden');
}

// ============================================================================
// DATA SYNC & RENDERING
// ============================================================================
async function refreshFromServer() {
  if (!state.user) return;
  const res = await apiCall({ action: 'bootstrap', user_id: state.user.user_id });
  if (res && res.ok) {
    state.data = res;
    localStorage.setItem('aaina_cache', JSON.stringify(res));
    renderAll();
  }
}

function renderAll() {
  if (!state.data) return;
  const cfg = state.data.config || {};
  const appName = state.lang === 'HI'
    ? (cfg.App_Name_HI && !cfg.App_Name_HI.includes('[') ? cfg.App_Name_HI : 'आइना')
    : (cfg.App_Name_EN && !cfg.App_Name_EN.includes('[') ? cfg.App_Name_EN : 'Aaina');
  document.getElementById('headerBrandTitle').textContent = appName;

  renderNotifications();
  renderTasks();
  renderCallDigestMini();
  renderEveningMetrics();
  renderExpenses();
  renderTemplates();
  renderScoreAndLeaderboard();
}

function renderNotifications() {
  const wrap = document.getElementById('notifArea');
  const unread = (state.data.notifications || []).filter(n => n.Status === 'Unread');
  if (!unread.length) { wrap.innerHTML = ''; return; }
  wrap.innerHTML = unread.map(n => `
    <div class="notif-banner">
      <h4>${state.lang === 'HI' ? (n.Title_HI || n.Title_EN) : n.Title_EN} <span class="pill gold">${n.Sent_By_Name}</span></h4>
      <p>${state.lang === 'HI' ? (n.Message_HI || n.Message_EN) : n.Message_EN}</p>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        ${n.Action_URL ? `<a href="${n.Action_URL}" target="_blank" class="btn btn-primary btn-sm" style="text-decoration:none;">📞 Join Call</a>` : ''}
        <button class="btn btn-outline btn-sm" onclick="markNotifRead('${n.Notif_ID}')">Mark Read</button>
      </div>
    </div>
  `).join('');
}

function renderTasks() {
  const today = state.data.today;
  const tasks = state.data.tasks || [];
  const todayList = tasks.filter(t => String(t.Scheduled_Date).slice(0, 10) <= today && t.Task_Type !== 'Future_Reminder');
  const upcoming = tasks.filter(t => String(t.Scheduled_Date).slice(0, 10) > today || t.Task_Type === 'Future_Reminder');

  document.getElementById('upcomingCount').textContent = upcoming.length;

  const tEl = document.getElementById('todayTasksList');
  tEl.innerHTML = todayList.length ? todayList.map(t => {
    const done = t.Status === 'Done';
    const title = state.lang === 'HI' ? (t.Task_Title_HI || t.Task_Title_EN) : t.Task_Title_EN;
    return `
      <div class="task-item">
        <button class="check-btn ${done ? 'done' : ''}" onclick="toggleTask('${t.Log_ID}', '${done ? 'Pending' : 'Done'}')">${done ? '✓' : ''}</button>
        <div class="task-info">
          <div class="task-name ${done ? 'done' : ''}">${title}</div>
          <div class="task-meta">${t.Start_Time || ''} • ${t.Pillar || ''} • ${t.Planned_Pts || 10} pts</div>
        </div>
        <button class="mini-btn" title="Add to Google Calendar" onclick="syncCalendar('${t.Log_ID}', '${escapeQuotes(title)}', '${String(t.Scheduled_Date).slice(0,10)}', '${escapeQuotes(t.Start_Time || '09:00')}')">📅</button>
        <button class="mini-btn" title="Shift to Tomorrow" onclick="shiftTask('${t.Log_ID}')">⏭</button>
      </div>
    `;
  }).join('') : `<p style="font-size:13px; color:#64748B;">No tasks for today yet. Tap + Add or pick from Templates.</p>`;

  const uEl = document.getElementById('upcomingTasksList');
  uEl.innerHTML = upcoming.length ? upcoming.map(t => {
    const title = state.lang === 'HI' ? (t.Task_Title_HI || t.Task_Title_EN) : t.Task_Title_EN;
    return `
      <div class="task-item">
        <div class="task-info">
          <div class="task-name">${title}</div>
          <div class="task-meta">📅 ${String(t.Scheduled_Date).slice(0, 10)} • ${t.Start_Time || ''} • ${t.Task_Type}</div>
        </div>
        <button class="mini-btn" title="Add to Google Calendar" onclick="syncCalendar('${t.Log_ID}', '${escapeQuotes(title)}', '${String(t.Scheduled_Date).slice(0,10)}', '${escapeQuotes(t.Start_Time || '10:00')}')">📅</button>
      </div>
    `;
  }).join('') : `<p style="font-size:13px; color:#64748B;">No upcoming reminders.</p>`;
}

function renderEveningMetrics() {
  const list = (state.data.naitik || []).filter(m => m.Status_Toggle !== 'Removed');
  const el = document.getElementById('naitikList');
  el.innerHTML = list.map(m => {
    const label = state.lang === 'HI' ? (m.Metric_Name_HI || m.Metric_Name_EN) : m.Metric_Name_EN;
    const tag = m.Section === 'Inner Restraint' ? '🔥' : '🌿';
    return `
      <div class="metric-row">
        <div style="flex:1;">
          <div style="font-size:13px; font-weight:600;">${tag} ${label}</div>
          <div style="font-size:11px; color:#64748B;">${m.Rule_Type} ${m.Target_Value} (${m.Unit})</div>
        </div>
        <input type="number" class="metric-input" data-mid="${m.Metric_ID}" value="${m.Today_Actual || 0}" />
      </div>
    `;
  }).join('');
}

function renderExpenses() {
  const list = state.data.expenses || [];
  let total = 0;
  list.forEach(x => { total += Number(x.Amount || x.Amount_INR || 0); });
  document.getElementById('totalSpentBadge').textContent = `₹${total.toLocaleString('en-IN')}`;
  document.getElementById('expensesList').innerHTML = list.slice().reverse().map(x => `
    <div class="task-item">
      <div class="task-info">
        <div class="task-name">${x.Description || x.Item || 'Entry'}</div>
        <div class="task-meta">${String(x.Date || '').slice(0,10)} • ${x.Category || 'Need'} • ${x.Payment_Mode || 'UPI'}</div>
      </div>
      <strong>₹${x.Amount || x.Amount_INR || 0}</strong>
    </div>
  `).join('') || `<p style="font-size:13px; color:#64748B;">No expenses logged yet.</p>`;
}

function renderTemplates() {
  const activeIds = new Set((state.data.routine || []).filter(r => r.Is_Active === 'Yes').map(r => r.Template_ID));
  document.getElementById('templatesList').innerHTML = (state.data.templates || []).map(t => {
    const on = activeIds.has(t.Template_ID);
    const title = state.lang === 'HI' ? (t.Task_Title_HI || t.Task_Title_EN) : t.Task_Title_EN;
    return `
      <div class="task-item">
        <div class="task-info">
          <div class="task-name">${title}</div>
          <div class="task-meta">${t.Pillar} • ${t.Persona_Style} • ${t.Default_Time}</div>
        </div>
        <button class="btn btn-sm ${on ? 'btn-danger' : 'btn-primary'}" onclick="toggleTemplate('${t.Template_ID}', ${!on})">${on ? '−' : '+'}</button>
      </div>
    `;
  }).join('');
}

function renderScoreAndLeaderboard() {
  const pillars = [
    'Health & Fitness', 'Wealth & Finance', 'Emotional & Mental Peace', 'Morality & Character',
    'Spiritual & Faith', 'Family & Relationships', 'Social & Seva', 'Career & Learning'
  ];
  const tasks = state.data.tasks || [];
  let totPlan = 0, totEarn = 0;

  document.getElementById('pillarBars').innerHTML = pillars.map(p => {
    const pTasks = tasks.filter(t => t.Pillar === p);
    const plan = pTasks.reduce((s, t) => s + (Number(t.Planned_Pts) || 0), 0);
    const earn = pTasks.reduce((s, t) => s + (t.Status === 'Done' ? (Number(t.Planned_Pts) || 0) : 0), 0);
    totPlan += plan; totEarn += earn;
    const pct = plan ? Math.round((earn / plan) * 100) : 0;
    return `
      <div class="bar-row">
        <div class="bar-label"><span>${p}</span><span>${pct}%</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join('');

  const overall = totPlan ? Math.round((totEarn / totPlan) * 100) : 0;
  document.getElementById('overallScorePill').textContent = `${overall}%`;

  const lb = state.data.leaderboard || [];
  const me = lb.find(x => x.user_id === state.user.user_id);
  document.getElementById('myRankPill').textContent = me ? `Rank #${me.rank}` : 'Unranked';
  document.getElementById('leaderboardList').innerHTML = lb.map(x => `
    <div class="lb-row ${x.rank === 1 ? 'top1' : ''}">
      <div style="display:flex; align-items:center; gap:8px;">
        <span class="lb-rank">#${x.rank}</span>
        <div>
          <div style="font-size:13px; font-weight:700;">${x.nickname} <span style="font-weight:400; color:#64748B;">(${x.city})</span></div>
          <div style="font-size:11px; color:#64748B;">${x.level} • 🔥 ${x.streak}d • ${x.badge}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:13px; font-weight:800; color:#1E3A8A;">${x.total_xp} XP</div>
        <div style="font-size:11px; color:#15803D;">${x.weekly_score}%</div>
      </div>
    </div>
  `).join('') || `<p style="font-size:13px; color:#64748B;">Leaderboard syncing...</p>`;
}

function renderCallDigestMini() {
  const logs = state.data.call_logs || [];
  const urgent = logs.filter(c => c.Priority === 'Urgent').length;
  const normal = logs.filter(c => c.Priority === 'Normal').length;
  const spam = logs.filter(c => c.Priority === 'Spam').length;
  document.getElementById('callDigestMini').innerHTML = logs.length
    ? `📞 Desk Digest: <b style="color:#B91C1C">${urgent} Urgent</b> • <b>${normal} Normal</b> • <span style="color:#64748B">${spam} Spam Blocked</span>`
    : '';
}

// ============================================================================
// OPTIMISTIC ACTIONS & EXACT IST GOOGLE CALENDAR SYNC
// ============================================================================
async function toggleTask(logId, newStatus) {
  const t = (state.data.tasks || []).find(x => x.Log_ID === logId);
  if (t) t.Status = newStatus;
  renderTasks();
  renderScoreAndLeaderboard();
  await apiCall({ action: 'toggle_task', log_id: logId, status: newStatus });
}

async function shiftTask(logId) {
  showToast(state.lang === 'HI' ? 'कल पर शिफ्ट किया गया' : 'Shifted to tomorrow');
  await apiCall({ action: 'shift_task', log_id: logId });
  refreshFromServer();
}

async function syncCalendar(logId, title, date, startTime) {
  const cleanDate = String(date || (state.data && state.data.today) || '').slice(0, 10).replace(/-/g, '');
  let hh = 9, mm = 0;
  const m = String(startTime || '').trim().match(/(\d{1,2}):(\d{2})(?:\s*(AM|PM))?/i);
  if (m) {
    hh = parseInt(m[1], 10);
    mm = parseInt(m[2], 10);
    if (m[3]) {
      const mer = m[3].toUpperCase();
      if (mer === 'PM' && hh < 12) hh += 12;
      if (mer === 'AM' && hh === 12) hh = 0;
    }
  }
  const sh = String(hh).padStart(2, '0');
  const sm = String(mm).padStart(2, '0');
  const eh = hh >= 23 ? '23' : String(hh + 1).padStart(2, '0');
  const em = hh >= 23 ? '59' : sm;

  const datesParam = `${cleanDate}T${sh}${sm}00/${cleanDate}T${eh}${em}00`;
  const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${datesParam}&details=${encodeURIComponent('Reminder from Peace & Clarity — Powered by Umbrella')}&ctz=Asia/Kolkata`;

  window.open(calUrl, '_blank');
  showToast(state.lang === 'HI' ? '📅 Google Calendar खुल रहा है — Save दबाएँ' : '📅 Opening Google Calendar — tap Save');
}

async function saveEveningReview() {
  const inputs = Array.from(document.querySelectorAll('#naitikList input[data-mid]'));
  const metrics = inputs.map(i => ({ metric_id: i.dataset.mid, actual: Number(i.value || 0) }));
  showToast(state.lang === 'HI' ? 'समीक्षा सेव हो रही है...' : 'Saving evening review...');
  const res = await apiCall({ action: 'save_evening_metrics', metrics });
  if (res.ok) { showToast('✓ Saved'); refreshFromServer(); }
}

async function handleAddExpense(e) {
  e.preventDefault();
  const payload = {
    action: 'add_expense',
    user_id: state.user.user_id,
    category: document.getElementById('expCategory').value,
    amount: Number(document.getElementById('expAmount').value),
    description: document.getElementById('expDesc').value.trim(),
    payment_mode: document.getElementById('expMode').value
  };
  e.target.reset();
  showToast('✓ Expense saved');
  await apiCall(payload);
  refreshFromServer();
}

async function toggleTemplate(tid, isActive) {
  showToast(isActive ? 'Added to your routine' : 'Removed from routine');
  await apiCall({ action: 'toggle_template', user_id: state.user.user_id, template_id: tid, is_active: isActive });
  refreshFromServer();
}

async function markNotifRead(nid) {
  state.data.notifications = (state.data.notifications || []).map(n => n.Notif_ID === nid ? { ...n, Status: 'Read' } : n);
  renderNotifications();
  await apiCall({ action: 'mark_notif_read', notif_id: nid });
}

// ============================================================================
// CALL SHIELD (PROVIDER-WISE USSD DIALER)
// ============================================================================
function getProviderCodes() {
  const sim = state.user.sim_provider || 'Jio';
  const cfgCodes = (state.data && state.data.config && state.data.config.provider_codes && state.data.config.provider_codes[sim])
    || DEFAULT_PROVIDER_CODES[sim] || DEFAULT_PROVIDER_CODES.Jio;
  const desk = (state.data && state.data.config && state.data.config.Desk_Call_Shield_Number) || '6393662023';
  return { sim, desk, codes: cfgCodes };
}

function openCallShieldModal() {
  const { sim, desk } = getProviderCodes();
  openModal(`
    <h3 style="margin-bottom:8px; color:#1E3A8A;">🔇 Focus Call Shield (${sim})</h3>
    <p style="font-size:12px; color:#64748B; margin-bottom:12px;">Desk Number: <b>${desk}</b></p>
    <div class="field">
      <label>Forwarding Mode</label>
      <select id="csMode" class="input">
        <option value="All_Calls">Strict Focus (All Calls — OT / Class)</option>
        <option value="Busy_NoAnswer">Smart Busy (No Answer Only)</option>
      </select>
    </div>
    <div class="row-2">
      <div class="field"><label>Start</label><input type="time" id="csStart" class="input" value="09:30"></div>
      <div class="field"><label>End</label><input type="time" id="csEnd" class="input" value="12:30"></div>
    </div>
    <div class="field">
      <label>Summary Delivery</label>
      <select id="csDelivery" class="input">
        <option value="Evening">Daily Evening Portal Digest</option>
        <option value="Weekly">Sunday Weekly Digest</option>
      </select>
    </div>
    <button class="btn btn-primary" onclick="submitAndDialCallShield()">Submit & Open Dialer</button>
  `);
}

async function submitAndDialCallShield() {
  const { sim, desk, codes } = getProviderCodes();
  const mode = document.getElementById('csMode').value;
  await apiCall({
    action: 'request_call_shield',
    user_id: state.user.user_id,
    mobile: state.user.mobile,
    sim_provider: sim,
    forwarding_mode: mode,
    start_time: document.getElementById('csStart').value,
    end_time: document.getElementById('csEnd').value,
    delivery_pref: document.getElementById('csDelivery').value
  });
  const raw = (mode === 'All_Calls' ? codes.all : codes.no_answer).replace('<DESK>', desk);
  hideModal();
  window.location.href = 'tel:' + raw.replace(/#/g, '%23');
}

function stopCallForwarding() {
  const { codes } = getProviderCodes();
  window.location.href = 'tel:' + codes.stop.replace(/#/g, '%23');
}

// ============================================================================
// ADD TASK (WITH DIRECT GOOGLE CALENDAR OPTION), VOICE, PROFILE & ADMIN
// ============================================================================
function openAddTaskModal(prefillTitle = '') {
  openModal(`
    <h3 style="margin-bottom:10px; color:#1E3A8A;">Add Task / Future Reminder</h3>
    <div class="field"><label>Title</label><input id="ntTitle" class="input" value="${prefillTitle}" placeholder="e.g. Client follow-up" /></div>
    <div class="row-2">
      <div class="field"><label>Date</label><input type="date" id="ntDate" class="input" value="${(state.data && state.data.today) || ''}" /></div>
      <div class="field"><label>Time</label><input type="time" id="ntTime" class="input" value="09:00" /></div>
    </div>
    <div class="row-2">
      <div class="field"><label>Type</label>
        <select id="ntType" class="input">
          <option value="Daily_Habit">Daily Habit</option>
          <option value="Morning_Priority">Morning Priority</option>
          <option value="Tomorrow_Target">Tomorrow Target</option>
          <option value="Future_Reminder">Future Reminder</option>
        </select>
      </div>
      <div class="field"><label>Pillar</label>
        <select id="ntPillar" class="input">
          <option>Health & Fitness</option><option>Wealth & Finance</option>
          <option>Emotional & Mental Peace</option><option>Morality & Character</option>
          <option>Spiritual & Faith</option><option>Family & Relationships</option>
          <option>Social & Seva</option><option>Career & Learning</option>
        </select>
      </div>
    </div>
    <label style="display:flex; align-items:center; gap:8px; font-size:13px; font-weight:600; color:#1E3A8A; margin-bottom:14px; cursor:pointer;">
      <input type="checkbox" id="ntAddCal" checked style="width:17px; height:17px;" />
      📅 Also open Google Calendar to set reminder
    </label>
    <button class="btn btn-primary" onclick="submitNewTask()">Save Task</button>
  `);
}

async function submitNewTask() {
  const title = document.getElementById('ntTitle').value.trim();
  if (!title) return;
  const dateVal = document.getElementById('ntDate').value;
  const timeVal = document.getElementById('ntTime').value;
  const addCal = document.getElementById('ntAddCal') && document.getElementById('ntAddCal').checked;

  hideModal();
  showToast('Saving task...');
  await apiCall({
    action: 'add_task',
    user_id: state.user.user_id,
    title_en: title,
    title_hi: title,
    scheduled_date: dateVal,
    start_time: timeVal,
    task_type: document.getElementById('ntType').value,
    pillar: document.getElementById('ntPillar').value
  });
  if (addCal) {
    syncCalendar('', title, dateVal, timeVal);
  }
  refreshFromServer();
}

function startVoiceTask() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { showToast('Voice input not supported on this browser'); return; }
  const rec = new SR();
  rec.lang = state.lang === 'HI' ? 'hi-IN' : 'en-IN';
  rec.onresult = (e) => { openAddTaskModal(e.results[0][0].transcript); };
  rec.start();
  showToast(state.lang === 'HI' ? '🎤 बोलिए...' : '🎤 Listening...');
}

function openProfileModal() {
  openModal(`
    <h3 style="margin-bottom:10px; color:#1E3A8A;">Profile & Settings</h3>
    <p style="font-size:13px; margin-bottom:12px;"><b>${state.user.full_name}</b> (${state.user.mobile})</p>
    <div class="field">
      <label>SIM Provider (Call Shield)</label>
      <select id="profSim" class="input">
        ${['Jio','Airtel','Vi','BSNL'].map(s => `<option ${state.user.sim_provider===s?'selected':''}>${s}</option>`).join('')}
      </select>
    </div>
    <div class="field">
      <label>Show on Public Leaderboard</label>
      <select id="profLb" class="input">
        <option value="Yes" ${state.user.leaderboard_optin!=='No'?'selected':''}>Yes</option>
        <option value="No" ${state.user.leaderboard_optin==='No'?'selected':''}>No (Private)</option>
      </select>
    </div>
    <button class="btn btn-primary" onclick="saveProfileSettings()">Save Settings</button>
    <button class="btn btn-outline" style="margin-top:8px;" onclick="triggerInstallApp()">📲 Install App on Phone</button>
    <button class="btn btn-danger" style="margin-top:8px;" onclick="logout()">Logout</button>
  `);
}

async function saveProfileSettings() {
  state.user.sim_provider = document.getElementById('profSim').value;
  state.user.leaderboard_optin = document.getElementById('profLb').value;
  localStorage.setItem('aaina_user', JSON.stringify(state.user));
  document.getElementById('simBadge').textContent = state.user.sim_provider;
  hideModal();
  await apiCall({
    action: 'update_profile',
    user_id: state.user.user_id,
    sim_provider: state.user.sim_provider,
    preferred_lang: state.lang,
    leaderboard_optin: state.user.leaderboard_optin
  });
  showToast('✓ Settings updated');
  refreshFromServer();
}

function openAdminModal() {
  openModal(`
    <h3 style="margin-bottom:10px; color:#1E3A8A;">🛡️ Admin / Counsellor Desk</h3>
    <div class="field"><label>Target User ID (or ALL)</label><input id="admTarget" class="input" value="ALL" /></div>
    <div class="field"><label>Type</label>
      <select id="admType" class="input">
        <option value="Call_Link">Counselling Call Link</option>
        <option value="Advice">Personal Advice</option>
        <option value="Notice">Broadcast Notice</option>
      </select>
    </div>
    <div class="field"><label>Title</label><input id="admTitle" class="input" placeholder="Weekly Review Call" /></div>
    <div class="field"><label>Message</label><textarea id="admMsg" class="input" rows="2"></textarea></div>
    <div class="field"><label>Call URL (Optional Meet/Zoom)</label><input id="admUrl" class="input" placeholder="https://meet.google.com/..." /></div>
    <button class="btn btn-primary" onclick="sendAdminNotif()">Send to User Portal</button>
  `);
}

async function sendAdminNotif() {
  hideModal();
  showToast('Sending...');
  await apiCall({
    action: 'send_notification',
    target_user_id: document.getElementById('admTarget').value.trim(),
    sent_by_id: state.user.user_id,
    sent_by_name: state.user.full_name,
    sent_by_role: state.user.role,
    type: document.getElementById('admType').value,
    title_en: document.getElementById('admTitle').value.trim(),
    message_en: document.getElementById('admMsg').value.trim(),
    action_url: document.getElementById('admUrl').value.trim()
  });
  showToast('✓ Sent to portal');
}

function shareWhatsAppReport() {
  const score = document.getElementById('overallScorePill').textContent;
  const rank = document.getElementById('myRankPill').textContent;
  const text = `*Weekly Discipline Report*\nName: ${state.user.full_name}\n8-Pillar Score: ${score}\n${rank}\n\n— Powered by Umbrella`;
  window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
}

// ============================================================================
// UI UTILITIES & API WRAPPER
// ============================================================================
function toggleLang() {
  state.lang = state.lang === 'EN' ? 'HI' : 'EN';
  localStorage.setItem('aaina_lang', state.lang);
  applyLanguage();
  renderAll();
}

function applyLanguage() {
  const dict = I18N[state.lang] || I18N.EN;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (dict[k]) el.textContent = dict[k];
  });
}

function switchTab(name, btn) {
  ['today','finance','templates','score'].forEach(t => {
    document.getElementById('tab-' + t).classList.toggle('hidden', t !== name);
  });
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

function toggleEveningPanel() {
  const p = document.getElementById('eveningPanel');
  p.classList.toggle('hidden');
  document.getElementById('eveningToggleLabel').textContent = p.classList.contains('hidden') ? 'Open ▼' : 'Close ▲';
}

function openModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('modalBackdrop').classList.remove('hidden');
}
function hideModal() { document.getElementById('modalBackdrop').classList.add('hidden'); }
function closeModal(e) { if (e.target.id === 'modalBackdrop') hideModal(); }

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.add('hidden'), 2600);
}

function escapeQuotes(s) { return String(s || '').replace(/'/g, "\\'"); }

async function apiCall(payload) {
  if (!API_URL || API_URL.includes('PASTE_YOUR_DEPLOYED')) {
    return { ok: false, error: 'Please paste your deployed Code.gs Web App URL in app.js first.' };
  }
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    return { ok: false, error: 'Network error. Please check connection.' };
  }
}
