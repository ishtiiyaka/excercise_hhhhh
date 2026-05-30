/* ===================================================
   STORAGE.JS — localStorage persistence layer
   Includes double-progression state, weight history,
   set logs, interval timer state.
=================================================== */

const DB_KEYS = {
  WORKOUTS:    'lf_workouts',
  PROFILE:     'lf_profile',
  TARGETS:     'lf_targets',
  PRS:         'lf_prs',
  PROGRESSION: 'lf_progression',  // { exerciseId: { weight, lastReps:[] } }
  WEIGHT_LOG:  'lf_weightlog',     // [{ date, exerciseId, sets:[{reps,weight,done}] }]
  FRIDAY_WEEK: 'lf_friday_week',   // which workout (A|B) Friday is on
};

/* ─── Workouts ─────────────────────────────────── */
function getWorkouts() {
  try { return JSON.parse(localStorage.getItem(DB_KEYS.WORKOUTS) || '[]'); }
  catch { return []; }
}

function saveWorkout(workout) {
  const workouts = getWorkouts();
  workout.id = workout.id || Date.now().toString();
  workouts.unshift(workout);
  localStorage.setItem(DB_KEYS.WORKOUTS, JSON.stringify(workouts));
  return workout;
}

function deleteWorkout(id) {
  const workouts = getWorkouts().filter(w => w.id !== id);
  localStorage.setItem(DB_KEYS.WORKOUTS, JSON.stringify(workouts));
}

function getWorkoutsInRange(days) {
  const cutoff = Date.now() - days * 86400000;
  return getWorkouts().filter(w => new Date(w.date).getTime() >= cutoff);
}

function getWorkoutsOnDate(dateStr) {
  return getWorkouts().filter(w => w.date === dateStr);
}

/* ─── Profile ──────────────────────────────────── */
function getProfile() {
  try { return JSON.parse(localStorage.getItem(DB_KEYS.PROFILE) || '{}'); }
  catch { return {}; }
}

function saveProfile(profile) {
  localStorage.setItem(DB_KEYS.PROFILE, JSON.stringify(profile));
}

/* ─── Targets ──────────────────────────────────── */
function getTargets() {
  const defaults = {
    strength: 3,   // sessions/week
    zone2: 150,    // min/week
    hiit: 75,      // min/week
    mobility: 133, // min/week (19/day)
    balance: 35,   // min/week (5/day)
  };
  try {
    const stored = JSON.parse(localStorage.getItem(DB_KEYS.TARGETS) || '{}');
    return { ...defaults, ...stored };
  } catch { return defaults; }
}

function saveTargets(targets) {
  localStorage.setItem(DB_KEYS.TARGETS, JSON.stringify(targets));
}

/* ─── Personal Records ─────────────────────────── */
function getPRs() {
  try { return JSON.parse(localStorage.getItem(DB_KEYS.PRS) || '[]'); }
  catch { return []; }
}

function savePR(pr) {
  const prs = getPRs();
  pr.id   = pr.id   || Date.now().toString();
  pr.date = pr.date || new Date().toISOString().split('T')[0];
  prs.unshift(pr);
  localStorage.setItem(DB_KEYS.PRS, JSON.stringify(prs));
  return pr;
}

function deletePR(id) {
  localStorage.setItem(DB_KEYS.PRS, JSON.stringify(getPRs().filter(p => p.id !== id)));
}

/* ─── Double Progression State ─────────────────── */
/*
  progression[exerciseId] = {
    weight: number,          // current working weight (kg)
    lastSetReps: [n,n,n],    // reps achieved on last session's sets
    sessions: number,        // total sessions logged
  }
*/
function getProgressionState() {
  try { return JSON.parse(localStorage.getItem(DB_KEYS.PROGRESSION) || '{}'); }
  catch { return {}; }
}

function getExerciseProgression(exerciseId) {
  const all  = getProgressionState();
  const ex   = getExerciseById(exerciseId);
  if (!all[exerciseId] && ex) {
    return {
      weight:      ex.defaultWeight || 0,
      lastSetReps: [],
      sessions:    0,
    };
  }
  return all[exerciseId] || { weight: 0, lastSetReps: [], sessions: 0 };
}

function saveExerciseProgression(exerciseId, state) {
  const all = getProgressionState();
  all[exerciseId] = { ...all[exerciseId], ...state };
  localStorage.setItem(DB_KEYS.PROGRESSION, JSON.stringify(all));
}

/*
  After a strength session, call this to advance the double-progression state.
  setReps: array of reps per set (e.g. [10, 10, 10])
  Returns: { advanced: bool, newWeight: number, message: string }
*/
function advanceProgression(exerciseId, setReps) {
  const ex    = getExerciseById(exerciseId);
  if (!ex || !ex.repRange) return null;

  const state    = getExerciseProgression(exerciseId);
  const [lo, hi] = ex.repRange;
  const ceiling  = hi;
  const allHit   = setReps.every(r => r >= ceiling);
  let   newWeight = state.weight;
  let   advanced  = false;
  let   message   = '';

  if (allHit && ex.weightIncrement > 0) {
    newWeight = +(state.weight + ex.weightIncrement).toFixed(1);
    advanced  = true;
    message   = `All sets hit ${ceiling} reps! Weight increased to ${newWeight} kg.`;
  } else if (allHit) {
    advanced = true;
    message  = `All sets hit ${ceiling} reps! Great work — keep pushing reps higher.`;
  } else {
    const total     = setReps.reduce((a, b) => a + b, 0);
    const targetMin = lo * setReps.length;
    message = `${total} total reps. Target: ${targetMin}–${ceiling * setReps.length}. Keep building reps!`;
  }

  saveExerciseProgression(exerciseId, {
    weight:      newWeight,
    lastSetReps: setReps,
    sessions:    (state.sessions || 0) + 1,
  });

  return { advanced, newWeight, message };
}

/* ─── Weight / Set Log ─────────────────────────── */
/*
  Weight log stores every individual set completed:
  [{ id, date, exerciseId, exerciseName, sets: [{reps, weight, done}], notes }]
*/
function getWeightLog() {
  try { return JSON.parse(localStorage.getItem(DB_KEYS.WEIGHT_LOG) || '[]'); }
  catch { return []; }
}

function saveWeightLogEntry(entry) {
  const log = getWeightLog();
  entry.id  = entry.id || Date.now().toString();
  log.unshift(entry);
  // Keep only last 500 entries to avoid bloating localStorage
  if (log.length > 500) log.length = 500;
  localStorage.setItem(DB_KEYS.WEIGHT_LOG, JSON.stringify(log));
  return entry;
}

function getWeightLogForExercise(exerciseId, limit = 10) {
  return getWeightLog()
    .filter(e => e.exerciseId === exerciseId)
    .slice(0, limit);
}

/* ─── Friday Workout Alternation (A/B) ─────────── */
function getFridayWorkout() {
  return localStorage.getItem(DB_KEYS.FRIDAY_WEEK) || 'A';
}

function toggleFridayWorkout() {
  const current = getFridayWorkout();
  const next    = current === 'A' ? 'B' : 'A';
  localStorage.setItem(DB_KEYS.FRIDAY_WEEK, next);
  return next;
}

/* ─── Stats helpers ────────────────────────────── */
function getStreak() {
  const workouts = getWorkouts();
  if (!workouts.length) return 0;

  const dates  = [...new Set(workouts.map(w => w.date))].sort().reverse();
  let streak   = 0;
  let cursor   = new Date();
  cursor.setHours(0, 0, 0, 0);

  for (const dateStr of dates) {
    const d       = new Date(dateStr + 'T00:00:00');
    const diffDays = Math.round((cursor - d) / 86400000);
    if (diffDays === 0 || diffDays === 1) {
      streak++;
      cursor = d;
    } else break;
  }
  return streak;
}

function getTotalMinutes() {
  return getWorkouts().reduce((sum, w) => sum + (w.duration || 0), 0);
}

function getThisWeekWorkouts() {
  const now        = new Date();
  const dayOfWeek  = now.getDay();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - dayOfWeek);
  startOfWeek.setHours(0, 0, 0, 0);
  return getWorkouts().filter(w => new Date(w.date) >= startOfWeek);
}

function getWeeklyMinutesByPillar(weekOffset = 0) {
  const now        = new Date();
  const dayOfWeek  = now.getDay();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - dayOfWeek - weekOffset * 7);
  startOfWeek.setHours(0, 0, 0, 0);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 7);

  const weeks = getWorkouts().filter(w => {
    const d = new Date(w.date);
    return d >= startOfWeek && d < endOfWeek;
  });

  const result = { strength: 0, zone2: 0, hiit: 0, mobility: 0, balance: 0 };
  for (const w of weeks) {
    if (Object.prototype.hasOwnProperty.call(result, w.pillar)) {
      result[w.pillar] += (w.duration || 0);
    }
  }
  return result;
}

function getWeeklyStrengthSessions() {
  return getThisWeekWorkouts().filter(w => w.pillar === 'strength').length;
}

/* ─── Longevity Score (0–100) ──────────────────── */
function computeLongevityScore() {
  const targets    = getTargets();
  const fourWeeks  = Date.now() - 28 * 86400000;
  const recent     = getWorkouts().filter(w => new Date(w.date).getTime() >= fourWeeks);

  const strengthSess  = recent.filter(w => w.pillar === 'strength').length;
  const strengthScore = Math.min(100, (strengthSess / (targets.strength * 4)) * 100);

  const zone2Min    = recent.filter(w => w.pillar === 'zone2').reduce((s, w) => s + (w.duration || 0), 0);
  const zone2Score  = Math.min(100, (zone2Min / (targets.zone2 * 4)) * 100);

  const hiitMin     = recent.filter(w => w.pillar === 'hiit').reduce((s, w) => s + (w.duration || 0), 0);
  const hiitScore   = Math.min(100, (hiitMin / (targets.hiit * 4)) * 100);

  const mobMin      = recent.filter(w => w.pillar === 'mobility').reduce((s, w) => s + (w.duration || 0), 0);
  const mobScore    = Math.min(100, (mobMin / (targets.mobility * 4)) * 100);

  const balMin      = recent.filter(w => w.pillar === 'balance').reduce((s, w) => s + (w.duration || 0), 0);
  const balScore    = Math.min(100, (balMin / (targets.balance * 4)) * 100);

  const total = Math.round(
    strengthScore * 0.25 +
    zone2Score    * 0.25 +
    hiitScore     * 0.20 +
    mobScore      * 0.15 +
    balScore      * 0.15
  );

  return {
    total,
    breakdown: {
      strength: Math.round(strengthScore),
      zone2:    Math.round(zone2Score),
      hiit:     Math.round(hiitScore),
      mobility: Math.round(mobScore),
      balance:  Math.round(balScore),
    }
  };
}

/* ─── Export / Import / Clear ─────────────────── */
function exportAllData() {
  const data = {
    exportedAt:  new Date().toISOString(),
    version:     '2.0',
    workouts:    getWorkouts(),
    profile:     getProfile(),
    targets:     getTargets(),
    prs:         getPRs(),
    progression: getProgressionState(),
    weightLog:   getWeightLog(),
    fridayWeek:  getFridayWorkout(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `longevity_data_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importData(jsonStr) {
  try {
    const data = JSON.parse(jsonStr);
    if (data.workouts)    localStorage.setItem(DB_KEYS.WORKOUTS,    JSON.stringify(data.workouts));
    if (data.profile)     localStorage.setItem(DB_KEYS.PROFILE,     JSON.stringify(data.profile));
    if (data.targets)     localStorage.setItem(DB_KEYS.TARGETS,     JSON.stringify(data.targets));
    if (data.prs)         localStorage.setItem(DB_KEYS.PRS,         JSON.stringify(data.prs));
    if (data.progression) localStorage.setItem(DB_KEYS.PROGRESSION, JSON.stringify(data.progression));
    if (data.weightLog)   localStorage.setItem(DB_KEYS.WEIGHT_LOG,  JSON.stringify(data.weightLog));
    if (data.fridayWeek)  localStorage.setItem(DB_KEYS.FRIDAY_WEEK, data.fridayWeek);
    return true;
  } catch (e) {
    console.error('Import failed:', e);
    return false;
  }
}

function clearAllData() {
  Object.values(DB_KEYS).forEach(k => localStorage.removeItem(k));
}
