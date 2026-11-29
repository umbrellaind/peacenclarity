const API_URL = 'https://script.google.com/macros/s/AKfycbzjBU7a1D8UKSgdOrhpBn9C8T00r-06fliWOr91P8218GSex_BQloWa3Pqvn7kYwIrT/exec';

const I18N = {
  EN: {
    sign_in: 'Sign In',
    create_account: 'Create Account',
    mobile_number: 'Mobile Number',
    password: 'Password',
    full_name: 'Full Name',
    city: 'City',
    sim_provider: 'SIM Provider',
    install: 'Install',
    install_app_btn: '📲 Install Aaina App',
    today_tasks: 'Tasks & Reminders',
    upcoming_targets: 'All Reminders (Upcoming & Future)',
    evening_review: 'Evening Ethics & 6 Inner Restraints',
    save_evening: 'Save Evening Review',
    category: 'Category',
    amount_inr: 'Amount (₹)',
    description: 'Description',
    payment_mode: 'Mode',
    save_expense: 'Save Entry',
    templates_title: 'Master Schedule & Habit Templates (+ / −)',
    templates_desc: 'Select habits & day blocks to add or remove from your routine.',
    score_8pillars: 'Holistic Life Score',
    share_whatsapp: 'Share Weekly Report on WhatsApp',
    leaderboard_title: 'Weekly Rank & Level',
    nav_today: 'Today',
    nav_finance: 'Finance',
    nav_templates: 'Templates',
    nav_score: 'Score'
  },
  HI: {
    sign_in: 'लॉगिन करें',
    create_account: 'नया खाता बनाएँ',
    mobile_number: 'मोबाइल नंबर',
    password: 'पासवर्ड',
    full_name: 'पूरा नाम',
    city: 'शहर',
    sim_provider: 'सिम प्रदाता',
    install: 'इंस्टॉल',
    install_app_btn: '📲 आइना ऐप इंस्टॉल करें',
    today_tasks: 'कार्य और रिमाइंडर',
    upcoming_targets: 'सभी रिमाइंडर (आगामी और भविष्य)',
    evening_review: 'शाम की नैतिक समीक्षा और 6 आंतरिक संयम',
    save_evening: 'शाम की समीक्षा सेव करें',
    category: 'श्रेणी',
    amount_inr: 'राशि (₹)',
    description: 'विवरण',
    payment_mode: 'माध्यम',
    save_expense: 'एंट्री सेव करें',
    templates_title: 'मास्टर दिनचर्या और आदत टेम्पलेट (+ / −)',
    templates_desc: 'अपनी दिनचर्या के लिए आदतें और ब्लॉक जोड़ें या हटाएँ।',
    score_8pillars: 'समग्र जीवन स्कोर',
    share_whatsapp: 'व्हाट्सऐप पर साप्ताहिक रिपोर्ट शेयर करें',
    leaderboard_title: 'साप्ताहिक रैंक और स्तर',
    nav_today: 'आज',
    nav_finance: 'वित्त',
    nav_templates: 'टेम्पलेट',
    nav_score: 'स्कोर'
  }
};

const PERSONA_LIST = [
  'Doctor / Clinician',
  'Hospital Admin / Quality Head',
  'Field Surveyor / Consultant',
  'Business Owner / Vyapari',
  'Student / Exam Aspirant',
  'Homemaker (Grihini)',
  'IT / Office Executive',
  'Advocate / CA / Finance',
  'Teacher / Professor',
  'Night-Shift Healthcare Staff',
  'Senior Citizen / Elder',
  'Fitness & Naturopathy Seeker',
  'Founder / Creator',
  'Touring / Field Professional'
];

const PERSONA_DEFAULTS = {
  'Doctor / Clinician':           { wake: '05:30', dinner: '20:30', sleep: '23:00', waterMin: 120, moveLabel: 'Neck/Shoulder & Calf Relief + Brisk Walk' },
  'Hospital Admin / Quality Head':  { wake: '06:00', dinner: '20:00', sleep: '22:30', waterMin: 120, moveLabel: 'Floor Walk & Posture Stretch' },
  'Field Surveyor / Consultant':    { wake: '06:00', dinner: '20:00', sleep: '22:30', waterMin: 90,  moveLabel: 'Lower-Back & Hip Stretch + Field Steps' },
  'Business Owner / Vyapari':       { wake: '06:30', dinner: '20:30', sleep: '23:00', waterMin: 120, moveLabel: 'Counter Ankle Pumps & Brisk Walk' },
  'Student / Exam Aspirant':        { wake: '05:00', dinner: '20:00', sleep: '22:30', waterMin: 90,  moveLabel: 'Study-Break Mobility & Active Steps' },
  'Homemaker (Grihini)':            { wake: '05:30', dinner: '19:45', sleep: '22:00', waterMin: 120, moveLabel: 'Joint Mobility, Surya/Yoga & Walk' },
  'IT / Office Executive':          { wake: '06:30', dinner: '20:15', sleep: '23:00', waterMin: 90,  moveLabel: 'Desk Stretch, 20-20-20 Eyes & Walk' },
  'Advocate / CA / Finance':        { wake: '06:00', dinner: '20:15', sleep: '23:00', waterMin: 120, moveLabel: 'Seated Spine Twist & Brisk Walk' },
  'Teacher / Professor':            { wake: '05:45', dinner: '20:00', sleep: '22:30', waterMin: 120, moveLabel: 'Vocal Rest, Posture & Step Walk' },
  'Night-Shift Healthcare Staff':   { wake: '14:00', dinner: '02:30', sleep: '06:00', waterMin: 120, moveLabel: 'Shift Mobility & Recovery Walk' },
  'Senior Citizen / Elder':         { wake: '05:30', dinner: '19:15', sleep: '21:30', waterMin: 90,  moveLabel: 'Gentle Joint/Balance Walk' },
  'Fitness & Naturopathy Seeker':   { wake: '05:00', dinner: '19:30', sleep: '22:00', waterMin: 90,  moveLabel: 'Conditioning, Pranayama & Steps' },
  'Founder / Creator':              { wake: '06:00', dinner: '20:15', sleep: '22:45', waterMin: 90,  moveLabel: 'Focus Sprint Break & Walk' },
  'Touring / Field Professional':   { wake: '06:00', dinner: '20:00', sleep: '22:30', waterMin: 90,  moveLabel: 'Travel Stretch & Transit Steps' }
};

const CONDITION_OPTIONS = [
  { id: 'NONE', label: 'Fit / Koi Bimari Nahi' },
  { id: 'PCOS', label: 'PCOS / Hormonal' },
  { id: 'PREGNANCY', label: 'Pregnancy (Antenatal)' },
  { id: 'HEART', label: 'Heart Care / Cardiac' },
  { id: 'BP', label: 'BP / Hypertension' },
  { id: 'DIABETES', label: 'Diabetes / Blood Sugar' },
  { id: 'THYROID', label: 'Thyroid' },
  { id: 'JOINT_BACK', label: 'Joint / Knee / Back Pain' },
  { id: 'ACIDITY', label: 'Acidity / Gastric' },
  { id: 'STRESS_SLEEP', label: 'High Stress / Sleep Issue' }
];

const SPIRITUAL_OPTIONS = [
  'Dhyan & 2-Min Inner Silence',
  'Gratitude & Morning Sankalp',
  'Prayer / Path / Mantra',
  'Atma-Chintan & Ethical Reflection'
];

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
  holistic: JSON.parse(localStorage.getItem('aaina_holistic') || 'null') || {
    age: 34,
    sex: 'Male',
    height_cm: 172,
    weight_kg: 72,
    profession: 'Hospital Admin / Quality Head',
    conditions: ['NONE'],
    exercise_level: 'Moderate',
    spiritual_pref: 'Dhyan & 2-Min Inner Silence',
    wakeup_time: '06:00',
    dinner_time: '20:00',
    sleep_time: '22:30',
    auto_day_gen: true,
    last_checkin_ts: Date.now()
  },
  selectedDate: null,
  taskFilter: 'ALL',
  deferredInstallPrompt: null
};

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
  showToast('Aaina app installed!');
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
  openModal(`
    <h3 style="margin-bottom:8px; color:#7F1D1D;">📲 Install Aaina</h3>
    <p style="font-size:13px; line-height:1.6;">${isIOS
      ? 'Safari me <b>Share (⬆️)</b> tap karein aur <b>"Add to Home Screen"</b> chunein.'
      : 'Browser menu <b>(⋮)</b> me jakar <b>"Install app"</b> ya <b>"Add to Home screen"</b> chunein.'
    }</p>
    <button class="btn btn-red" style="margin-top:12px;" onclick="hideModal()">OK</button>
  `);
}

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

function switchAuthTab(mode) {
  document.getElementById('tabLoginBtn').classList.toggle('active', mode === 'login');
  document.getElementById('tabSignupBtn').classList.toggle('active', mode === 'signup');
  document.getElementById('loginForm').classList.toggle('hidden', mode !== 'login');
  document.getElementById('signupForm').classList.toggle('hidden', mode !== 'signup');
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  showToast('Signing in...');
  const res = await apiCall({
    action: 'login',
    mobile: document.getElementById('loginMobile').value.trim(),
    password: document.getElementById('loginPassword').value.trim()
  });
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
  showToast('Creating account...');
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

async function refreshFromServer() {
  if (!state.user) return;
  const res = await apiCall({ action: 'bootstrap', user_id: state.user.user_id });
  if (res && res.ok) {
    state.data = res;
    if (!state.selectedDate) state.selectedDate = res.today;
    autoScheduleForDateIfNeeded(state.selectedDate, false);
    localStorage.setItem('aaina_cache', JSON.stringify(res));
    renderAll();
  }
}

function renderAll() {
  if (!state.data) return;
  if (!state.selectedDate) state.selectedDate = state.data.today;

  const cfg = state.data.config || {};
  const appName = state.lang === 'HI'
    ? (cfg.App_Name_HI && !cfg.App_Name_HI.includes('[') ? cfg.App_Name_HI : 'आइना')
    : (cfg.App_Name_EN && !cfg.App_Name_EN.includes('[') ? cfg.App_Name_EN : 'Aaina');
  document.getElementById('headerBrandTitle').textContent = appName;

  const bmiInfo = computeHolisticPrescription(state.holistic);
  document.getElementById('bmiSummaryPill').textContent = `BMI ${bmiInfo.bmi} (${bmiInfo.bmiCat}) • ${bmiInfo.stepTarget.toLocaleString()} steps`;

  renderCheckinBanner();
  renderNotifications();
  renderDateBar();
  renderTasks();
  renderEveningMetrics();
  renderExpenses();
  renderTemplates();
  renderScoreAndLeaderboard();
}

function computeHolisticPrescription(h) {
  const heightM = Math.max(1.0, (Number(h.height_cm) || 170) / 100);
  const weight = Math.max(25, Number(h.weight_kg) || 70);
  const bmi = Number((weight / (heightM * heightM)).toFixed(1));

  let bmiCat = 'Normal';
  let stepTarget = 7500;
  let walkMin = 30;
  if (bmi < 18.5) { bmiCat = 'Underweight'; stepTarget = 5500; walkMin = 20; }
  else if (bmi >= 25) { bmiCat = 'Obese'; stepTarget = 9500; walkMin = 40; }
  else if (bmi >= 23) { bmiCat = 'Overweight'; stepTarget = 9000; walkMin = 35; }

  const conds = Array.isArray(h.conditions) ? h.conditions : ['NONE'];
  const hasJointBack = conds.includes('JOINT_BACK');
  const hasPregnancy = conds.includes('PREGNANCY');
  const hasHeart = conds.includes('HEART');
  const hasDiabetes = conds.includes('DIABETES');
  const hasBP = conds.includes('BP');
  const hasThyroid = conds.includes('THYROID');
  const hasPCOS = conds.includes('PCOS');
  const hasAcidity = conds.includes('ACIDITY');
  const hasStress = conds.includes('STRESS_SLEEP');

  let level = h.exercise_level || 'Moderate';
  let safetyNote = '';
  let cautionTriggered = false;

  if (hasPregnancy || hasHeart) {
    if (level === 'Hard') {
      cautionTriggered = true;
      safetyNote = hasPregnancy
        ? 'Pregnancy me Hard workout safe nahi—Gentle walk & doctor-approved movement set kiya gaya hai.'
        : 'Heart Care me Hard workout safe nahi—Gentle controlled walk & doctor-approved pace set kiya gaya hai.';
    }
    level = 'Gentle';
    stepTarget = Math.min(stepTarget, 5000);
    walkMin = 20;
  } else if (hasJointBack && level === 'Hard') {
    cautionTriggered = true;
    safetyNote = 'Joint/Knee/Back pain ke saath Hard impact avoid karke Moderate low-impact plan rakha gaya hai.';
    level = 'Moderate';
  }

  if (hasPCOS && level === 'Gentle' && !hasPregnancy && !hasHeart && !hasJointBack) {
    walkMin = Math.max(walkMin, 30);
  }

  const waterMl = Math.round(weight * 35) + (hasDiabetes || hasPCOS || hasAcidity ? 300 : 0);

  return {
    bmi, bmiCat, stepTarget, walkMin, waterMl, level,
    cautionTriggered, safetyNote,
    hasJointBack, hasPregnancy, hasHeart, hasDiabetes, hasBP, hasThyroid, hasPCOS, hasAcidity, hasStress
  };
}

function addMinutesToTime(timeStr, minsToAdd) {
  const parts = String(timeStr || '06:00').split(':');
  const baseMin = (parseInt(parts[0], 10) || 6) * 60 + (parseInt(parts[1], 10) || 0) + minsToAdd;
  const wrapped = ((baseMin % 1440) + 1440) % 1440;
  const hh = String(Math.floor(wrapped / 60)).padStart(2, '0');
  const mm = String(wrapped % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

function generateHolisticDaySchedule(h, targetDate) {
  const rx = computeHolisticPrescription(h);
  const pDef = PERSONA_DEFAULTS[h.profession] || { wake: '06:00', dinner: '20:00', sleep: '22:30', waterMin: 120, moveLabel: 'Daily Movement & Steps' };
  const w = h.wakeup_time || pDef.wake;
  const din = h.dinner_time || pDef.dinner;
  const prof = h.profession || 'General';
  const spiritHabit = h.spiritual_pref || 'Dhyan & 2-Min Inner Silence';
  const blocks = [];

  let hydrationNotes = `Daily hydration target: ${rx.waterMl} ml (water reminder every ${pDef.waterMin} min).`;
  if (rx.hasThyroid) {
    hydrationNotes = `Take Thyroid tablet on empty stomach; wait 45-60 min before breakfast. Target: ${rx.waterMl} ml.`;
  } else if (rx.hasAcidity) {
    hydrationNotes = `Drink 1 glass lukewarm water; avoid empty-stomach tea/coffee. Target: ${rx.waterMl} ml.`;
  }

  blocks.push({
    scheduled_date: targetDate, task_type: 'Daily_Habit', pillar: 'Physical Fitness',
    persona_style: prof,
    title_en: rx.hasThyroid ? 'Wake-Up + Thyroid Medicine + Water' : 'Wake-Up + Morning Hydration',
    title_hi: rx.hasThyroid ? 'जागना + थायरॉयड दवा + पानी' : 'जागना + सुबह का पानी',
    start_time: w, end_time: addMinutesToTime(w, 15), planned_pts: 15, notes: hydrationNotes
  });

  let exStartOffset = rx.hasThyroid ? 45 : 20;
  let physNotes = `${pDef.moveLabel}. Step goal: ${rx.stepTarget.toLocaleString()} steps. `;
  if (rx.hasPregnancy) physNotes += 'Pregnancy: Gentle walk only; follow Gynecologist & trimester comfort. ';
  if (rx.hasHeart) physNotes += 'Heart Care: Steady comfortable pace, no breath-holding; follow Cardiologist. ';
  if (rx.hasPCOS) physNotes += 'PCOS: Consistent movement + strength/walk supports insulin & hormone balance. ';
  if (rx.hasJointBack) physNotes += 'Joint/Back care: Low-impact movement, avoid jerky twists/jumps. ';
  if (rx.hasDiabetes) physNotes += 'Diabetes: Helps glucose uptake; check/log meals steadily. ';
  if (rx.hasBP) physNotes += 'BP care: Slow rhythmic breathing, avoid sudden strain. ';
  if (rx.hasStress) physNotes += 'Stress/Sleep: Releases tension & improves night sleep quality. ';

  if (rx.level === 'Hard') {
    const warmStart = addMinutesToTime(w, exStartOffset);
    const mainStart = addMinutesToTime(warmStart, 5);
    const coolStart = addMinutesToTime(mainStart, rx.walkMin);
    const endEx = addMinutesToTime(coolStart, 5);

    blocks.push({
      scheduled_date: targetDate, task_type: 'Daily_Habit', pillar: 'Physical Fitness',
      persona_style: `${prof} • Hard`,
      title_en: `5m Warm-Up + Hard Workout (${rx.walkMin}m) + 5m Cool-Down`,
      title_hi: `5मि वॉर्म-अप + हार्ड वर्कआउट (${rx.walkMin}मि) + 5मि कूल-डाउन`,
      start_time: warmStart, end_time: endEx, planned_pts: 25,
      notes: `${physNotes}Includes warm-up (${warmStart}) & cool-down (${coolStart}).`
    });
    exStartOffset += rx.walkMin + 15;
  } else {
    const endEx = addMinutesToTime(w, exStartOffset + rx.walkMin);
    blocks.push({
      scheduled_date: targetDate, task_type: 'Daily_Habit', pillar: 'Physical Fitness',
      persona_style: `${prof} • ${rx.level}`,
      title_en: `${rx.level} Physical Activity & Steps (${rx.walkMin}m)`,
      title_hi: `${rx.level === 'Gentle' ? 'सौम्य' : 'संतुलित'} शारीरिक गतिविधि और स्टेप्स (${rx.walkMin}मि)`,
      start_time: addMinutesToTime(w, exStartOffset), end_time: endEx, planned_pts: 20, notes: physNotes.trim()
    });
    exStartOffset += rx.walkMin + 10;
  }

  blocks.push({
    scheduled_date: targetDate, task_type: 'Daily_Habit', pillar: 'Spiritual Fitness',
    persona_style: spiritHabit,
    title_en: `Spiritual Practice: ${spiritHabit}`,
    title_hi: `आध्यात्मिक अभ्यास: ${spiritHabit}`,
    start_time: addMinutesToTime(w, exStartOffset), end_time: addMinutesToTime(w, exStartOffset + 10),
    planned_pts: 15, notes: 'Personal spiritual & value anchor—inner stillness, gratitude & moral clarity.'
  });

  blocks.push({
    scheduled_date: targetDate, task_type: 'Daily_Habit', pillar: 'Mental Fitness',
    persona_style: prof,
    title_en: `2-Min Inner Peace & Mental Calmness (${prof})`,
    title_hi: `2-मिनट आंतरिक शांति और मानसिक संतुलन`,
    start_time: '11:30', end_time: '11:40', planned_pts: 15,
    notes: rx.hasStress
      ? '2-min slow breathing + unclench jaw/shoulders; cut screen noise for calm focus.'
      : '2-min mindful pause + posture check + hydrate.'
  });

  blocks.push({
    scheduled_date: targetDate, task_type: 'Daily_Habit', pillar: 'Physical Fitness',
    persona_style: prof,
    title_en: 'Mindful Lunch & Post-Meal Care',
    title_hi: 'संतुलित दोपहर भोजन और भोजन-पश्चात ध्यान',
    start_time: '14:00', end_time: '14:30', planned_pts: 15,
    notes: (rx.hasDiabetes || rx.hasPCOS || rx.bmi >= 23)
      ? 'Balanced plate + 10-min light walk after meal; avoid sugar spike.'
      : 'Eat mindfully without rush; keep water intake balanced.'
  });

  blocks.push({
    scheduled_date: targetDate, task_type: 'Daily_Habit', pillar: 'Social Fitness',
    persona_style: prof,
    title_en: 'Social Fitness: Family / Elder / Seva Connect',
    title_hi: 'सामाजिक फिटनेस: परिवार / बुजुर्ग / सेवा संवाद',
    start_time: '18:00', end_time: '18:15', planned_pts: 15,
    notes: rx.hasPregnancy
      ? 'Share gentle update & emotional support with partner/family.'
      : 'Meaningful family/colleague check-in or small act of seva/kindness.'
  });

  let dinnerNotes = 'Light, timely dinner & avoid lying down immediately after eating.';
  if (rx.hasAcidity) dinnerNotes = 'Acidity care: Light early dinner, avoid spicy/fried/late meals.';
  else if (rx.hasDiabetes || rx.hasPCOS || rx.bmi >= 23) dinnerNotes = 'Controlled portion + 10-min post-dinner walk.';

  blocks.push({
    scheduled_date: targetDate, task_type: 'Daily_Habit', pillar: 'Physical Fitness',
    persona_style: prof,
    title_en: 'Mindful Dinner & Evening Wind-Down',
    title_hi: 'संतुलित रात्रि भोजन और संध्या विश्राम',
    start_time: din, end_time: addMinutesToTime(din, 30), planned_pts: 15,
    notes: dinnerNotes
  });

  blocks.push({
    scheduled_date: targetDate, task_type: 'Daily_Habit', pillar: 'Financial Fitness',
    persona_style: prof,
    title_en: 'Financial Fitness: Aana / Jana Ledger Check',
    title_hi: 'वित्तीय फिटनेस: आना / जाना हिसाब समीक्षा',
    start_time: addMinutesToTime(din, 60), end_time: addMinutesToTime(din, 70), planned_pts: 15,
    notes: 'Record Aana (income/inflow) and Jana (expense/outflow) with source/party.'
  });

  return blocks;
}

function autoScheduleForDateIfNeeded(dateStr, syncRemote = true) {
  if (!state.data || !state.user || state.holistic.auto_day_gen === false) return false;
  if (!Array.isArray(state.data.tasks)) state.data.tasks = [];

  const hasForDate = state.data.tasks.some(t => String(t.Scheduled_Date || '').slice(0, 10) === dateStr);
  if (hasForDate) return false;

  const generated = generateHolisticDaySchedule(state.holistic, dateStr);
  generated.forEach((g, idx) => {
    state.data.tasks.push({
      Log_ID: 'AUTO_' + dateStr.replace(/-/g, '') + '_' + idx + '_' + Date.now().toString().slice(-4),
      User_ID: state.user.user_id,
      Scheduled_Date: g.scheduled_date,
      Task_Type: g.task_type,
      Pillar: g.pillar,
      Persona_Style: g.persona_style,
      Task_Title_EN: g.title_en,
      Task_Title_HI: g.title_hi,
      Start_Time: g.start_time,
      End_Time: g.end_time,
      Status: 'Pending',
      Planned_Pts: g.planned_pts,
      Notes: g.notes
    });
  });
  localStorage.setItem('aaina_cache', JSON.stringify(state.data));
  if (syncRemote) {
    apiCall({
      action: 'save_holistic_profile',
      user_id: state.user.user_id,
      wakeup_time: state.holistic.wakeup_time,
      dinner_time: state.holistic.dinner_time,
      sleep_time: state.holistic.sleep_time,
      generated_tasks: generated
    });
  }
  return true;
}

function openHolisticMatrixModal() {
  const h = state.holistic;
  const rx = computeHolisticPrescription(h);
  openModal(`
    <h3 style="margin-bottom:6px; color:#7F1D1D;">🧬 Holistic Fitness & Day Schedule Matrix</h3>
    <p style="font-size:11.5px; color:#6B7280; margin-bottom:8px;">
      BMI: <b>${rx.bmi}</b> (${rx.bmiCat}) • Steps: <b>${rx.stepTarget.toLocaleString()}/day</b> • Water: <b>${rx.waterMl} ml</b>
    </p>
    ${rx.cautionTriggered ? `<div class="notif-banner" style="padding:8px 10px; margin-bottom:10px;"><b style="font-size:11.5px; color:#991B1B;">⚠️ ${rx.safetyNote}</b></div>` : ''}
    <div class="row-3">
      <div class="field"><label>Age</label><input type="number" id="hmAge" class="input" value="${h.age}" min="10" max="100" /></div>
      <div class="field"><label>Height (cm)</label><input type="number" id="hmHeight" class="input" value="${h.height_cm}" min="100" max="230" /></div>
      <div class="field"><label>Weight (kg)</label><input type="number" id="hmWeight" class="input" value="${h.weight_kg}" min="25" max="220" /></div>
    </div>
    <div class="row-2">
      <div class="field"><label>Sex</label>
        <select id="hmSex" class="input">
          <option ${h.sex==='Male'?'selected':''}>Male</option>
          <option ${h.sex==='Female'?'selected':''}>Female</option>
          <option ${h.sex==='Other'?'selected':''}>Other</option>
        </select>
      </div>
      <div class="field"><label>Exercise Intensity</label>
        <select id="hmExercise" class="input">
          <option value="Gentle" ${h.exercise_level==='Gentle'?'selected':''}>Gentle / Low-Impact</option>
          <option value="Moderate" ${h.exercise_level==='Moderate'?'selected':''}>Moderate Fitness</option>
          <option value="Hard" ${h.exercise_level==='Hard'?'selected':''}>Hard (+5m Warmup & 5m Cooldown)</option>
        </select>
      </div>
    </div>
    <div class="field">
      <label>Profession / Persona</label>
      <select id="hmProf" class="input">
        ${PERSONA_LIST.map(p => `<option ${h.profession===p?'selected':''}>${p}</option>`).join('')}
      </select>
    </div>
    <div class="row-3">
      <div class="field"><label>Wake-Up</label><input type="time" id="hmWake" class="input" value="${h.wakeup_time || '06:00'}" /></div>
      <div class="field"><label>Dinner</label><input type="time" id="hmDinner" class="input" value="${h.dinner_time || '20:00'}" /></div>
      <div class="field"><label>Sleep</label><input type="time" id="hmSleep" class="input" value="${h.sleep_time || '22:30'}" /></div>
    </div>
    <div class="field">
      <label>Spiritual Fitness Habit (Personalized)</label>
      <select id="hmSpirit" class="input">
        ${SPIRITUAL_OPTIONS.map(sp => `<option ${h.spiritual_pref===sp?'selected':''}>${sp}</option>`).join('')}
      </select>
    </div>
    <div class="field">
      <label>Health Conditions / Bimari (Checkboxes)</label>
      <div class="cond-grid">
        ${CONDITION_OPTIONS.map(c => `
          <label class="cond-chip">
            <input type="checkbox" class="hmCondChk" value="${c.id}" ${(h.conditions||[]).includes(c.id)?'checked':''} />
            <span>${c.label}</span>
          </label>
        `).join('')}
      </div>
    </div>
    <label style="display:flex; align-items:center; gap:8px; font-size:12px; font-weight:700; color:#7F1D1D; margin-bottom:10px; cursor:pointer;">
      <input type="checkbox" id="hmAutoDay" ${h.auto_day_gen !== false ? 'checked' : ''} style="width:15px; height:15px;" />
      Auto-generate daily schedule when moving to a new date
    </label>
    <p style="font-size:10.5px; color:#6B7280; margin-bottom:10px;">
      Guidance note: Habit & lifestyle wellness planner only; always follow your doctor/gynecologist/cardiologist for clinical care.
    </p>
    <button class="btn btn-red" onclick="applyHolisticSchedule()">Generate & Save Day Schedule</button>
  `);
}

async function applyHolisticSchedule() {
  const checkedConds = Array.from(document.querySelectorAll('.hmCondChk:checked')).map(el => el.value);
  state.holistic = {
    age: Number(document.getElementById('hmAge').value) || 30,
    height_cm: Number(document.getElementById('hmHeight').value) || 170,
    weight_kg: Number(document.getElementById('hmWeight').value) || 70,
    sex: document.getElementById('hmSex').value,
    exercise_level: document.getElementById('hmExercise').value,
    profession: document.getElementById('hmProf').value,
    wakeup_time: document.getElementById('hmWake').value || '06:00',
    dinner_time: document.getElementById('hmDinner').value || '20:00',
    sleep_time: document.getElementById('hmSleep').value || '22:30',
    spiritual_pref: document.getElementById('hmSpirit').value || 'Dhyan & 2-Min Inner Silence',
    conditions: checkedConds.length ? checkedConds : ['NONE'],
    auto_day_gen: document.getElementById('hmAutoDay') ? document.getElementById('hmAutoDay').checked : true,
    last_checkin_ts: Date.now()
  };
  localStorage.setItem('aaina_holistic', JSON.stringify(state.holistic));

  const targetDate = state.selectedDate || (state.data && state.data.today) || new Date().toISOString().slice(0, 10);
  const generated = generateHolisticDaySchedule(state.holistic, targetDate);

  if (state.data && Array.isArray(state.data.tasks)) {
    generated.forEach((g, idx) => {
      state.data.tasks.push({
        Log_ID: 'HOL_' + Date.now() + '_' + idx,
        User_ID: state.user.user_id,
        Scheduled_Date: g.scheduled_date,
        Task_Type: g.task_type,
        Pillar: g.pillar,
        Persona_Style: g.persona_style,
        Task_Title_EN: g.title_en,
        Task_Title_HI: g.title_hi,
        Start_Time: g.start_time,
        End_Time: g.end_time,
        Status: 'Pending',
        Planned_Pts: g.planned_pts,
        Notes: g.notes
      });
    });
    localStorage.setItem('aaina_cache', JSON.stringify(state.data));
  }

  hideModal();
  renderAll();
  showToast(`✓ Personalized schedule generated (${generated.length} blocks)`);
  await apiCall({
    action: 'save_holistic_profile',
    user_id: state.user.user_id,
    wakeup_time: state.holistic.wakeup_time,
    dinner_time: state.holistic.dinner_time,
    sleep_time: state.holistic.sleep_time,
    generated_tasks: generated
  });
}

function renderCheckinBanner() {
  const el = document.getElementById('checkinBannerArea');
  const daysSince = (Date.now() - (state.holistic.last_checkin_ts || Date.now())) / (1000 * 60 * 60 * 24);
  if (daysSince >= 30) {
    el.innerHTML = `
      <div class="notif-banner">
        <h4>🩺 30-Day Health & Body Check-In Due</h4>
        <p>30 din poore ho gaye hain—apna naya Weight, Sugar/BP ya Health Status renew karein taaki schedule update ho sake.</p>
        <button class="btn btn-red btn-sm" onclick="openHolisticMatrixModal()">Update 30-Day Health Data</button>
      </div>
    `;
  } else {
    el.innerHTML = '';
  }
}

function stepDate(deltaDays) {
  const baseStr = state.selectedDate || (state.data && state.data.today) || new Date().toISOString().slice(0, 10);
  const dt = new Date(baseStr + 'T12:00:00');
  dt.setDate(dt.getDate() + deltaDays);
  state.selectedDate = dt.toISOString().slice(0, 10);
  const created = autoScheduleForDateIfNeeded(state.selectedDate, true);
  renderDateBar();
  renderTasks();
  renderScoreAndLeaderboard();
  if (created) {
    showToast(`⚡ Auto-generated schedule for ${state.selectedDate}`);
  }
}

function jumpToToday() {
  if (!state.data || !state.data.today) return;
  state.selectedDate = state.data.today;
  autoScheduleForDateIfNeeded(state.selectedDate, true);
  renderDateBar();
  renderTasks();
  renderScoreAndLeaderboard();
}

function renderDateBar() {
  const todayStr = (state.data && state.data.today) || new Date().toISOString().slice(0, 10);
  const selStr = state.selectedDate || todayStr;
  const dt = new Date(selStr + 'T12:00:00');
  const label = isNaN(dt) ? selStr : dt.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
  const isToday = selStr === todayStr;

  document.getElementById('activeDateLabel').textContent = label;
  document.getElementById('activeDateSub').textContent = `${isToday ? 'Today' : selStr} • Wake ${state.holistic.wakeup_time || '06:00'} • Dinner ${state.holistic.dinner_time || '20:00'} • Sleep ${state.holistic.sleep_time || '22:30'}`;
  document.getElementById('jumpTodayBtn').classList.toggle('hidden', isToday);
}

function setTaskFilter(filterKey, btn) {
  state.taskFilter = filterKey;
  document.querySelectorAll('#filterChipsRow .chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderTasks();
}

function renderNotifications() {
  const wrap = document.getElementById('notifArea');
  const unread = (state.data.notifications || []).filter(n => n.Status === 'Unread');
  if (!unread.length) { wrap.innerHTML = ''; return; }
  wrap.innerHTML = unread.map(n => `
    <div class="notif-banner">
      <h4>${state.lang === 'HI' ? (n.Title_HI || n.Title_EN) : n.Title_EN} <span class="pill gold">${n.Sender_Name || n.Sent_By_Name || 'Admin'}</span></h4>
      <p>${state.lang === 'HI' ? (n.Message_HI || n.Message_EN) : n.Message_EN}</p>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        ${n.Action_URL ? `<a href="${n.Action_URL}" target="_blank" class="btn btn-red btn-sm" style="text-decoration:none;">📞 Join Call</a>` : ''}
        <button class="btn btn-outline-red btn-sm" onclick="markNotifRead('${n.Notif_ID}')">Mark Read</button>
      </div>
    </div>
  `).join('');
}

function renderTasks() {
  const today = state.data.today;
  const selDate = state.selectedDate || today;
  const tasks = state.data.tasks || [];

  const upcomingAll = tasks.filter(t => String(t.Scheduled_Date).slice(0, 10) > today || t.Task_Type === 'Future_Reminder');
  document.getElementById('upcomingCount').textContent = upcomingAll.length;

  let filtered = tasks.filter(t => String(t.Scheduled_Date).slice(0, 10) === selDate);
  if (state.taskFilter === 'REMINDERS') {
    filtered = tasks.filter(t => String(t.Scheduled_Date).slice(0, 10) >= today || t.Task_Type === 'Future_Reminder' || t.Task_Type === 'Tomorrow_Target');
  } else if (state.taskFilter === 'PENDING') {
    filtered = filtered.filter(t => t.Status !== 'Done');
  } else if (state.taskFilter === 'DONE') {
    filtered = filtered.filter(t => t.Status === 'Done');
  } else if (['PHYSICAL', 'MENTAL', 'SOCIAL', 'SPIRITUAL'].includes(state.taskFilter)) {
    filtered = filtered.filter(t => String(t.Pillar || '').toUpperCase().includes(state.taskFilter));
  }

  const tEl = document.getElementById('todayTasksList');
  tEl.innerHTML = filtered.length ? filtered.map(t => {
    const done = t.Status === 'Done';
    const title = state.lang === 'HI' ? (t.Task_Title_HI || t.Task_Title_EN) : t.Task_Title_EN;
    const noteText = t.Notes || '';
    return `
      <div class="task-item">
        <button class="check-btn ${done ? 'done' : ''}" onclick="toggleTask('${t.Log_ID}', '${done ? 'Pending' : 'Done'}')">${done ? '✓' : ''}</button>
        <div class="task-info">
          <div class="task-name ${done ? 'done' : ''}">${title}</div>
          <div class="task-meta">📅 ${String(t.Scheduled_Date).slice(0, 10)} • ${t.Start_Time || ''} • ${t.Pillar || ''} • ${t.Planned_Pts || 15} pts</div>
          ${noteText ? `<div class="task-note">📝 ${noteText}</div>` : ''}
        </div>
        <button class="mini-btn" title="Add to Google Calendar" onclick="syncCalendar('${t.Log_ID}', '${escapeQuotes(title)}', '${String(t.Scheduled_Date).slice(0,10)}', '${escapeQuotes(t.Start_Time || '09:00')}', '${escapeQuotes(noteText)}')">📅</button>
        <button class="mini-btn" title="Shift to Tomorrow" onclick="shiftTask('${t.Log_ID}')">⏭</button>
        <button class="mini-btn" title="Delete Reminder" onclick="deleteTask('${t.Log_ID}', '${escapeQuotes(title)}')">🗑️</button>
      </div>
    `;
  }).join('') : `<p style="font-size:12.5px; color:#6B7280;">No matching tasks/reminders for this view. Tap + Add or use ◀ ▶ dates.</p>`;

  const uEl = document.getElementById('upcomingTasksList');
  uEl.innerHTML = upcomingAll.length ? upcomingAll.map(t => {
    const title = state.lang === 'HI' ? (t.Task_Title_HI || t.Task_Title_EN) : t.Task_Title_EN;
    const noteText = t.Notes || '';
    return `
      <div class="task-item">
        <div class="task-info">
          <div class="task-name">${title}</div>
          <div class="task-meta">📅 ${String(t.Scheduled_Date).slice(0, 10)} • ${t.Start_Time || ''} • ${t.Task_Type || 'Reminder'}</div>
          ${noteText ? `<div class="task-note">📝 ${noteText}</div>` : ''}
        </div>
        <button class="mini-btn" title="Add to Google Calendar" onclick="syncCalendar('${t.Log_ID}', '${escapeQuotes(title)}', '${String(t.Scheduled_Date).slice(0,10)}', '${escapeQuotes(t.Start_Time || '10:00')}', '${escapeQuotes(noteText)}')">📅</button>
        <button class="mini-btn" title="Delete Reminder" onclick="deleteTask('${t.Log_ID}', '${escapeQuotes(title)}')">🗑️</button>
      </div>
    `;
  }).join('') : `<p style="font-size:12.5px; color:#6B7280;">All reminders will appear here in one place.</p>`;
}

function openSummaryModal() {
  const tasks = (state.data && state.data.tasks) || [];
  const total = tasks.length;
  const doneCount = tasks.filter(t => t.Status === 'Done').length;
  const pendingCount = total - doneCount;
  const upcomingCount = tasks.filter(t => String(t.Scheduled_Date).slice(0, 10) > (state.data.today || '') || t.Task_Type === 'Future_Reminder').length;

  openModal(`
    <h3 style="margin-bottom:10px; color:#7F1D1D;">📊 Summarize All Tasks & Reminders</h3>
    <div class="cashflow-grid" style="margin-bottom:12px;">
      <div class="cf-box net"><div class="cf-label">Total</div><div class="cf-val">${total}</div></div>
      <div class="cf-box in"><div class="cf-label">Done</div><div class="cf-val">${doneCount}</div></div>
      <div class="cf-box out"><div class="cf-label">Pending / Rem</div><div class="cf-val">${pendingCount} (${upcomingCount})</div></div>
    </div>
    <div style="font-size:12px; background:#FFFBEB; padding:10px; border-radius:10px; border:1px solid #FDE68A; max-height:220px; overflow-y:auto;">
      ${tasks.length ? tasks.map(t => `• <b>[${String(t.Scheduled_Date).slice(0,10)} ${t.Start_Time || ''}]</b> ${t.Task_Title_EN} — <i>${t.Status}</i>${t.Notes ? ` (Note: ${t.Notes})` : ''}`).join('<br>') : 'No tasks recorded yet.'}
    </div>
    <button class="btn btn-red" style="margin-top:12px;" onclick="hideModal()">Close</button>
  `);
}

function checkSlotClash(dateStr, timeStr) {
  const cleanT = String(timeStr || '').slice(0, 5);
  const dinT = String(state.holistic.dinner_time || '20:00').slice(0, 5);
  if (cleanT === '14:00' || cleanT === '14:15') {
    return 'Caution: This slot is booked (Lunch time around 14:00).';
  }
  if (cleanT === dinT) {
    return `Caution: This slot is booked (Dinner time at ${dinT}).`;
  }
  const existing = ((state.data && state.data.tasks) || []).find(t =>
    String(t.Scheduled_Date).slice(0, 10) === String(dateStr).slice(0, 10) &&
    String(t.Start_Time || '').slice(0, 5) === cleanT
  );
  return existing ? `Caution: This slot is booked (${existing.Task_Title_EN} at ${cleanT}).` : '';
}

function openAddTaskModal(prefillTitle = '') {
  const defDate = state.selectedDate || (state.data && state.data.today) || '';
  openModal(`
    <h3 style="margin-bottom:10px; color:#7F1D1D;">Add Task / Reminder</h3>
    <div class="field"><label>Title</label><input id="ntTitle" class="input" value="${prefillTitle}" placeholder="e.g. Client follow-up" /></div>
    <div class="row-2">
      <div class="field"><label>Date</label><input type="date" id="ntDate" class="input" value="${defDate}" onchange="previewSlotCaution()" /></div>
      <div class="field"><label>Time</label><input type="time" id="ntTime" class="input" value="09:00" onchange="previewSlotCaution()" /></div>
    </div>
    <div id="slotCautionBox" class="notif-banner hidden" style="padding:8px 10px; margin-bottom:10px;"></div>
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
          <option>Physical Fitness</option>
          <option>Mental Fitness</option>
          <option>Social Fitness</option>
          <option>Spiritual Fitness</option>
          <option>Financial Fitness</option>
        </select>
      </div>
    </div>
    <div class="field">
      <label>Notes (Details / Phone / Remarks)</label>
      <input id="ntNotes" class="input" placeholder="Write notes here..." />
    </div>
    <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; font-weight:700; color:#7F1D1D; margin-bottom:12px; cursor:pointer;">
      <input type="checkbox" id="ntAddCal" checked style="width:16px; height:16px;" />
      📅 Also open Google Calendar to set reminder
    </label>
    <button class="btn btn-red" onclick="submitNewTask()">Save Task</button>
  `);
  previewSlotCaution();
}

function previewSlotCaution() {
  const dEl = document.getElementById('ntDate');
  const tEl = document.getElementById('ntTime');
  const box = document.getElementById('slotCautionBox');
  if (!dEl || !tEl || !box) return;
  const msg = checkSlotClash(dEl.value, tEl.value);
  if (msg) {
    box.innerHTML = `<b style="font-size:12px; color:#991B1B;">⚠️ ${msg}</b>`;
    box.classList.remove('hidden');
  } else {
    box.classList.add('hidden');
  }
}

async function submitNewTask() {
  const title = document.getElementById('ntTitle').value.trim();
  if (!title) return;
  const dateVal = document.getElementById('ntDate').value || (state.data && state.data.today) || '';
  const timeVal = document.getElementById('ntTime').value || '09:00';
  const taskType = document.getElementById('ntType').value;
  const pillar = document.getElementById('ntPillar').value;
  const notesVal = document.getElementById('ntNotes').value.trim();
  const addCal = document.getElementById('ntAddCal') && document.getElementById('ntAddCal').checked;

  const cautionMsg = checkSlotClash(dateVal, timeVal);
  if (cautionMsg) {
    const proceed = confirm(`${cautionMsg}\n\nKya aap is slot par task add karna chahte hain?`);
    if (!proceed) return;
  }

  hideModal();
  const tempId = 'TMP_' + Date.now();
  if (state.data && Array.isArray(state.data.tasks)) {
    state.data.tasks.push({
      Log_ID: tempId, User_ID: state.user.user_id, Scheduled_Date: dateVal,
      Task_Type: taskType, Pillar: pillar, Task_Title_EN: title, Task_Title_HI: title,
      Start_Time: timeVal, Status: 'Pending', Planned_Pts: 15, Notes: notesVal
    });
    localStorage.setItem('aaina_cache', JSON.stringify(state.data));
    renderTasks();
    renderScoreAndLeaderboard();
  }

  showToast('Saving task...');
  const res = await apiCall({
    action: 'add_task', user_id: state.user.user_id, title_en: title, title_hi: title,
    scheduled_date: dateVal, start_time: timeVal, task_type: taskType, pillar: pillar, notes: notesVal
  });
  if (res && res.ok && res.log_id && state.data && Array.isArray(state.data.tasks)) {
    const t = state.data.tasks.find(x => x.Log_ID === tempId);
    if (t) t.Log_ID = res.log_id;
    localStorage.setItem('aaina_cache', JSON.stringify(state.data));
    renderTasks();
  }
  if (addCal) {
    syncCalendar('', title, dateVal, timeVal, notesVal);
  }
  refreshFromServer();
}

async function toggleTask(logId, newStatus) {
  const t = (state.data.tasks || []).find(x => x.Log_ID === logId);
  if (t) t.Status = newStatus;
  renderTasks();
  renderScoreAndLeaderboard();
  await apiCall({ action: 'toggle_task', log_id: logId, status: newStatus });
}

async function shiftTask(logId) {
  showToast('Shifted to tomorrow');
  await apiCall({ action: 'shift_task', log_id: logId });
  refreshFromServer();
}

async function deleteTask(logId, taskTitle = 'Reminder') {
  const ok = confirm(`Delete "${taskTitle}" from Aaina?\n\n(Browser link cannot silently delete an event inside Google Calendar—open Google Calendar afterwards if you also want to remove the event there.)`);
  if (!ok) return;
  state.data.tasks = (state.data.tasks || []).filter(x => x.Log_ID !== logId);
  localStorage.setItem('aaina_cache', JSON.stringify(state.data));
  renderTasks();
  renderScoreAndLeaderboard();
  showToast('Deleted in Aaina. Open Google Calendar to remove it there too.');
  await apiCall({ action: 'delete_task', log_id: logId });
}

async function syncCalendar(logId, title, date, startTime, notesText = '') {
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
  const detailStr = notesText
    ? `${notesText} — Aaina (Powered by Umbrella)`
    : 'Reminder from Aaina — Powered by Umbrella';
  const calUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${datesParam}&details=${encodeURIComponent(detailStr)}&ctz=Asia/Kolkata`;

  window.open(calUrl, '_blank');
  showToast('📅 Opening Google Calendar — tap Save');
}

function renderExpenses() {
  const list = state.data.expenses || [];
  let incomeTotal = 0;
  let expenseTotal = 0;

  list.forEach(x => {
    const amt = Number(x.Amount_INR || x.Amount || x.Amount_INR_ || 0) || 0;
    const fType = String(x.Flow_Type || '').toLowerCase();
    if (fType.includes('income') || fType.includes('aana')) incomeTotal += amt;
    else expenseTotal += amt;
  });

  const net = incomeTotal - expenseTotal;
  document.getElementById('totalIncomeBadge').textContent = `₹${incomeTotal.toLocaleString('en-IN')}`;
  document.getElementById('totalSpentBadge').textContent = `₹${expenseTotal.toLocaleString('en-IN')}`;
  document.getElementById('netBalanceBadge').textContent = `${net >= 0 ? '₹' : '-₹'}${Math.abs(net).toLocaleString('en-IN')}`;

  document.getElementById('expensesList').innerHTML = list.slice().reverse().map(x => {
    const amt = Number(x.Amount_INR || x.Amount || 0) || 0;
    const isIn = String(x.Flow_Type || '').toLowerCase().includes('income') || String(x.Flow_Type || '').toLowerCase().includes('aana');
    const party = x.Source_Or_Party ? ` • ${isIn ? 'From' : 'To'}: ${x.Source_Or_Party}` : '';
    const note = x.Notes ? `<div class="task-note">📝 ${x.Notes}</div>` : '';
    return `
      <div class="task-item">
        <div class="task-info">
          <div class="task-name">${x.Description || x.Item || 'Entry'} <span class="cf-badge ${isIn ? 'in' : 'out'}">${isIn ? 'Aana (In)' : 'Jana (Out)'}</span></div>
          <div class="task-meta">${String(x.Date || '').slice(0,10)} • ${x.Category || 'Need'} • ${x.Payment_Mode || 'UPI'}${party}</div>
          ${note}
        </div>
        <strong style="color:${isIn ? '#15803D' : '#B91C1C'};">${isIn ? '+' : '-'}₹${amt.toLocaleString('en-IN')}</strong>
      </div>
    `;
  }).join('') || `<p style="font-size:12.5px; color:#6B7280;">No Aana / Jana entries yet.</p>`;
}

async function handleAddExpense(e) {
  e.preventDefault();
  const payload = {
    action: 'add_expense',
    user_id: state.user.user_id,
    flow_type: document.getElementById('cfFlowType').value,
    amount: Number(document.getElementById('expAmount').value),
    source_or_party: document.getElementById('cfSource').value.trim(),
    category: document.getElementById('expCategory').value,
    description: document.getElementById('expDesc').value.trim(),
    payment_mode: document.getElementById('expMode').value,
    notes: document.getElementById('cfNotes').value.trim()
  };
  e.target.reset();
  showToast('✓ Cashflow entry saved');
  await apiCall(payload);
  refreshFromServer();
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
          <div style="font-size:11px; color:#6B7280;">${m.Rule_Type} ${m.Target_Value} (${m.Unit})</div>
        </div>
        <input type="number" class="metric-input" data-mid="${m.Metric_ID}" value="${m.Today_Actual || 0}" />
      </div>
    `;
  }).join('');
}

async function saveEveningReview() {
  const inputs = Array.from(document.querySelectorAll('#naitikList input[data-mid]'));
  const metrics = inputs.map(i => ({ metric_id: i.dataset.mid, actual: Number(i.value || 0) }));
  showToast('Saving evening review...');
  const res = await apiCall({ action: 'save_evening_metrics', metrics });
  if (res.ok) { showToast('✓ Saved'); refreshFromServer(); }
}

function renderTemplates() {
  const activeIds = new Set((state.data.routine || []).filter(r => r.Is_Active === 'Yes').map(r => r.Template_ID));
  document.getElementById('templatesList').innerHTML = (state.data.templates || []).slice(0, 60).map(t => {
    const on = activeIds.has(t.Template_ID);
    const title = state.lang === 'HI' ? (t.Task_Title_HI || t.Task_Title_EN) : t.Task_Title_EN;
    return `
      <div class="task-item">
        <div class="task-info">
          <div class="task-name">${title}</div>
          <div class="task-meta">${t.Pillar || ''} • ${t.Persona_Style || ''} • ${t.Default_Time || ''}</div>
        </div>
        <button class="btn btn-sm ${on ? 'btn-danger' : 'btn-red'}" onclick="toggleTemplate('${t.Template_ID}', ${!on})">${on ? '−' : '+'}</button>
      </div>
    `;
  }).join('');
}

async function toggleTemplate(tid, isActive) {
  showToast(isActive ? 'Added to routine' : 'Removed from routine');
  await apiCall({ action: 'toggle_template', user_id: state.user.user_id, template_id: tid, is_active: isActive });
  refreshFromServer();
}

function renderScoreAndLeaderboard() {
  const pillars = ['Physical Fitness', 'Mental Fitness', 'Social Fitness', 'Spiritual Fitness', 'Financial Fitness'];
  const tasks = state.data.tasks || [];
  let totPlan = 0, totEarn = 0;

  document.getElementById('pillarBars').innerHTML = pillars.map(p => {
    const pTasks = tasks.filter(t => String(t.Pillar || '').includes(p.split(' ')[0]));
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
          <div style="font-size:13px; font-weight:700;">${x.nickname} <span style="font-weight:400; color:#6B7280;">(${x.city})</span></div>
          <div style="font-size:11px; color:#6B7280;">${x.level} • 🔥 ${x.streak}d • ${x.badge}</div>
        </div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:13px; font-weight:800; color:#7F1D1D;">${x.total_xp} XP</div>
        <div style="font-size:11px; color:#15803D;">${x.weekly_score}%</div>
      </div>
    </div>
  `).join('') || `<p style="font-size:12.5px; color:#6B7280;">Leaderboard syncing...</p>`;
}

function openSettingsModal() {
  openModal(`
    <h3 style="margin-bottom:10px; color:#7F1D1D;">⚙️ Aaina Settings & Tools</h3>
    <p style="font-size:12.5px; margin-bottom:12px;"><b>${state.user.full_name}</b> (${state.user.mobile})</p>

    <button class="btn btn-red" style="margin-bottom:8px;" onclick="openHolisticMatrixModal()">🧬 Health, BMI, Exercise & Day Matrix</button>
    <button class="btn btn-gold-outline" style="margin-bottom:8px;" onclick="openCallShieldModal()">🔇 Focus Call Shield & Forwarding (${state.user.sim_provider || 'Jio'})</button>
    ${state.user.is_admin ? `<button class="btn btn-outline-red" style="margin-bottom:8px;" onclick="openAdminModal()">🛡️ Counsellor / Admin Desk</button>` : ''}
    <button class="btn btn-outline-red" style="margin-bottom:8px;" onclick="triggerInstallApp()">📲 Install Aaina on Device</button>
    <button class="btn btn-danger" onclick="logout()">Logout</button>
  `);
}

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
    <h3 style="margin-bottom:8px; color:#7F1D1D;">🔇 Focus Call Shield (${sim})</h3>
    <p style="font-size:12px; color:#6B7280; margin-bottom:10px;">Desk Number: <b>${desk}</b></p>
    <div class="field">
      <label>Forwarding Mode</label>
      <select id="csMode" class="input">
        <option value="All_Calls">Strict Focus (All Calls)</option>
        <option value="Busy_NoAnswer">Smart Busy (No Answer Only)</option>
      </select>
    </div>
    <div class="row-2">
      <div class="field"><label>Start</label><input type="time" id="csStart" class="input" value="09:30"></div>
      <div class="field"><label>End</label><input type="time" id="csEnd" class="input" value="12:30"></div>
    </div>
    <button class="btn btn-red" style="margin-bottom:8px;" onclick="submitAndDialCallShield()">Submit & Open Dialer</button>
    <button class="btn btn-danger" onclick="stopCallForwarding()">🔊 Stop Forwarding</button>
  `);
}

async function submitAndDialCallShield() {
  const { sim, desk, codes } = getProviderCodes();
  const mode = document.getElementById('csMode').value;
  await apiCall({
    action: 'request_call_shield', user_id: state.user.user_id, mobile: state.user.mobile,
    sim_provider: sim, forwarding_mode: mode, start_time: document.getElementById('csStart').value,
    end_time: document.getElementById('csEnd').value, delivery_pref: 'Evening'
  });
  const raw = (mode === 'All_Calls' ? codes.all : codes.no_answer).replace('<DESK>', desk);
  hideModal();
  window.location.href = 'tel:' + raw.replace(/#/g, '%23');
}

function stopCallForwarding() {
  const { codes } = getProviderCodes();
  window.location.href = 'tel:' + codes.stop.replace(/#/g, '%23');
}

function openAdminModal() {
  openModal(`
    <h3 style="margin-bottom:10px; color:#7F1D1D;">🛡️ Counsellor / Admin Desk</h3>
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
    <div class="field"><label>Call URL (Optional)</label><input id="admUrl" class="input" placeholder="https://meet.google.com/..." /></div>
    <button class="btn btn-red" onclick="sendAdminNotif()">Send to User Portal</button>
  `);
}

async function sendAdminNotif() {
  hideModal();
  showToast('Sending...');
  await apiCall({
    action: 'send_notification', target_user_id: document.getElementById('admTarget').value.trim(),
    sent_by_id: state.user.user_id, sent_by_name: state.user.full_name, sent_by_role: state.user.role,
    type: document.getElementById('admType').value, title_en: document.getElementById('admTitle').value.trim(),
    message_en: document.getElementById('admMsg').value.trim(), action_url: document.getElementById('admUrl').value.trim()
  });
  showToast('✓ Sent');
}

async function markNotifRead(nid) {
  state.data.notifications = (state.data.notifications || []).map(n => n.Notif_ID === nid ? { ...n, Status: 'Read' } : n);
  renderNotifications();
  await apiCall({ action: 'mark_notif_read', notif_id: nid });
}

function saveQuickSankalp() {
  const val = document.getElementById('sankalpQuickInput').value.trim();
  if (!val) return;
  document.getElementById('sankalpQuickInput').value = '';
  openAddTaskModal(val);
}

function startVoiceTask() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { showToast('Voice input not supported'); return; }
  const rec = new SR();
  rec.lang = state.lang === 'HI' ? 'hi-IN' : 'en-IN';
  rec.onresult = (e) => { openAddTaskModal(e.results[0][0].transcript); };
  rec.start();
  showToast('🎤 Listening...');
}

function shareWhatsAppReport() {
  const score = document.getElementById('overallScorePill').textContent;
  const rank = document.getElementById('myRankPill').textContent;
  const text = `*Aaina Holistic Discipline Report*\nName: ${state.user.full_name}\nScore: ${score}\n${rank}\n\n— Powered by Umbrella`;
  window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
}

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
