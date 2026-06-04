/* ===================================================
   EQUIPMENT MODE — Gym vs. Home Equipment Selection
   Allows users to toggle between gym equipment and
   no-equipment home substitutes
=================================================== */

/* ─── Equipment Mode State ─────────────────────── */
function getEquipmentMode() {
  const stored = localStorage.getItem('lf_equipment_mode');
  return stored || 'gym';  // default to 'gym'
}

function setEquipmentMode(mode) {
  if (mode === 'gym' || mode === 'home') {
    localStorage.setItem('lf_equipment_mode', mode);
    return mode;
  }
  return getEquipmentMode();
}

function toggleEquipmentMode() {
  const current = getEquipmentMode();
  const newMode = current === 'gym' ? 'home' : 'gym';
  return setEquipmentMode(newMode);
}

/* ─── Exercise Display Based on Mode ─────────── */
function getExerciseForMode(exercise, mode = null) {
  const currentMode = mode || getEquipmentMode();
  
  if (currentMode === 'home' && exercise.homeSubstitute) {
    return {
      ...exercise,
      originalName: exercise.name,
      name: `${exercise.name} (Home: ${exercise.homeSubstitute})`,
      equipment: exercise.homeSubstitute,
      isSubstitute: true,
    };
  }
  return exercise;
}

function getExercisesForMode(exercises, mode = null) {
  return exercises.map(ex => getExerciseForMode(ex, mode));
}

/* ─── Workout Display Based on Mode ─────────── */
function getWorkoutDisplayName(workoutDay, mode = null) {
  const currentMode = mode || getEquipmentMode();
  const modeLabel = currentMode === 'home' ? ' (No Equipment)' : '';
  return workoutDay + modeLabel;
}
