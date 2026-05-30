/* ===================================================
   TIMER.JS — Workout session timer + interval timer
   + rest countdown timer
=================================================== */

/* ─── Workout Elapsed Timer ─────────────────────── */
const WorkoutTimer = (() => {
  let startTime  = null;
  let elapsed    = 0;
  let intervalId = null;
  let isRunning  = false;
  let onTick     = null;

  function start(tickCallback) {
    if (isRunning) return;
    onTick    = tickCallback || onTick;
    startTime = Date.now();
    isRunning = true;
    intervalId = setInterval(() => {
      const totalMs = elapsed + (Date.now() - startTime);
      if (onTick) onTick(Math.floor(totalMs / 1000));
    }, 500);
  }

  function pause() {
    if (!isRunning) return;
    elapsed += Date.now() - startTime;
    clearInterval(intervalId);
    isRunning = false;
  }

  function resume() {
    if (isRunning) return;
    startTime  = Date.now();
    isRunning  = true;
    intervalId = setInterval(() => {
      const totalMs = elapsed + (Date.now() - startTime);
      if (onTick) onTick(Math.floor(totalMs / 1000));
    }, 500);
  }

  function reset() {
    clearInterval(intervalId);
    startTime = null;
    elapsed   = 0;
    isRunning = false;
    if (onTick) onTick(0);
  }

  function getSeconds() {
    if (!startTime && elapsed === 0) return 0;
    if (isRunning) return Math.floor((elapsed + (Date.now() - startTime)) / 1000);
    return Math.floor(elapsed / 1000);
  }

  function getMinutes() {
    return Math.floor(getSeconds() / 60);
  }

  function formatTime(seconds) {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function toggle() {
    if (isRunning) pause(); else resume();
    return isRunning;
  }

  return {
    start, pause, resume, reset, toggle,
    getSeconds, getMinutes, formatTime,
    get running() { return isRunning; }
  };
})();

/* ─── Rest Countdown Timer ──────────────────────── */
/*
  Used between strength sets. Counts down from N seconds,
  fires onComplete when done, calls onTick(remaining) each second.
*/
const RestTimer = (() => {
  let remaining  = 0;
  let total      = 0;
  let intervalId = null;
  let onTick     = null;
  let onComplete = null;
  let isRunning  = false;

  function start(seconds, tickCb, completeCb) {
    stop();
    remaining  = seconds;
    total      = seconds;
    onTick     = tickCb;
    onComplete = completeCb;
    isRunning  = true;
    if (onTick) onTick(remaining, total);

    intervalId = setInterval(() => {
      remaining--;
      if (onTick) onTick(remaining, total);
      if (remaining <= 0) {
        stop();
        if (onComplete) onComplete();
      }
    }, 1000);
  }

  function stop() {
    clearInterval(intervalId);
    isRunning = false;
  }

  function skip() {
    stop();
    if (onComplete) onComplete();
  }

  function formatTime(seconds) {
    const m = String(Math.floor(Math.max(0, seconds) / 60)).padStart(2, '0');
    const s = String(Math.max(0, seconds) % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function getProgress() {
    if (!total) return 0;
    return Math.max(0, Math.min(1, (total - remaining) / total));
  }

  return { start, stop, skip, formatTime, getProgress, get running() { return isRunning; } };
})();

/* ─── Interval Timer (Norwegian 4x4 / Mobility) ── */
/*
  Runs a sequence of phases from NORWEGIAN_4X4_PHASES or MOBILITY_PHASES.
  Each phase has { name, duration (seconds), type, icon, instruction }.
  Calls:
    onPhaseChange(phase, phaseIndex, totalPhases)
    onTick(remainingInPhase, totalInPhase, phaseIndex)
    onComplete()
*/
const IntervalTimer = (() => {
  let phases      = [];
  let currentIdx  = 0;
  let remaining   = 0;
  let intervalId  = null;
  let isRunning   = false;
  let isPaused    = false;
  let onPhaseChange = null;
  let onTick        = null;
  let onComplete    = null;

  function start(phaseArray, callbacks = {}) {
    stop();
    phases          = phaseArray;
    currentIdx      = 0;
    onPhaseChange   = callbacks.onPhaseChange || null;
    onTick          = callbacks.onTick        || null;
    onComplete      = callbacks.onComplete    || null;
    isRunning       = true;
    isPaused        = false;

    _startPhase(0);
  }

  function _startPhase(idx) {
    if (idx >= phases.length) {
      isRunning = false;
      if (onComplete) onComplete();
      return;
    }
    currentIdx = idx;
    remaining  = phases[idx].duration;
    if (onPhaseChange) onPhaseChange(phases[idx], idx, phases.length);
    if (onTick) onTick(remaining, phases[idx].duration, idx);

    clearInterval(intervalId);
    intervalId = setInterval(() => {
      if (isPaused) return;
      remaining--;
      if (onTick) onTick(remaining, phases[idx].duration, idx);
      if (remaining <= 0) {
        clearInterval(intervalId);
        _startPhase(idx + 1);
      }
    }, 1000);
  }

  function pause() {
    if (!isRunning) return;
    isPaused = true;
  }

  function resume() {
    isPaused = false;
  }

  function toggle() {
    if (isPaused) resume(); else pause();
    return !isPaused;
  }

  function skipPhase() {
    clearInterval(intervalId);
    _startPhase(currentIdx + 1);
  }

  function stop() {
    clearInterval(intervalId);
    isRunning = false;
    isPaused  = false;
    phases    = [];
    currentIdx = 0;
  }

  function getCurrentPhase() {
    return phases[currentIdx] || null;
  }

  function getProgress() {
    const phase = phases[currentIdx];
    if (!phase || !phase.duration) return 0;
    return Math.max(0, Math.min(1, (phase.duration - remaining) / phase.duration));
  }

  function formatTime(seconds) {
    const m = String(Math.floor(Math.max(0, seconds) / 60)).padStart(2, '0');
    const s = String(Math.max(0, seconds) % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function getTotalElapsed() {
    let elapsed = 0;
    for (let i = 0; i < currentIdx; i++) elapsed += phases[i].duration;
    elapsed += (phases[currentIdx]?.duration || 0) - remaining;
    return elapsed;
  }

  function getTotalDuration() {
    return phases.reduce((s, p) => s + p.duration, 0);
  }

  return {
    start, pause, resume, toggle, skipPhase, stop,
    getCurrentPhase, getProgress, formatTime,
    getTotalElapsed, getTotalDuration,
    get running() { return isRunning; },
    get paused()  { return isPaused; },
    get phaseIndex() { return currentIdx; },
    get remaining()  { return remaining; },
  };
})();
