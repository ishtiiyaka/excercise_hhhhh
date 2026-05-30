/* ===================================================
   APP.JS — Main application controller
   Longevity Fitness — 5 Pillars Protocol
=================================================== */

/* ─── State ─────────────────────────────────────── */
let currentPage       = 'dashboard';
let activeWorkout     = null;   // { template, exercises[], startedAt }
let selectedFeeling   = null;
let currentPeriod     = 7;
let currentLibFilter  = 'all';

/* ─── Init ──────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  setupHamburger();
  setupWorkoutLog();
  setupManualLog();
  setupProgress();
  setupLibrary();
  setupProfile();
  setupModal();
  setupDataManagement();

  navigateTo('today');
  updateGreeting();
  setInterval(updateGreeting, 60000);
});

/* ===================================================
   NAVIGATION
=================================================== */
function setupNavigation() {
  document.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(el.dataset.page);
      // close sidebar on mobile
      document.getElementById('sidebar').classList.remove('open');
    });
  });
}

function navigateTo(page) {
  currentPage = page;

  // Update active page section
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  // Update active nav item
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.page === page);
  });

  // Page-specific renders
  switch (page) {
    case 'today':     renderTodayPage();  break;
    case 'dashboard': renderDashboard(); break;
    case 'plan':      renderPlan();      break;
    case 'workout':   renderQuickStart(); break;
    case 'progress':  renderProgress();  break;
    case 'library':   renderLibrary();   break;
    case 'profile':   renderProfile();   break;
  }
}

/* ===================================================
   HAMBURGER (Mobile)
=================================================== */
function setupHamburger() {
  document.getElementById('hamburgerBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
  // close on outside click
  document.getElementById('mainContent').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });
}

/* ===================================================
   GREETING
=================================================== */
function updateGreeting() {
  const h = new Date().getHours();
  const part = h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';
  const profile = getProfile();
  const name = profile.name ? `, ${profile.name}` : '';
  const el = document.getElementById('dashGreeting');
  if (el) el.textContent = `Good ${part}${name}`;
}

/* ===================================================
   DASHBOARD PAGE
=================================================== */
function renderDashboard() {
  const workouts   = getWorkouts();
  const streak     = getStreak();
  const totalMin   = getTotalMinutes();
  const thisWeek   = getThisWeekWorkouts();

  // Stats
  document.getElementById('dashStreak').textContent   = streak;
  document.getElementById('dashWorkouts').textContent = workouts.length;
  document.getElementById('dashMinutes').textContent  = totalMin;
  document.getElementById('dashThisWeek').textContent = thisWeek.length;
  document.getElementById('streakCount').textContent  = streak;
  document.getElementById('mobileStreakCount').textContent = streak;

  renderWeekGrid();
  renderPillarRings();
  renderTodayRecommendation();
  renderRecentWorkouts();
}

/* ─── Week Grid ──────────────────────────────── */
function renderWeekGrid() {
  const grid = document.getElementById('weekGrid');
  const range = document.getElementById('weekRange');
  if (!grid) return;

  const now = new Date();
  const dayOfWeek = now.getDay(); // 0=Sun
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - dayOfWeek);
  startOfWeek.setHours(0,0,0,0);

  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);

  range.textContent = `${startOfWeek.toLocaleDateString('en',{month:'short',day:'numeric'})} – ${endOfWeek.toLocaleDateString('en',{month:'short',day:'numeric'})}`;

  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  grid.innerHTML = '';

  for (let i = 0; i < 7; i++) {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    const dayWorkouts = getWorkoutsOnDate(dateStr);
    const isToday = dateStr === now.toISOString().split('T')[0];

    const cell = document.createElement('div');
    cell.className = 'day-cell' + (isToday ? ' today' : '') + (dayWorkouts.length ? ' has-workout' : '');
    cell.innerHTML = `
      <div class="day-name">${days[i]}</div>
      <div class="day-date">${d.getDate()}</div>
      <div class="day-pills">
        ${dayWorkouts.slice(0, 3).map(w => `<span class="day-pill" style="background:${getPillarColor(w.pillar)}22;color:${getPillarColor(w.pillar)}">${getPillarIcon(w.pillar)}</span>`).join('')}
      </div>`;
    cell.addEventListener('click', () => navigateTo('workout'));
    grid.appendChild(cell);
  }
}

/* ─── Pillar Rings ───────────────────────────── */
function renderPillarRings() {
  const container = document.getElementById('pillarsRings');
  if (!container) return;

  const weekly = getWeeklyMinutesByPillar();
  const targets = getTargets();
  const pillars = ['strength','zone2','hiit','mobility','balance'];
  const r = 32;
  const circ = 2 * Math.PI * r;

  container.innerHTML = pillars.map(p => {
    const pillar = PILLARS[p];
    let pct, actual, targetStr;

    if (p === 'strength') {
      const sessions = getWeeklyStrengthSessions();
      pct = Math.min(100, Math.round((sessions / targets.strength) * 100));
      actual = `${sessions} / ${targets.strength} sessions`;
    } else {
      const mins = weekly[p];
      pct = Math.min(100, Math.round((mins / targets[p]) * 100));
      actual = `${mins} / ${targets[p]} min`;
    }

    const filled = (pct / 100) * circ;

    return `
      <div class="pillar-ring-item">
        <div class="ring-container">
          <svg class="ring-svg" viewBox="0 0 80 80">
            <circle class="ring-bg" cx="40" cy="40" r="${r}"/>
            <circle class="ring-fill" cx="40" cy="40" r="${r}"
              stroke="${pillar.color}"
              stroke-dasharray="${filled} ${circ}"
              stroke-dashoffset="0"/>
          </svg>
          <span class="ring-pct">${pct}%</span>
        </div>
        <div class="ring-label">${pillar.icon} ${pillar.name.split(' ')[0]}</div>
        <div class="ring-sub">${actual}</div>
      </div>`;
  }).join('');
}

/* ─── Today's Recommendation ─────────────────── */
function renderTodayRecommendation() {
  const container = document.getElementById('todayRecommendation');
  if (!container) return;

  const dayIndex = new Date().getDay(); // 0=Sun
  // Map Sunday(0) to index 6, Mon(1) to 0, etc.
  const programIndex = dayIndex === 0 ? 6 : dayIndex - 1;
  const dayPlan = WEEKLY_PROGRAM[programIndex];

  if (!dayPlan) { container.innerHTML = '<p class="text-muted">Rest day — recover well!</p>'; return; }

  const mainSession = dayPlan.sessions[0];
  const template = QUICK_STARTS.find(q => q.pillar === mainSession.pillar) || QUICK_STARTS[0];

  container.innerHTML = `
    <div class="recommendation-card">
      <div class="rec-icon">${mainSession.icon}</div>
      <div class="rec-content">
        <div class="rec-title">${mainSession.name}</div>
        <div class="rec-desc">${mainSession.description} — ${mainSession.duration} min</div>
        <div class="rec-exercises">
          ${dayPlan.sessions.map(s => `<span class="rec-ex-tag" style="border-color:${s.color};color:${s.color}">${s.icon} ${s.name}</span>`).join('')}
        </div>
        <div class="rec-actions">
          <button class="btn btn-primary btn-sm" onclick="startQuickWorkout('${template.id}')">▶ Start Session</button>
          <button class="btn btn-outline btn-sm" onclick="navigateTo('plan')">View Plan</button>
        </div>
      </div>
    </div>`;
}

/* ─── Recent Workouts ────────────────────────── */
function renderRecentWorkouts() {
  const container = document.getElementById('recentWorkouts');
  if (!container) return;

  const workouts = getWorkouts().slice(0, 5);

  if (!workouts.length) {
    container.innerHTML = emptyState('💪', 'No workouts yet', 'Start your first session above!');
    return;
  }

  const feelingEmoji = ['','😞','😐','🙂','😁','🔥'];

  container.innerHTML = workouts.map(w => `
    <div class="recent-item" onclick="showWorkoutDetail('${w.id}')">
      <div class="recent-icon">${getPillarIcon(w.pillar)}</div>
      <div class="recent-info">
        <div class="recent-title">${w.name || getPillarName(w.pillar)}</div>
        <div class="recent-meta">${formatDate(w.date)} · ${getPillarName(w.pillar)}</div>
      </div>
      <div class="recent-duration">${w.duration || 0} min</div>
      <div class="feeling-icon">${w.feeling ? feelingEmoji[w.feeling] : ''}</div>
    </div>`).join('');
}

/* ===================================================
   TODAY PAGE — Full Day Planner
=================================================== */

/* Active today-session state */
let todaySessionTimers = {};   // { sessionKey: WorkoutTimer-like elapsed }
let todaySessionStates = {};   // { sessionKey: 'idle' | 'running' | 'done' }
let todayStrengthSets  = {};   // { exId: [{weight,reps,done}] }
let todaySelectedFeelings = {}; // { sessionKey: 1-5 }

function renderTodayPage() {
  const now        = new Date();
  const dayIndex   = now.getDay();                  // 0=Sun
  const dayProgram = getWeeklyProgramByDayIndex(dayIndex);

  /* ── Hero card ────────────────────────────── */
  const dayNames  = ['SUN','MON','TUE','WED','THU','FRI','SAT'];
  const dayFulls  = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  document.getElementById('todayDayName').textContent = dayNames[dayIndex];
  document.getElementById('todayDayNum').textContent  = now.getDate();
  document.getElementById('todayPageTitle').textContent = `${dayFulls[dayIndex]}'s Training`;

  if (dayProgram) {
    const primarySession = dayProgram.sessions[0];
    document.getElementById('todayHeroTitle').textContent = primarySession.name;
    document.getElementById('todayHeroDesc').textContent  = primarySession.description;
    document.getElementById('todayPageSubtitle').textContent =
      `${dayProgram.sessions.length} sessions planned · ~${dayProgram.sessions.reduce((s,x)=>s+x.duration,0)} min total`;

    /* Chips */
    document.getElementById('todaySessionChips').innerHTML =
      dayProgram.sessions.map(s => `
        <span class="today-session-chip" style="color:${s.color};border-color:${s.color};background:${s.color}18">
          ${s.icon} ${s.name} <span style="opacity:0.7">${s.duration}m</span>
        </span>`).join('');
  } else {
    document.getElementById('todayHeroTitle').textContent = 'Rest Day';
    document.getElementById('todayHeroDesc').textContent  = 'Active recovery — gentle movement only';
    document.getElementById('todayPageSubtitle').textContent = 'Recovery day';
    document.getElementById('todaySessionChips').innerHTML = '';
  }

  /* ── Session cards ────────────────────────── */
  const container = document.getElementById('todaySessions');
  if (!container) return;
  if (!dayProgram) {
    container.innerHTML = `<div class="card" style="text-align:center;padding:40px">
      <div style="font-size:48px;margin-bottom:12px">🌿</div>
      <h3>Rest & Recover</h3>
      <p style="color:var(--text-secondary);margin-top:6px">Take it easy — your muscles grow during recovery.</p>
    </div>`;
    return;
  }

  container.innerHTML = dayProgram.sessions.map((s, idx) => buildSessionCard(s, idx)).join('');

  /* Attach expand/collapse toggles */
  container.querySelectorAll('.session-card-header').forEach(hdr => {
    hdr.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      hdr.closest('.session-card').classList.toggle('open');
    });
  });

  /* Init session-specific UIs */
  dayProgram.sessions.forEach((s, idx) => {
    const key = `${s.pillar}_${idx}`;
    todaySessionStates[key] = todaySessionStates[key] || 'idle';

    if (s.pillar === 'strength') initStrengthSession(s, idx, key);
    if (s.pillar === 'hiit')     initHIITSession(s, idx, key);
    if (s.pillar === 'zone2')    initZone2Session(s, idx, key);
    if (s.pillar === 'mobility') initMobilitySession(s, idx, key);
    if (s.pillar === 'balance')  initBalanceSession(s, idx, key);
  });

  /* Restore completed state visually */
  dayProgram.sessions.forEach((s, idx) => {
    const key = `${s.pillar}_${idx}`;
    if (todaySessionStates[key] === 'done') {
      const card = document.getElementById(`sessionCard-${idx}`);
      if (card) card.classList.add('completed');
    }
  });
}

/* ── Build a session card shell ─────────────── */
function buildSessionCard(session, idx) {
  const color = session.color || getPillarColor(session.pillar);
  return `
    <div class="session-card" id="sessionCard-${idx}">
      <div class="session-card-header">
        <div class="session-card-left">
          <div class="session-pillar-dot" style="background:${color}"></div>
          <div>
            <div class="session-card-title">${session.icon} ${session.name}</div>
            <div class="session-card-meta">${session.description}</div>
          </div>
        </div>
        <div class="session-card-right">
          <span class="session-duration-badge">${session.duration} min</span>
          <span class="session-card-chevron">▼</span>
          <div class="session-check" id="sessionCheck-${idx}">○</div>
        </div>
      </div>
      <div class="session-card-body" id="sessionBody-${idx}">
        <!-- Filled by JS -->
      </div>
    </div>`;
}

/* ===================================================
   STRENGTH SESSION (Today page)
=================================================== */
function initStrengthSession(session, idx, key) {
  const body = document.getElementById(`sessionBody-${idx}`);
  if (!body) return;

  /* Determine workout variant (A/B) */
  const workout = session.workout === 'AB' ? getFridayWorkout() : (session.workout || 'A');
  const exercises = getExercisesByWorkout(workout);

  /* Init sets state */
  if (!todayStrengthSets[key]) {
    todayStrengthSets[key] = {};
    exercises.forEach(ex => {
      const prog = getExerciseProgression(ex.id);
      todayStrengthSets[key][ex.id] = Array.from({ length: parseInt(ex.sets) || 3 }, () => ({
        weight: prog.weight || ex.defaultWeight || 0,
        reps: '',
        done: false,
      }));
    });
  }

  body.innerHTML = `
    <div class="exercise-tracker" id="exTracker-${idx}"></div>
    <div class="session-footer">
      <div class="session-timer-row">
        <span class="session-elapsed" id="todayElapsed-${idx}">00:00</span>
        <div class="session-timer-controls">
          <button class="btn btn-outline btn-sm" id="todayTimerBtn-${idx}">▶ Start</button>
          <button class="btn btn-ghost btn-sm" onclick="openModal('Workout A/B Info','<p>This session uses Workout <strong>${workout}</strong>. Complete all sets before marking done.</p>')">ℹ️</button>
        </div>
      </div>
      <div class="feeling-section">
        <div class="feeling-label">How do you feel?</div>
        <div class="feeling-row" id="todayFeeling-${idx}">
          ${['😞','😐','🙂','😁','🔥'].map((e,i)=>`<button class="feeling-btn" data-val="${i+1}">${e}</button>`).join('')}
        </div>
      </div>
      <div class="session-notes">
        <textarea class="form-input" id="todayNotes-${idx}" rows="2" placeholder="Session notes..."></textarea>
      </div>
      <button class="btn btn-success btn-full" id="completeStrengthBtn-${idx}">✅ Complete &amp; Save</button>
    </div>`;

  /* Render exercise trackers */
  renderTodayExerciseTracker(idx, key, exercises);

  /* Timer button */
  document.getElementById(`todayTimerBtn-${idx}`).addEventListener('click', () => {
    toggleTodayTimer(key, idx);
  });

  /* Feeling row */
  wireFeelingRow(idx, key);

  /* Complete button */
  document.getElementById(`completeStrengthBtn-${idx}`).addEventListener('click', () => {
    completeTodaySession(key, idx, 'strength', workout);
  });
}

function renderTodayExerciseTracker(idx, key, exercises) {
  const container = document.getElementById(`exTracker-${idx}`);
  if (!container) return;

  container.innerHTML = exercises.map(ex => {
    const prog    = getExerciseProgression(ex.id);
    const history = getWeightLogForExercise(ex.id, 8);
    const sets    = todayStrengthSets[key][ex.id] || [];
    const [lo, hi] = ex.repRange || [8, 10];
    const totalDone = sets.filter(s => s.done).length;
    const pct = Math.round((totalDone / sets.length) * 100);

    /* Weight history mini-bars */
    const histMaxW = Math.max(...history.map(h => h.sets?.reduce((mx,s)=>Math.max(mx,parseFloat(s.weight)||0),0)||0), prog.weight || 1, 1);
    const histBars = history.slice(0,8).reverse().map((h, i) => {
      const w = h.sets?.reduce((mx,s)=>Math.max(mx,parseFloat(s.weight)||0),0)||0;
      const ht = Math.max(8, Math.round((w / histMaxW) * 40));
      return `<div class="weight-history-bar ${i===history.length-1?'latest':''}" style="height:${ht}px" title="${w} kg"></div>`;
    }).join('');

    return `
      <div class="ex-track-item" id="exItem-${idx}-${ex.id}">
        <div class="ex-track-header" onclick="document.getElementById('exItem-${idx}-${ex.id}').classList.toggle('open')">
          <span class="ex-track-icon">${ex.icon}</span>
          <div class="ex-track-info">
            <div class="ex-track-name">${ex.name}</div>
            <div class="ex-track-guide">${ex.sets} sets × ${ex.reps} · Rest ${ex.rest}</div>
          </div>
          <span class="ex-track-weight">${prog.weight > 0 ? prog.weight + ' kg' : 'BW'}</span>
        </div>
        <div class="ex-track-body">
          <div class="progression-bar-wrap">
            <div class="progression-bar-bg"><div class="progression-bar-fill" id="progBar-${idx}-${ex.id}" style="width:${pct}%"></div></div>
            <span class="progression-label" id="progLabel-${idx}-${ex.id}">${totalDone}/${sets.length} sets done</span>
          </div>
          <table class="sets-table">
            <thead><tr><th>Set</th><th>Weight (kg)</th><th>Reps</th><th>Done</th></tr></thead>
            <tbody id="todaySetsBody-${idx}-${ex.id}">
              ${sets.map((set, sIdx) => renderTodaySetRow(idx, ex.id, sIdx, set)).join('')}
            </tbody>
          </table>
          <button class="add-set-btn" onclick="addTodaySet('${key}',${idx},'${ex.id}')">+ Add Set</button>
          ${history.length ? `
          <div class="weight-history">
            <div class="weight-history-title">Weight History</div>
            <div class="weight-history-bars">${histBars}</div>
          </div>` : ''}
          <div style="margin-top:8px">
            <button class="btn btn-ghost btn-sm" onclick="showExerciseModal('${ex.id}')">📖 Instructions</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function renderTodaySetRow(idx, exId, sIdx, set) {
  return `
    <tr id="todaySetRow-${idx}-${exId}-${sIdx}">
      <td>${sIdx + 1}</td>
      <td><input type="number" placeholder="kg" value="${set.weight||''}" oninput="updateTodaySet('${idx}','${exId}',${sIdx},'weight',this.value)"/></td>
      <td><input type="number" placeholder="reps" value="${set.reps||''}" oninput="updateTodaySet('${idx}','${exId}',${sIdx},'reps',this.value)"/></td>
      <td><button class="set-done-btn ${set.done?'done':''}" onclick="toggleTodaySetDone('${idx}','${exId}',${sIdx})">${set.done?'✓':'○'}</button></td>
    </tr>`;
}

function updateTodaySet(idx, exId, sIdx, field, value) {
  const key = getSessionKey(idx);
  if (todayStrengthSets[key] && todayStrengthSets[key][exId]) {
    todayStrengthSets[key][exId][sIdx][field] = value;
  }
}

function toggleTodaySetDone(idx, exId, sIdx) {
  const key = getSessionKey(idx);
  if (!todayStrengthSets[key] || !todayStrengthSets[key][exId]) return;
  const set = todayStrengthSets[key][exId][sIdx];
  set.done = !set.done;

  /* Update row button */
  const btn = document.querySelector(`#todaySetRow-${idx}-${exId}-${sIdx} .set-done-btn`);
  if (btn) {
    btn.classList.toggle('done', set.done);
    btn.textContent = set.done ? '✓' : '○';
  }

  /* Update progress bar */
  const sets = todayStrengthSets[key][exId];
  const done = sets.filter(s => s.done).length;
  const pct  = Math.round((done / sets.length) * 100);
  const bar   = document.getElementById(`progBar-${idx}-${exId}`);
  const label = document.getElementById(`progLabel-${idx}-${exId}`);
  if (bar)   bar.style.width   = pct + '%';
  if (label) label.textContent = `${done}/${sets.length} sets done`;

  /* Auto-launch rest timer when a set is completed */
  if (set.done) {
    const ex = getExerciseById(exId);
    const restSecs = ex ? parseRestSeconds(ex.rest) : 120;
    const nextSetNum = sIdx + 2;
    launchRestTimer(restSecs, `Next: Set ${nextSetNum <= sets.length ? nextSetNum : '—'}`);
  }
}

function parseRestSeconds(restStr) {
  if (!restStr) return 120;
  const m = restStr.match(/(\d+)/);
  if (!m) return 120;
  const n = parseInt(m[1]);
  return restStr.toLowerCase().includes('min') ? n * 60 : n;
}

function addTodaySet(key, idx, exId) {
  if (!todayStrengthSets[key] || !todayStrengthSets[key][exId]) return;
  const sets = todayStrengthSets[key][exId];
  sets.push({ weight: sets[sets.length-1]?.weight || '', reps: '', done: false });
  const tbody = document.getElementById(`todaySetsBody-${idx}-${exId}`);
  if (tbody) {
    const sIdx = sets.length - 1;
    tbody.insertAdjacentHTML('beforeend', renderTodaySetRow(idx, exId, sIdx, sets[sIdx]));
  }
}

function getSessionKey(idx) {
  /* Reverse-lookup key from card index */
  return Object.keys(todayStrengthSets).find(k => k.endsWith(`_${idx}`)) ||
    Object.keys(todaySessionStates).find(k => k.endsWith(`_${idx}`)) || `strength_${idx}`;
}

/* ── Rest Timer overlay ──────────────────────── */
let _restCurrentRemaining = 0;   // track locally since RestTimer doesn't expose .remaining

function launchRestTimer(secs, nextLabel) {
  const overlay  = document.getElementById('restTimerOverlay');
  const countEl  = document.getElementById('restTimerCount');
  const nextEl   = document.getElementById('restTimerNext');
  const ringFill = document.getElementById('restRingFill');
  const circ     = 2 * Math.PI * 52;

  if (!overlay) return;

  /* Stop any existing timer first */
  RestTimer.stop();
  _restCurrentRemaining = secs;

  overlay.style.display = 'flex';
  if (nextEl) nextEl.textContent = nextLabel || '';

  const startTimer = (seconds) => {
    _restCurrentRemaining = seconds;
    RestTimer.start(
      seconds,
      (rem, tot) => {
        _restCurrentRemaining = rem;
        updateRestTimerUI(rem, tot, countEl, ringFill, circ);
      },
      () => {
        overlay.style.display = 'none';
        showToast('✅ Rest complete — next set!', 'success');
      }
    );
  };

  document.getElementById('restSkipBtn').onclick = () => {
    RestTimer.skip();
    overlay.style.display = 'none';
  };

  document.getElementById('restAddBtn').onclick = () => {
    RestTimer.stop();
    startTimer(_restCurrentRemaining + 30);
  };

  startTimer(secs);
}

function updateRestTimerUI(rem, tot, countEl, ringFill, circ) {
  if (countEl) countEl.textContent = RestTimer.formatTime(Math.max(0, rem));
  if (ringFill) {
    const progress = tot > 0 ? (tot - Math.max(0, rem)) / tot : 0;
    const filled   = progress * circ;
    ringFill.setAttribute('stroke-dasharray', `${filled.toFixed(2)} ${circ.toFixed(2)}`);
  }
}

/* ── Today session timer ─────────────────────── */
const TodayTimers = {};  // { key: { startTime, elapsed, intervalId, running } }

function toggleTodayTimer(key, idx) {
  if (!TodayTimers[key]) {
    TodayTimers[key] = { startTime: null, elapsed: 0, intervalId: null, running: false };
  }
  const t   = TodayTimers[key];
  const btn = document.getElementById(`todayTimerBtn-${idx}`);
  const el  = document.getElementById(`todayElapsed-${idx}`);

  if (!t.running) {
    t.startTime = Date.now();
    t.running   = true;
    if (btn) btn.textContent = '⏸ Pause';
    t.intervalId = setInterval(() => {
      const secs = Math.floor((t.elapsed + Date.now() - t.startTime) / 1000);
      if (el) el.textContent = WorkoutTimer.formatTime(secs);
    }, 500);
  } else {
    t.elapsed += Date.now() - t.startTime;
    t.running  = false;
    clearInterval(t.intervalId);
    if (btn) btn.textContent = '▶ Resume';
  }
}

function getTodayElapsedMinutes(key) {
  const t = TodayTimers[key];
  if (!t) return 0;
  const total = t.elapsed + (t.running ? Date.now() - t.startTime : 0);
  return Math.round(total / 60000);
}

/* ===================================================
   HIIT SESSION (Today page)
=================================================== */
function initHIITSession(session, idx, key) {
  const body = document.getElementById(`sessionBody-${idx}`);
  if (!body) return;

  const phases = NORWEGIAN_4X4_PHASES;
  const totalSecs = phases.reduce((s, p) => s + p.duration, 0);

  body.innerHTML = `
    <div class="interval-timer-container" id="hiitTimer-${idx}">
      <div class="interval-phases-track" id="hiitTrack-${idx}">
        ${phases.map((p,i) => `
          <div class="interval-phase-seg ${p.type}" id="hiitSeg-${idx}-${i}"
               style="flex:${p.duration}"
               title="${p.name} (${IntervalTimer.formatTime(p.duration)})"></div>`).join('')}
      </div>
      <div class="interval-main">
        <div class="interval-phase-name" id="hiitPhaseName-${idx}">Ready</div>
        <div class="interval-phase-icon" id="hiitPhaseIcon-${idx}">⏱️</div>
        <div class="interval-time warmup" id="hiitTime-${idx}">${IntervalTimer.formatTime(phases[0].duration)}</div>
        <div class="interval-instruction" id="hiitInstruction-${idx}">Press Start to begin the Norwegian 4x4 protocol</div>
        <div class="interval-progress-text" id="hiitProgress-${idx}">0 / ${WorkoutTimer.formatTime(totalSecs)}</div>
        <div class="interval-controls">
          <button class="btn btn-primary btn-sm" id="hiitStartBtn-${idx}">▶ Start</button>
          <button class="btn btn-ghost btn-sm" id="hiitSkipBtn-${idx}">⏭ Skip Phase</button>
        </div>
      </div>
      <div class="interval-phase-list" id="hiitPhaseList-${idx}">
        ${phases.map((p,i)=>`
          <div class="interval-phase-item" id="hiitPhaseItem-${idx}-${i}">
            <div class="interval-phase-item-name">${p.icon} ${p.name}</div>
            <div class="interval-phase-item-dur">${IntervalTimer.formatTime(p.duration)}</div>
          </div>`).join('')}
      </div>
    </div>
    <div class="session-footer">
      <div class="feeling-section">
        <div class="feeling-label">How do you feel?</div>
        <div class="feeling-row" id="todayFeeling-${idx}">
          ${['😞','😐','🙂','😁','🔥'].map((e,i)=>`<button class="feeling-btn" data-val="${i+1}">${e}</button>`).join('')}
        </div>
      </div>
      <textarea class="form-input" id="todayNotes-${idx}" rows="2" placeholder="Session notes..."></textarea>
      <button class="btn btn-success btn-full" onclick="completeTodaySession('${key}',${idx},'hiit',null)">✅ Complete &amp; Save</button>
    </div>`;

  wireHIITTimer(idx, key, phases, totalSecs);
  wireFeelingRow(idx, key);
}

function wireHIITTimer(idx, key, phases, totalSecs) {
  let timerRunning = false;

  document.getElementById(`hiitStartBtn-${idx}`).addEventListener('click', () => {
    if (!timerRunning) {
      timerRunning = true;
      document.getElementById(`hiitStartBtn-${idx}`).textContent = '⏸ Pause';
      IntervalTimer.start(phases, {
        onPhaseChange(phase, phaseIdx, total) {
          const timeEl   = document.getElementById(`hiitTime-${idx}`);
          const nameEl   = document.getElementById(`hiitPhaseName-${idx}`);
          const iconEl   = document.getElementById(`hiitPhaseIcon-${idx}`);
          const instrEl  = document.getElementById(`hiitInstruction-${idx}`);
          if (nameEl)  nameEl.textContent  = phase.name;
          if (iconEl)  iconEl.textContent  = phase.icon;
          if (instrEl) instrEl.textContent = phase.instruction;
          if (timeEl) {
            timeEl.className = `interval-time ${phase.type}`;
            if (phase.type === 'work') timeEl.classList.add('pulse');
            else timeEl.classList.remove('pulse');
          }
          /* Segment states */
          phases.forEach((_, i) => {
            const seg  = document.getElementById(`hiitSeg-${idx}-${i}`);
            const item = document.getElementById(`hiitPhaseItem-${idx}-${i}`);
            if (!seg) return;
            seg.classList.remove('active','done');
            item?.classList.remove('active','done');
            if (i < phaseIdx)  { seg.classList.add('done');   item?.classList.add('done'); }
            if (i === phaseIdx){ seg.classList.add('active');  item?.classList.add('active'); }
          });
        },
        onTick(rem, total, phaseIdx) {
          const timeEl = document.getElementById(`hiitTime-${idx}`);
          const progEl = document.getElementById(`hiitProgress-${idx}`);
          if (timeEl) timeEl.textContent = IntervalTimer.formatTime(rem);
          const elapsed = IntervalTimer.getTotalElapsed();
          if (progEl) progEl.textContent = `${IntervalTimer.formatTime(elapsed)} / ${IntervalTimer.formatTime(IntervalTimer.getTotalDuration())}`;
        },
        onComplete() {
          showToast('🎉 Norwegian 4x4 Complete!', 'success');
          timerRunning = false;
          document.getElementById(`hiitStartBtn-${idx}`).textContent = '▶ Restart';
        }
      });
    } else {
      const nowRunning = IntervalTimer.toggle();
      timerRunning = !IntervalTimer.paused;
      document.getElementById(`hiitStartBtn-${idx}`).textContent = IntervalTimer.paused ? '▶ Resume' : '⏸ Pause';
    }
  });

  document.getElementById(`hiitSkipBtn-${idx}`).addEventListener('click', () => {
    if (IntervalTimer.running) IntervalTimer.skipPhase();
  });
}

/* ===================================================
   ZONE 2 SESSION (Today page)
=================================================== */
function initZone2Session(session, idx, key) {
  const body = document.getElementById(`sessionBody-${idx}`);
  if (!body) return;

  const exercises = getExercisesByPillar('zone2');
  body.innerHTML = `
    <div class="zone2-session-card">
      <div class="zone2-target-row">
        <div class="zone2-target-item">
          <div class="zone2-target-label">Duration</div>
          <div class="zone2-target-val">${session.duration} min</div>
        </div>
        <div class="zone2-target-item">
          <div class="zone2-target-label">Target HR</div>
          <div class="zone2-target-val">115–130 BPM</div>
        </div>
        <div class="zone2-target-item">
          <div class="zone2-target-label">Intensity</div>
          <div class="zone2-target-val">Zone 2</div>
        </div>
      </div>
      <div class="zone2-talk-test">
        <strong>🗣 Talk Test:</strong> You should be able to speak in <em>full sentences</em> with slight effort. If you're gasping — slow down immediately.
      </div>
      <div style="margin-bottom:12px">
        <div class="form-label">Choose modality</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px" id="z2modality-${idx}">
          ${exercises.map(ex=>`
            <button class="btn btn-outline btn-sm z2-mod-btn" data-exid="${ex.id}"
              onclick="selectZ2Modality(${idx},'${ex.id}',this)">
              ${ex.icon} ${ex.name}
            </button>`).join('')}
        </div>
      </div>
    </div>
    <div class="session-footer">
      <div class="session-timer-row">
        <span class="session-elapsed" id="todayElapsed-${idx}">00:00</span>
        <div class="session-timer-controls">
          <button class="btn btn-outline btn-sm" id="todayTimerBtn-${idx}">▶ Start</button>
        </div>
      </div>
      <div class="feeling-section">
        <div class="feeling-label">How do you feel?</div>
        <div class="feeling-row" id="todayFeeling-${idx}">
          ${['😞','😐','🙂','😁','🔥'].map((e,i)=>`<button class="feeling-btn" data-val="${i+1}">${e}</button>`).join('')}
        </div>
      </div>
      <textarea class="form-input" id="todayNotes-${idx}" rows="2" placeholder="Notes..."></textarea>
      <button class="btn btn-success btn-full" onclick="completeTodaySession('${key}',${idx},'zone2',null)">✅ Complete &amp; Save</button>
    </div>`;

  document.getElementById(`todayTimerBtn-${idx}`).addEventListener('click', () => toggleTodayTimer(key, idx));
  wireFeelingRow(idx, key);
}

window.selectZ2Modality = function(idx, exId, btn) {
  document.querySelectorAll(`#z2modality-${idx} .z2-mod-btn`).forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  showExerciseModal(exId);
};

/* ===================================================
   MOBILITY SESSION (Today page)
=================================================== */
function initMobilitySession(session, idx, key) {
  const body = document.getElementById(`sessionBody-${idx}`);
  if (!body) return;

  const allPhases  = MOBILITY_PHASES;
  const allExIds   = allPhases.flatMap(p => p.exercises);
  const allEx      = allExIds.map(id => getExerciseById(id)).filter(Boolean);

  body.innerHTML = `
    <div class="mobility-phase-indicator" id="mobPhases-${idx}">
      ${allPhases.map((p,i)=>`
        <div class="mob-phase-tab" id="mobTab-${idx}-${i}">Phase ${p.phase}<br><small>${p.name}</small></div>`).join('')}
    </div>
    <div id="mobExList-${idx}" style="margin-bottom:12px">
      ${allEx.map(ex=>`
        <div class="mob-exercise-item" id="mobEx-${idx}-${ex.id}">
          <span class="mob-ex-icon">${ex.icon}</span>
          <div class="mob-ex-info">
            <div class="mob-ex-name">${ex.name}</div>
            <div class="mob-ex-dur">${ex.reps}</div>
          </div>
          <span class="mob-ex-check" id="mobCheck-${idx}-${ex.id}">○</span>
        </div>`).join('')}
    </div>
    <div class="session-footer">
      <div class="session-timer-row">
        <span class="session-elapsed" id="todayElapsed-${idx}">00:00</span>
        <div class="session-timer-controls">
          <button class="btn btn-outline btn-sm" id="todayTimerBtn-${idx}">▶ Start</button>
        </div>
      </div>
      <div class="feeling-section">
        <div class="feeling-label">How do you feel?</div>
        <div class="feeling-row" id="todayFeeling-${idx}">
          ${['😞','😐','🙂','😁','🔥'].map((e,i)=>`<button class="feeling-btn" data-val="${i+1}">${e}</button>`).join('')}
        </div>
      </div>
      <textarea class="form-input" id="todayNotes-${idx}" rows="2" placeholder="Notes..."></textarea>
      <button class="btn btn-success btn-full" onclick="completeTodaySession('${key}',${idx},'mobility',null)">✅ Complete &amp; Save</button>
    </div>`;

  /* Click exercise items to toggle done */
  allEx.forEach(ex => {
    const item  = document.getElementById(`mobEx-${idx}-${ex.id}`);
    const check = document.getElementById(`mobCheck-${idx}-${ex.id}`);
    if (!item) return;
    item.addEventListener('click', () => {
      const isDone = item.classList.toggle('done');
      if (check) check.textContent = isDone ? '✓' : '○';
    });
  });

  /* Highlight phases based on elapsed */
  document.getElementById(`todayTimerBtn-${idx}`).addEventListener('click', () => {
    toggleTodayTimer(key, idx);
    updateMobilityPhase(idx);
  });

  setInterval(() => updateMobilityPhase(idx), 5000);
  wireFeelingRow(idx, key);
}

function updateMobilityPhase(idx) {
  const key = getSessionKey(idx);
  const t   = TodayTimers[key];
  if (!t) return;
  const elapsed = Math.floor((t.elapsed + (t.running ? Date.now() - t.startTime : 0)) / 1000);
  let cumulative = 0;
  MOBILITY_PHASES.forEach((p, i) => {
    const tab = document.getElementById(`mobTab-${idx}-${i}`);
    if (!tab) return;
    const phaseEnd = cumulative + p.duration;
    tab.classList.remove('active','done');
    if (elapsed >= phaseEnd)       tab.classList.add('done');
    else if (elapsed >= cumulative) tab.classList.add('active');
    cumulative = phaseEnd;
  });
}

/* ===================================================
   BALANCE SESSION (Today page)
=================================================== */
function initBalanceSession(session, idx, key) {
  const body = document.getElementById(`sessionBody-${idx}`);
  if (!body) return;

  const drills = getExercisesByPillar('balance');

  body.innerHTML = `
    <div class="balance-drill-list">
      ${drills.map(ex=>`
        <div class="balance-drill-item" id="balDrill-${idx}-${ex.id}">
          <span class="balance-drill-icon">${ex.icon}</span>
          <div class="balance-drill-info">
            <div class="balance-drill-name">${ex.name}</div>
            <div class="balance-drill-desc">${ex.description.slice(0,80)}…</div>
          </div>
          <span class="balance-drill-time">${ex.reps}</span>
          <button class="set-done-btn" onclick="toggleBalanceDrill(this,'${idx}','${ex.id}')">○</button>
        </div>`).join('')}
    </div>
    <div class="session-footer">
      <div class="session-timer-row">
        <span class="session-elapsed" id="todayElapsed-${idx}">00:00</span>
        <div class="session-timer-controls">
          <button class="btn btn-outline btn-sm" id="todayTimerBtn-${idx}">▶ Start</button>
        </div>
      </div>
      <div class="feeling-section">
        <div class="feeling-label">How do you feel?</div>
        <div class="feeling-row" id="todayFeeling-${idx}">
          ${['😞','😐','🙂','😁','🔥'].map((e,i)=>`<button class="feeling-btn" data-val="${i+1}">${e}</button>`).join('')}
        </div>
      </div>
      <textarea class="form-input" id="todayNotes-${idx}" rows="2" placeholder="Notes..."></textarea>
      <button class="btn btn-success btn-full" onclick="completeTodaySession('${key}',${idx},'balance',null)">✅ Complete &amp; Save</button>
    </div>`;

  document.getElementById(`todayTimerBtn-${idx}`).addEventListener('click', () => toggleTodayTimer(key, idx));
  wireFeelingRow(idx, key);
}

window.toggleBalanceDrill = function(btn, idx, exId) {
  const isDone = btn.classList.toggle('done');
  btn.textContent = isDone ? '✓' : '○';
  const item = document.getElementById(`balDrill-${idx}-${exId}`);
  if (item) item.style.opacity = isDone ? '0.6' : '1';
};

/* ── Shared: feeling row wiring ──────────────── */
function wireFeelingRow(idx, key) {
  const row = document.getElementById(`todayFeeling-${idx}`);
  if (!row) return;
  row.querySelectorAll('.feeling-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      todaySelectedFeelings[key] = parseInt(btn.dataset.val);
      row.querySelectorAll('.feeling-btn').forEach(b => b.classList.toggle('selected', b === btn));
    });
  });
}

/* ── Complete & Save a Today session ────────── */
function completeTodaySession(key, idx, pillar, workout) {
  /* Stop timer */
  const t = TodayTimers[key];
  if (t && t.running) {
    t.elapsed += Date.now() - t.startTime;
    t.running  = false;
    clearInterval(t.intervalId);
  }

  const duration  = getTodayElapsedMinutes(key);
  const feeling   = todaySelectedFeelings[key] || null;
  const notes     = (document.getElementById(`todayNotes-${idx}`) || {}).value || '';
  const exercises = [];

  /* Gather strength set data */
  if (pillar === 'strength' && todayStrengthSets[key]) {
    for (const [exId, sets] of Object.entries(todayStrengthSets[key])) {
      const ex = getExerciseById(exId);
      if (!ex) continue;
      exercises.push({ id: exId, name: ex.name, sets });
      /* Advance double progression */
      const completedReps = sets.filter(s=>s.done).map(s=>parseInt(s.reps)||0);
      if (completedReps.length) {
        const result = advanceProgression(exId, completedReps);
        if (result && result.advanced) showToast(`💪 ${ex.name}: ${result.message}`, 'success');
        /* Also save weight log entry */
        saveWeightLogEntry({ date: new Date().toISOString().split('T')[0], exerciseId: exId, exerciseName: ex.name, sets });
      }
    }
    /* Toggle Friday workout if applicable */
    if (workout === 'AB') toggleFridayWorkout();
  }

  const wo = {
    id: Date.now().toString(),
    date: new Date().toISOString().split('T')[0],
    pillar,
    name: pillar === 'strength' && workout ? `Strength ${workout}` : getPillarName(pillar) + ' Session',
    duration: duration || getWeeklyProgramByDayIndex(new Date().getDay())?.sessions?.find(s=>s.pillar===pillar)?.duration || 30,
    feeling,
    notes,
    exercises,
  };

  saveWorkout(wo);
  showToast(`✅ ${wo.name} saved!`, 'success');

  /* Mark card done */
  todaySessionStates[key] = 'done';
  const card  = document.getElementById(`sessionCard-${idx}`);
  const check = document.getElementById(`sessionCheck-${idx}`);
  if (card)  card.classList.add('completed');
  if (check) { check.textContent = '✓'; check.style.background = 'var(--accent3)'; check.style.borderColor = 'var(--accent3)'; check.style.color = '#000'; }

  renderDashboard();
}

/* ===================================================
   PLAN PAGE
=================================================== */
function renderPlan() {
  renderPlanPillars();
  renderWeeklyProgram();
}

function renderPlanPillars() {
  const container = document.getElementById('planPillars');
  if (!container) return;

  const pillarList = Object.values(PILLARS);
  container.innerHTML = pillarList.map((p, i) => {
    const exercises = getExercisesByPillar(p.id);
    return `
      <div class="pillar-card" id="pillarCard-${p.id}">
        <div class="pillar-header" onclick="togglePillar('${p.id}')">
          <div class="pillar-num" style="background:${p.color}22;color:${p.color}">${i+1}</div>
          <div class="pillar-header-info">
            <h3>${p.icon} ${p.name}</h3>
            <p>${p.description}</p>
          </div>
          <span class="pillar-chevron">▼</span>
        </div>
        <div class="pillar-body">
          <div class="pillar-science">
            <h4>🔬 The Science</h4>
            <p>${p.science}</p>
          </div>
          <ul style="margin-bottom:16px;padding-left:0;list-style:none;display:flex;flex-direction:column;gap:4px;">
            ${p.keyPoints.map(kp => `<li style="font-size:13px;color:var(--text-secondary);padding:6px 12px;background:var(--bg-base);border-radius:6px;border:1px solid var(--border)">✓ ${kp}</li>`).join('')}
          </ul>
          <div class="exercises-grid">
            ${exercises.map(ex => `
              <div class="exercise-card" onclick="showExerciseModal('${ex.id}')">
                <div class="exercise-card-icon">${ex.icon}</div>
                <div class="exercise-card-name">${ex.name}</div>
                <div class="exercise-card-sets">${ex.sets} sets × ${ex.reps}</div>
                <div class="exercise-card-muscles">
                  ${ex.muscles.slice(0,3).map(m => `<span class="muscle-tag">${m}</span>`).join('')}
                </div>
              </div>`).join('')}
          </div>
        </div>
      </div>`;
  }).join('');
}

function togglePillar(id) {
  document.getElementById('pillarCard-' + id).classList.toggle('open');
}

function renderWeeklyProgram() {
  const container = document.getElementById('weeklyProgram');
  if (!container) return;

  container.innerHTML = WEEKLY_PROGRAM.map(day => `
    <div class="program-day">
      <div class="program-day-header" style="background:var(--bg-card)">${day.day}</div>
      <div class="program-day-body">
        ${day.sessions.map(s => `
          <div class="program-session" style="background:${s.color}22;color:${s.color}">
            ${s.icon} ${s.name}<br>
            <span style="opacity:0.7;font-size:10px">${s.duration}min</span>
          </div>`).join('')}
      </div>
    </div>`).join('');
}

/* ===================================================
   WORKOUT LOG PAGE
=================================================== */
function setupWorkoutLog() {
  // Timer toggle
  document.getElementById('timerToggle').addEventListener('click', () => {
    const running = WorkoutTimer.toggle();
    document.getElementById('timerToggle').textContent = running ? '⏸ Pause' : '▶ Resume';
  });

  // End workout
  document.getElementById('endWorkoutBtn').addEventListener('click', endWorkoutSession);

  // Save workout
  document.getElementById('saveWorkoutBtn').addEventListener('click', saveWorkoutSession);

  // Add custom exercise
  document.getElementById('addCustomExercise').addEventListener('click', () => {
    const input = document.getElementById('customExerciseInput');
    const name = input.value.trim();
    if (!name) return;
    addExerciseToSession({ id: 'custom_' + Date.now(), name, icon: '🏃', pillar: activeWorkout?.template?.pillar || 'strength', sets: '3', reps: '10', muscles: [] });
    input.value = '';
  });

  // Feeling rating
  document.getElementById('feelingRating').addEventListener('click', e => {
    const btn = e.target.closest('.rating-btn');
    if (!btn) return;
    selectedFeeling = parseInt(btn.dataset.val);
    document.querySelectorAll('.rating-btn').forEach(b => b.classList.toggle('selected', b === btn));
  });

  // Manual log toggle
  document.getElementById('toggleManualLog').addEventListener('click', () => {
    const body = document.getElementById('manualLogBody');
    const btn  = document.getElementById('toggleManualLog');
    const open = body.style.display === 'none' || body.style.display === '';
    body.style.display = open ? 'block' : 'none';
    btn.textContent = open ? 'Collapse' : 'Expand';
  });
}

/* ─── Quick Start ────────────────────────────── */
function renderQuickStart() {
  const grid = document.getElementById('quickStartGrid');
  if (!grid) return;

  grid.innerHTML = QUICK_STARTS.map(qs => `
    <div class="quick-card" onclick="startQuickWorkout('${qs.id}')">
      <div class="quick-card-icon">${qs.icon}</div>
      <div class="quick-card-name">${qs.name}</div>
      <div class="quick-card-duration">~${qs.duration} min</div>
      <div style="margin-top:6px"><span class="pillar-badge ${getPillarBadgeClass(qs.pillar)}">${getPillarName(qs.pillar)}</span></div>
    </div>`).join('');
}

function startQuickWorkout(templateId) {
  const template = QUICK_STARTS.find(q => q.id === templateId);
  if (!template) return;

  // Navigate to workout page
  navigateTo('workout');

  activeWorkout = {
    template,
    exercises: template.exercises.map(exId => {
      const ex = getExerciseById(exId);
      return ex ? { ...ex, sets: [{ weight: '', reps: '', done: false }] } : null;
    }).filter(Boolean),
    startedAt: new Date().toISOString(),
  };

  selectedFeeling = null;

  document.getElementById('sessionTitle').textContent = template.name;
  document.getElementById('sessionPillarBadge').className = `pillar-badge ${getPillarBadgeClass(template.pillar)}`;
  document.getElementById('sessionPillarBadge').textContent = getPillarName(template.pillar);
  document.getElementById('sessionNotes').value = '';
  document.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('selected'));

  document.getElementById('quickStartCard').style.display = 'none';
  document.getElementById('activeWorkoutCard').style.display = 'block';
  document.getElementById('manualLogCard').style.display = 'none';

  renderExerciseSession();

  WorkoutTimer.reset();
  WorkoutTimer.start(secs => {
    document.getElementById('timerDisplay').textContent = WorkoutTimer.formatTime(secs);
  });
  document.getElementById('timerToggle').textContent = '⏸ Pause';
}

function renderExerciseSession() {
  const container = document.getElementById('exerciseSession');
  if (!container || !activeWorkout) return;

  container.innerHTML = activeWorkout.exercises.map((ex, exIdx) => `
    <div class="session-exercise" id="sessionEx-${exIdx}">
      <div class="session-exercise-header">
        <div>
          <span class="session-exercise-name">${ex.icon} ${ex.name}</span>
          <span class="session-exercise-guide" style="margin-left:8px">${ex.sets} × ${ex.reps}</span>
        </div>
        <button class="btn btn-ghost btn-sm" onclick="showExerciseModal('${ex.id}')">Info</button>
      </div>
      <table class="sets-table">
        <thead>
          <tr>
            <th>Set</th>
            <th>Weight (kg)</th>
            <th>Reps</th>
            <th>Done</th>
          </tr>
        </thead>
        <tbody id="setsBody-${exIdx}">
          ${ex.sets.map((set, sIdx) => renderSetRow(exIdx, sIdx, set)).join('')}
        </tbody>
      </table>
      <button class="add-set-btn" onclick="addSetToExercise(${exIdx})">+ Add Set</button>
    </div>`).join('');
}

function renderSetRow(exIdx, sIdx, set) {
  return `
    <tr id="setRow-${exIdx}-${sIdx}">
      <td>${sIdx + 1}</td>
      <td><input type="number" placeholder="kg" value="${set.weight}" oninput="updateSet(${exIdx},${sIdx},'weight',this.value)"/></td>
      <td><input type="number" placeholder="reps" value="${set.reps}" oninput="updateSet(${exIdx},${sIdx},'reps',this.value)"/></td>
      <td><button class="set-done-btn ${set.done ? 'done' : ''}" onclick="toggleSetDone(${exIdx},${sIdx})">${set.done ? '✓' : '○'}</button></td>
    </tr>`;
}

function updateSet(exIdx, sIdx, field, value) {
  if (!activeWorkout) return;
  activeWorkout.exercises[exIdx].sets[sIdx][field] = value;
}

function toggleSetDone(exIdx, sIdx) {
  if (!activeWorkout) return;
  const set = activeWorkout.exercises[exIdx].sets[sIdx];
  set.done = !set.done;
  const row = document.getElementById(`setRow-${exIdx}-${sIdx}`);
  if (row) {
    const btn = row.querySelector('.set-done-btn');
    btn.classList.toggle('done', set.done);
    btn.textContent = set.done ? '✓' : '○';
  }
}

function addSetToExercise(exIdx) {
  if (!activeWorkout) return;
  const ex = activeWorkout.exercises[exIdx];
  ex.sets.push({ weight: '', reps: '', done: false });
  const tbody = document.getElementById(`setsBody-${exIdx}`);
  const sIdx = ex.sets.length - 1;
  tbody.insertAdjacentHTML('beforeend', renderSetRow(exIdx, sIdx, ex.sets[sIdx]));
}

function addExerciseToSession(ex) {
  if (!activeWorkout) return;
  activeWorkout.exercises.push({ ...ex, sets: [{ weight: '', reps: '', done: false }] });
  renderExerciseSession();
}

function endWorkoutSession() {
  WorkoutTimer.pause();
  document.getElementById('quickStartCard').style.display = 'block';
  document.getElementById('activeWorkoutCard').style.display = 'none';
  document.getElementById('manualLogCard').style.display = 'block';
  WorkoutTimer.reset();
  activeWorkout = null;
  selectedFeeling = null;
  document.getElementById('timerDisplay').textContent = '00:00';
}

function saveWorkoutSession() {
  if (!activeWorkout) return;

  const duration = WorkoutTimer.getMinutes() || activeWorkout.template.duration;
  const workout = {
    id: Date.now().toString(),
    date: new Date().toISOString().split('T')[0],
    pillar: activeWorkout.template.pillar,
    name: activeWorkout.template.name,
    duration,
    feeling: selectedFeeling,
    notes: document.getElementById('sessionNotes').value.trim(),
    exercises: activeWorkout.exercises.map(ex => ({
      id: ex.id,
      name: ex.name,
      sets: ex.sets,
    })),
  };

  saveWorkout(workout);
  showToast('✅ Workout saved!', 'success');
  endWorkoutSession();
  renderDashboard();
}

/* ─── Manual Log ─────────────────────────────── */
function setupManualLog() {
  // Set today's date as default
  const dateInput = document.getElementById('manualDate');
  if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];

  document.getElementById('saveManualLog').addEventListener('click', () => {
    const date     = document.getElementById('manualDate').value;
    const pillar   = document.getElementById('manualPillar').value;
    const duration = parseInt(document.getElementById('manualDuration').value) || 0;
    const feeling  = parseInt(document.getElementById('manualFeeling').value) || null;
    const notes    = document.getElementById('manualNotes').value.trim();

    if (!date || !pillar || !duration) {
      showToast('⚠️ Please fill in date, pillar, and duration.', 'error');
      return;
    }

    const workout = {
      id: Date.now().toString(),
      date,
      pillar,
      name: getPillarName(pillar) + ' Session',
      duration,
      feeling: feeling && feeling >= 1 && feeling <= 5 ? feeling : null,
      notes,
      exercises: [],
    };

    saveWorkout(workout);
    showToast('✅ Entry saved!', 'success');

    // Reset form
    document.getElementById('manualDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('manualDuration').value = '';
    document.getElementById('manualFeeling').value = '';
    document.getElementById('manualNotes').value = '';
  });
}

/* ===================================================
   PROGRESS PAGE
=================================================== */
function setupProgress() {
  document.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentPeriod = parseInt(btn.dataset.period);
      renderCharts();
    });
  });

  document.getElementById('addPRBtn').addEventListener('click', () => {
    const form = document.getElementById('addPRForm');
    form.style.display = form.style.display === 'none' ? 'block' : 'none';
  });

  document.getElementById('savePRBtn').addEventListener('click', () => {
    const exercise = document.getElementById('prExercise').value.trim();
    const value    = document.getElementById('prValue').value.trim();
    if (!exercise || !value) return;
    savePR({ exercise, value });
    document.getElementById('prExercise').value = '';
    document.getElementById('prValue').value = '';
    document.getElementById('addPRForm').style.display = 'none';
    renderPRList();
    showToast('🏆 PR saved!', 'success');
  });
}

function renderProgress() {
  renderCharts();
  renderProgressionTrackerTable();
  renderPRList();
  renderWorkoutHistory();
}

function renderProgressionTrackerTable() {
  const container = document.getElementById('progressionTrackerTable');
  if (!container) return;

  const strengthExercises = EXERCISES.filter(e => e.pillar === 'strength' && e.weightIncrement > 0);
  if (!strengthExercises.length) {
    container.innerHTML = '<p style="color:var(--text-muted);font-size:13px;padding:8px 0">No progression data yet.</p>';
    return;
  }

  const rows = strengthExercises.map(ex => {
    const prog         = getExerciseProgression(ex.id);
    const [lo, hi]     = ex.repRange || [8, 10];
    const lastReps     = prog.lastSetReps || [];
    const allHit       = lastReps.length > 0 && lastReps.every(r => r >= hi);
    const statusClass  = allHit ? 'ready' : 'building';
    const statusLabel  = allHit ? '⬆ Ready to increase' : '🔨 Building reps';
    const lastRepsStr  = lastReps.length ? lastReps.join(' / ') : '—';
    const nextWeight   = +(prog.weight + ex.weightIncrement).toFixed(1);

    return `
      <tr>
        <td>
          <span class="prog-ex-name">${ex.icon} ${ex.name}</span>
          <div style="font-size:11px;color:var(--text-muted)">${ex.sets} × ${ex.reps}</div>
        </td>
        <td class="prog-weight">${prog.weight > 0 ? prog.weight + ' kg' : 'BW'}</td>
        <td class="prog-last-reps">${lastRepsStr}</td>
        <td class="prog-sessions">${prog.sessions || 0}</td>
        <td>
          <span class="prog-status ${statusClass}">${statusLabel}</span>
          ${allHit ? `<div style="font-size:11px;color:var(--accent);margin-top:2px">Next: ${nextWeight} kg</div>` : ''}
        </td>
      </tr>`;
  });

  container.innerHTML = `
    <table class="progression-table">
      <thead>
        <tr>
          <th>Exercise</th>
          <th>Current Weight</th>
          <th>Last Reps (per set)</th>
          <th>Sessions</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>${rows.join('')}</tbody>
    </table>`;
}

function renderCharts() {
  const workouts = getWorkoutsInRange(currentPeriod);
  createFrequencyChart(workouts, currentPeriod);
  createPillarChart(workouts);
  createVolumeChart(workouts, currentPeriod);
  createFeelingChart(workouts);
  createZone2Chart(workouts, currentPeriod);
}

function renderPRList() {
  const container = document.getElementById('prList');
  if (!container) return;

  const prs = getPRs();
  if (!prs.length) {
    container.innerHTML = `<p style="color:var(--text-muted);font-size:13px;padding:8px 0">No PRs recorded yet. Add your first!</p>`;
    return;
  }

  container.innerHTML = prs.map(pr => `
    <div class="pr-item">
      <div class="pr-exercise">${pr.exercise}</div>
      <div class="pr-value">${pr.value}</div>
      <div class="pr-date">${formatDate(pr.date)}</div>
      <button class="pr-delete" onclick="removePR('${pr.id}')">✕</button>
    </div>`).join('');
}

function removePR(id) {
  deletePR(id);
  renderPRList();
  showToast('Deleted', 'info');
}

function renderWorkoutHistory() {
  const container = document.getElementById('workoutHistory');
  if (!container) return;

  const workouts = getWorkouts();
  if (!workouts.length) {
    container.innerHTML = emptyState('📜', 'No history yet', 'Start logging your workouts!');
    return;
  }

  const feelingEmoji = ['','😞','😐','🙂','😁','🔥'];

  container.innerHTML = workouts.map(w => `
    <div class="history-item">
      <div class="history-date">${formatDate(w.date)}</div>
      <div class="history-pillar">${getPillarIcon(w.pillar)}</div>
      <div class="history-info">
        <div class="history-title">${w.name || getPillarName(w.pillar)}</div>
        <div class="history-meta">${getPillarName(w.pillar)}${w.notes ? ' · ' + w.notes.slice(0,50) : ''}</div>
      </div>
      <div class="history-duration">${w.duration || 0} min</div>
      <div style="font-size:18px">${w.feeling ? feelingEmoji[w.feeling] : ''}</div>
      <button class="history-delete" onclick="removeWorkout('${w.id}')">🗑</button>
    </div>`).join('');
}

function removeWorkout(id) {
  if (!confirm('Delete this workout?')) return;
  deleteWorkout(id);
  renderWorkoutHistory();
  renderDashboard();
  showToast('Deleted', 'info');
}

function showWorkoutDetail(id) {
  const workouts = getWorkouts();
  const w = workouts.find(x => x.id === id);
  if (!w) return;

  const feelingEmoji = ['','😞','😐','🙂','😁','🔥'];
  const exHtml = w.exercises && w.exercises.length
    ? w.exercises.map(ex => `
        <div style="padding:8px 0;border-bottom:1px solid var(--border)">
          <strong>${ex.name}</strong>
          <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">
            ${ex.sets ? ex.sets.map((s,i) => `Set ${i+1}: ${s.weight||'–'} kg × ${s.reps||'–'} reps`).join(' · ') : ''}
          </div>
        </div>`).join('')
    : '<p style="color:var(--text-muted);font-size:13px">No exercise detail recorded.</p>';

  openModal('Workout Detail', `
    <div style="display:flex;gap:12px;align-items:center;margin-bottom:16px">
      <span style="font-size:40px">${getPillarIcon(w.pillar)}</span>
      <div>
        <h2 style="font-size:20px;margin-bottom:4px">${w.name || getPillarName(w.pillar)}</h2>
        <span class="pillar-badge ${getPillarBadgeClass(w.pillar)}">${getPillarName(w.pillar)}</span>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
      <div style="background:var(--bg-base);border:1px solid var(--border);border-radius:8px;padding:12px;text-align:center">
        <div style="font-size:24px;font-weight:700">${w.duration||0}</div>
        <div style="font-size:12px;color:var(--text-muted)">Minutes</div>
      </div>
      <div style="background:var(--bg-base);border:1px solid var(--border);border-radius:8px;padding:12px;text-align:center">
        <div style="font-size:24px">${w.feeling ? feelingEmoji[w.feeling] : '–'}</div>
        <div style="font-size:12px;color:var(--text-muted)">Feeling</div>
      </div>
    </div>
    ${w.notes ? `<div style="background:var(--bg-base);border:1px solid var(--border);border-radius:8px;padding:12px;margin-bottom:16px;font-size:13px;color:var(--text-secondary)">${w.notes}</div>` : ''}
    <div>${exHtml}</div>
  `);
}

/* ===================================================
   EXERCISE LIBRARY PAGE
=================================================== */
function setupLibrary() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentLibFilter = btn.dataset.filter;
      renderLibrary();
    });
  });

  document.getElementById('exerciseSearch').addEventListener('input', renderLibrary);
}

function renderLibrary() {
  const grid  = document.getElementById('libraryGrid');
  if (!grid) return;

  const query = (document.getElementById('exerciseSearch').value || '').toLowerCase();

  const filtered = EXERCISES.filter(ex => {
    const matchFilter = currentLibFilter === 'all' || ex.pillar === currentLibFilter;
    const matchSearch = !query ||
      ex.name.toLowerCase().includes(query) ||
      ex.description.toLowerCase().includes(query) ||
      ex.muscles.some(m => m.toLowerCase().includes(query));
    return matchFilter && matchSearch;
  });

  if (!filtered.length) {
    grid.innerHTML = emptyState('🔍', 'No exercises found', 'Try a different search or filter.');
    return;
  }

  grid.innerHTML = filtered.map(ex => `
    <div class="lib-card" onclick="showExerciseModal('${ex.id}')">
      <div class="lib-card-top">
        <span class="lib-icon">${ex.icon}</span>
        <span class="lib-pillar-badge ${getPillarBadgeClass(ex.pillar)}">${getPillarName(ex.pillar)}</span>
      </div>
      <div class="lib-name">${ex.name}</div>
      <div class="lib-desc">${ex.description}</div>
      <div class="lib-muscles">
        ${ex.muscles.slice(0,4).map(m => `<span class="muscle-tag">${m}</span>`).join('')}
      </div>
      <div class="lib-stats">
        <div class="lib-stat">📊 ${ex.sets} sets</div>
        <div class="lib-stat">🔁 ${ex.reps} reps</div>
        <div class="lib-stat">⏱ Rest ${ex.rest}</div>
        <div class="lib-stat">⭐ ${ex.difficulty}</div>
      </div>
    </div>`).join('');
}

/* ===================================================
   PROFILE PAGE
=================================================== */
function renderProfile() {
  const profile = getProfile();
  const targets = getTargets();

  if (profile.name)   document.getElementById('profileName').value   = profile.name;
  if (profile.age)    document.getElementById('profileAge').value    = profile.age;
  if (profile.weight) document.getElementById('profileWeight').value = profile.weight;
  if (profile.height) document.getElementById('profileHeight').value = profile.height;
  if (profile.level)  document.getElementById('profileLevel').value  = profile.level;

  document.getElementById('targetStrength').value = targets.strength;
  document.getElementById('targetZone2').value    = targets.zone2;
  document.getElementById('targetHIIT').value     = targets.hiit;
  document.getElementById('targetMobility').value = targets.mobility;
  document.getElementById('targetBalance').value  = targets.balance;

  renderLongevityScore();
}

function setupProfile() {
  document.getElementById('saveProfile').addEventListener('click', () => {
    const profile = {
      name:   document.getElementById('profileName').value.trim(),
      age:    parseInt(document.getElementById('profileAge').value) || null,
      weight: parseFloat(document.getElementById('profileWeight').value) || null,
      height: parseFloat(document.getElementById('profileHeight').value) || null,
      level:  document.getElementById('profileLevel').value,
    };
    saveProfile(profile);
    updateGreeting();
    showToast('✅ Profile saved!', 'success');
  });

  document.getElementById('saveTargets').addEventListener('click', () => {
    const targets = {
      strength: parseInt(document.getElementById('targetStrength').value) || 3,
      zone2:    parseInt(document.getElementById('targetZone2').value)    || 150,
      hiit:     parseInt(document.getElementById('targetHIIT').value)     || 75,
      mobility: parseInt(document.getElementById('targetMobility').value) || 70,
      balance:  parseInt(document.getElementById('targetBalance').value)  || 35,
    };
    saveTargets(targets);
    showToast('✅ Targets saved!', 'success');
    renderLongevityScore();
  });
}

function renderLongevityScore() {
  const score = computeLongevityScore();
  document.getElementById('scoreNumber').textContent = score.total;

  const pillarNames = { strength:'💪 Strength', zone2:'🚶 Zone 2', hiit:'⚡ HIIT', mobility:'🧘 Mobility', balance:'🎯 Balance' };
  document.getElementById('scoreBreakdown').innerHTML = Object.entries(score.breakdown).map(([k,v]) => `
    <div class="score-row">
      <span class="score-row-label">${pillarNames[k]}</span>
      <span class="score-row-val" style="color:${PILLARS[k].color}">${v}%</span>
    </div>`).join('');
}

/* ===================================================
   DATA MANAGEMENT
=================================================== */
function setupDataManagement() {
  document.getElementById('exportDataBtn').addEventListener('click', () => {
    exportAllData();
    showToast('📤 Data exported!', 'success');
  });

  document.getElementById('importDataBtn').addEventListener('click', () => {
    document.getElementById('importFileInput').click();
  });

  document.getElementById('importFileInput').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const ok = importData(ev.target.result);
      if (ok) {
        showToast('📥 Data imported!', 'success');
        navigateTo(currentPage);
      } else {
        showToast('❌ Import failed — invalid file.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  document.getElementById('clearDataBtn').addEventListener('click', () => {
    if (!confirm('⚠️ This will permanently delete ALL your data. Are you sure?')) return;
    clearAllData();
    showToast('🗑️ All data cleared.', 'info');
    navigateTo('dashboard');
  });
}

/* ===================================================
   EXERCISE MODAL
=================================================== */
function showExerciseModal(id) {
  const ex = getExerciseById(id);
  if (!ex) return;

  openModal(ex.name, `
    <div class="modal-exercise-header">
      <span class="modal-exercise-icon">${ex.icon}</span>
      <div class="modal-exercise-meta">
        <h2>${ex.name}</h2>
        <span class="pillar-badge ${getPillarBadgeClass(ex.pillar)}">${getPillarName(ex.pillar)}</span>
        <span style="margin-left:8px;font-size:12px;color:var(--text-muted)">${ex.difficulty} · ${ex.equipment}</span>
      </div>
    </div>
    <p style="font-size:14px;color:var(--text-secondary);margin-bottom:16px;line-height:1.6">${ex.description}</p>

    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px">
      <div style="background:var(--bg-base);border:1px solid var(--border);border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:16px;font-weight:700">${ex.sets}</div>
        <div style="font-size:11px;color:var(--text-muted)">Sets</div>
      </div>
      <div style="background:var(--bg-base);border:1px solid var(--border);border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:16px;font-weight:700">${ex.reps}</div>
        <div style="font-size:11px;color:var(--text-muted)">Reps</div>
      </div>
      <div style="background:var(--bg-base);border:1px solid var(--border);border-radius:8px;padding:10px;text-align:center">
        <div style="font-size:16px;font-weight:700">${ex.rest}</div>
        <div style="font-size:11px;color:var(--text-muted)">Rest</div>
      </div>
    </div>

    <h4 style="font-size:13px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text-muted);margin-bottom:8px">Muscles</h4>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px">
      ${ex.muscles.map(m => `<span class="muscle-tag">${m}</span>`).join('')}
    </div>

    <h4 style="font-size:13px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text-muted);margin-bottom:8px">Instructions</h4>
    <ol class="instructions-list">
      ${ex.instructions.map((step, i) => `
        <li>
          <span class="step-num">${i+1}</span>
          <span>${step}</span>
        </li>`).join('')}
    </ol>

    <h4 style="font-size:13px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text-muted);margin-bottom:8px">Progressive Overload</h4>
    <p style="font-size:13px;color:var(--text-secondary);margin-bottom:16px;background:var(--bg-base);border:1px solid var(--border);border-radius:8px;padding:10px">${ex.progressiveOverload}</p>

    <div class="science-box">
      <h4>🔬 The Science</h4>
      <p>${ex.science}</p>
    </div>

    <div style="margin-top:16px">
      <button class="btn btn-primary" onclick="startQuickWorkoutFromExercise('${ex.id}');closeModal()">▶ Start Workout with this exercise</button>
    </div>
  `);
}

function startQuickWorkoutFromExercise(exId) {
  const ex = getExerciseById(exId);
  if (!ex) return;
  // Find a template that includes this exercise or matches the pillar
  const template = QUICK_STARTS.find(q => q.exercises.includes(exId) || q.pillar === ex.pillar) || QUICK_STARTS[0];
  startQuickWorkout(template.id);
}

/* ===================================================
   MODAL SYSTEM
=================================================== */
function setupModal() {
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });
}

function openModal(title, bodyHtml) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHtml;
  document.getElementById('modalOverlay').style.display = 'flex';
}

function closeModal() {
  document.getElementById('modalOverlay').style.display = 'none';
}

/* ===================================================
   TOAST NOTIFICATIONS
=================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]||'ℹ️'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.4s ease forwards';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* ===================================================
   HELPERS
=================================================== */
function emptyState(icon, title, message) {
  return `
    <div class="empty-state">
      <div class="empty-state-icon">${icon}</div>
      <h3>${title}</h3>
      <p>${message}</p>
    </div>`;
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' });
}
