/* ===================================================
   DATA.JS — Complete protocol data based on the
   5 Pillars Longevity + Hypertrophy Document.
   Ectomorph / Hardgainer 67kg, 5'11" profile.
=================================================== */

/* ─── Pillar Definitions ─────────────────────── */
const PILLARS = {
  strength: {
    id: 'strength', name: 'Strength Training', icon: '💪',
    color: '#f97316', badgeClass: 'badge-strength', weeklyTarget: 3,
    targetUnit: 'sessions',
    science: `A Swedish cohort of 1M+ men found those in the weakest third had 20–35% higher premature mortality. Muscle is metabolic armor: it governs insulin sensitivity, bone density, joint stability, and independent living capacity. The Double Progression Model guarantees safe, continuous adaptation for the hardgainer physique.`,
    keyPoints: [
      '3 sessions/week — Workout A and B alternating',
      'Double Progression: increase reps first, then weight',
      'Heavy axial loading avoided — dumbbell & bodyweight focus',
      'Loaded carries build the exact stabilisers ectomorphs lack',
      'Add 2.5–5 kg only when ALL 3 sets hit the rep ceiling',
    ],
    description: 'Build structural hypertrophy and longevity armor',
  },
  zone2: {
    id: 'zone2', name: 'Zone 2 Cardio', icon: '🚶',
    color: '#22c55e', badgeClass: 'badge-zone2', weeklyTarget: 150,
    targetUnit: 'min/week',
    science: `Zone 2 (60–70% max HR, conversational pace) is the absolute sweet spot for mitochondrial biogenesis. It improves fat oxidation, insulin sensitivity, capillary density, and BDNF production. It does NOT interfere with hypertrophy — in fact it accelerates recovery. For Lahore climate: train outdoors in Race Course Park or DHA Phase 7/8 parks, early morning only.`,
    keyPoints: [
      '150–200 min/week target, split across 2–3 sessions',
      'Must hold full conversation — if you gasp, slow down',
      'Heart rate: ~115–130 BPM (for ~30-year-old)',
      'Rucking (weighted backpack walk) = Zone 2 + loaded carry combined',
      'Incline treadmill 10–15% at 3.0–3.4 mph = ideal indoor option',
    ],
    description: 'Mitochondrial biogenesis and metabolic engine efficiency',
  },
  hiit: {
    id: 'hiit', name: 'VO2 Max / HIIT', icon: '⚡',
    color: '#ef4444', badgeClass: 'badge-hiit', weeklyTarget: 75,
    targetUnit: 'min/week',
    science: `VO2 Max is the single most potent longevity predictor known. Bottom 25th percentile = 5x higher all-cause mortality. Every 1 ml/kg/min gain = +45 days life expectancy. The Norwegian 4x4 protocol forces 4 minutes at 85–95% max HR — inducing left ventricular eccentric hypertrophy and maximal stroke volume adaptation.`,
    keyPoints: [
      '1–2 sessions/week of Norwegian 4x4 (4 min on / 3 min off x4)',
      'Target zone: 85–95% max HR (~162–181 BPM for 30yr)',
      'Speech must be physically impossible during work intervals',
      'Incline treadmill preferred — protects joints vs sprinting',
      'NEVER perform outdoors during Lahore summer afternoons',
    ],
    description: 'Expand VO2 max — the strongest longevity predictor',
  },
  mobility: {
    id: 'mobility', name: 'Mobility & Flexibility', icon: '🧘',
    color: '#a78bfa', badgeClass: 'badge-mobility', weeklyTarget: 133,
    targetUnit: 'min/week',
    science: `The 19-minute daily mobility protocol directly combats three age-related joint degradation pathways: synovial fluid reduction, connective tissue dehydration, and sarcomere shortening. For a tall ectomorph with long lever arms and kyphotic tendency, thoracic mobility is critical for safe loading of all compound movements.`,
    keyPoints: [
      '19 minutes every single day — non-negotiable',
      'Phase 1 (5 min): Dynamic warm-up — arm/leg swings, twists, neck circles',
      'Phase 2 (9 min): Core circuit — cat-cow, child\'s pose, hip/ankle circles',
      'Phase 3 (5 min): Static holds + parasympathetic breathing',
      'Parasympathetic breathing shifts ANS into recovery mode',
    ],
    description: 'Daily joint maintenance for a functional lifespan',
  },
  balance: {
    id: 'balance', name: 'Balance & Proprioception', icon: '🎯',
    color: '#38bdf8', badgeClass: 'badge-balance', weeklyTarget: 35,
    targetUnit: 'min/week',
    science: `People who cannot balance on one leg for 10 seconds exhibit 84% higher all-cause mortality risk (Araujo et al., 2022). Balance is a brain health metric — it requires real-time synthesis of visual, vestibular, and proprioceptive signals. Micro-dosed daily practice prevents the neurological degradation that causes catastrophic falls in older adults.`,
    keyPoints: [
      '5 minutes every day — can be done anywhere',
      'Single-leg stand: 30–60 sec per leg, progress to eyes closed',
      'Tandem heel-toe walk challenges dynamic lateral stability',
      'Eyes-closed single-leg stand = most powerful neurological stimulus',
      'Progress: eyes open → eyes closed → foam pad → head movement',
    ],
    description: 'Neurological health and fall prevention protocol',
  },
};

/* ===================================================
   PROTOCOL EXERCISE DATABASE
=================================================== */
const EXERCISES = [

  // ════════════════════════════════════════════════
  // STRENGTH — WORKOUT A
  // ════════════════════════════════════════════════
  {
    id: 'goblet_squat',
    pillar: 'strength', workout: 'A',
    name: 'Goblet Squat',
    icon: '🏋️', category: 'Legs',
    muscles: ['Quadriceps', 'Gluteus Maximus', 'Core', 'Hip Flexors'],
    sets: '3', reps: '8–10', rest: '120 sec',
    repRange: [8, 10], defaultWeight: 12, weightIncrement: 2.5,
    difficulty: 'Beginner', equipment: 'Single Dumbbell',
    description: 'Optimal entry-point lower body exercise for the ectomorphic frame. Holding the dumbbell anteriorly shifts the center of gravity forward, allowing a deeply upright torso and maximum quad engagement without spinal compression.',
    instructions: [
      'Hold one dumbbell vertically at chest height with both hands cupped under the top plate',
      'Stand with feet shoulder-width apart, toes turned out 15–30 degrees',
      'Initiate by sitting straight down — elbows track between knees',
      'Descend until thighs are at or below parallel, torso remains upright',
      'Drive through full foot, extend knees and hips simultaneously',
      'At top: squeeze glutes, do not hyperextend lower back',
    ],
    progressiveOverload: 'Double Progression: when you achieve 10-10-10 reps with perfect form on all 3 sets, add 2.5 kg next session. Progress to Bulgarian Split Squat when goblet squat weight becomes awkward to hold.',
    science: 'The anterior load acts as a counterbalance allowing deeper knee flexion, maximizing quadriceps motor unit recruitment while keeping the lumbar spine in a neutral, non-compressed position.',
  },
  {
    id: 'db_bench_press',
    pillar: 'strength', workout: 'A',
    name: 'Dumbbell Bench Press',
    icon: '🫁', category: 'Push',
    muscles: ['Pectoralis Major', 'Anterior Deltoids', 'Triceps Brachii'],
    sets: '3', reps: '8–10', rest: '120 sec',
    repRange: [8, 10], defaultWeight: 16, weightIncrement: 2,
    difficulty: 'Beginner', equipment: 'Dumbbells, Bench',
    description: 'Primary horizontal pushing movement. Dumbbells allow natural wrist rotation, reducing rotator cuff stress vs barbell. Essential for building pectoral mass and anterior deltoid development.',
    instructions: [
      'Lie on bench, dumbbells at chest height, palms facing feet',
      'Plant feet flat on floor — slight natural arch in lower back',
      'Retract and depress shoulder blades firmly into bench',
      'Press dumbbells upward and slightly inward in an arc',
      'At top, dumbbells are 2–3 cm apart — do not click them together',
      'Lower slowly in 2–3 seconds to feel a full chest stretch',
    ],
    progressiveOverload: 'Double Progression: hit 10 reps on all 3 sets with impeccable form, then add 1 kg per dumbbell (2 kg total) next session.',
    science: 'Upper body push strength is a key predictor of muscle mass, metabolic health, and functional independence in aging adults.',
  },
  {
    id: 'db_rdl',
    pillar: 'strength', workout: 'A',
    name: 'Dumbbell Romanian Deadlift',
    icon: '🏗️', category: 'Posterior Chain',
    muscles: ['Hamstrings', 'Gluteus Maximus', 'Erector Spinae', 'Traps'],
    sets: '3', reps: '8–10', rest: '120 sec',
    repRange: [8, 10], defaultWeight: 20, weightIncrement: 2.5,
    difficulty: 'Beginner', equipment: 'Dumbbells',
    description: 'Superior to conventional deadlift for inducing pure hamstring and glute hypertrophy. The eccentric lengthening phase is the primary driver of muscle damage and growth. Bypasses the extreme CNS fatigue of pulling from the floor.',
    instructions: [
      'Stand holding dumbbells at hip level, palms facing thighs',
      'Maintain a slight, soft bend in the knees — do NOT squat down',
      'Push hips backward (hinge) while lowering dumbbells along legs',
      'Lower until you feel a deep, strong stretch in the hamstrings',
      'Keep spine completely neutral — no rounding of the lower back',
      'Drive hips forward and squeeze glutes to return to start',
    ],
    progressiveOverload: 'Double Progression: achieve 10-10-10, then add 2.5 kg. Prioritize the eccentric (lowering) phase — 3 seconds down.',
    science: 'The RDL maximally loads hamstrings in their lengthened state, where myofibrillar damage (the primary stimulus for hypertrophy) is greatest.',
  },
  {
    id: 'db_row',
    pillar: 'strength', workout: 'A',
    name: 'Dumbbell Row (Unilateral)',
    icon: '⛵', category: 'Pull',
    muscles: ['Latissimus Dorsi', 'Biceps Brachii', 'Rhomboids', 'Rear Deltoids'],
    sets: '3', reps: '8–10 per arm', rest: '90 sec',
    repRange: [8, 10], defaultWeight: 20, weightIncrement: 2.5,
    difficulty: 'Beginner', equipment: 'Single Dumbbell, Bench',
    description: 'Unilateral horizontal pull that develops the lats, rhomboids, and biceps — critical for adding width to a narrow ectomorph torso and maintaining postural health.',
    instructions: [
      'Place one knee and hand on bench for support',
      'Hold dumbbell in free hand, arm fully extended',
      'Spine is parallel to floor — neutral, no rotation',
      'Pull dumbbell toward your hip — lead with elbow',
      'Squeeze shoulder blade at the top of the movement',
      'Lower under full control — do not let arm swing',
    ],
    progressiveOverload: 'Double Progression: 10 reps each arm on all 3 sets, then add 2.5 kg.',
    science: 'Horizontal pulling strength directly counters the rounded-shoulder kyphotic posture that accelerates with age in tall, lean individuals who spend extended time seated.',
  },
  {
    id: 'farmers_carry',
    pillar: 'strength', workout: 'A',
    name: "Heavy Farmer's Carry",
    icon: '🧳', category: 'Functional Strength',
    muscles: ['Trapezius', 'Forearm Flexors', 'Rhomboids', 'Core', 'Transverse Abdominis'],
    sets: '3', reps: '40 steps', rest: '90 sec',
    repRange: [40, 40], defaultWeight: 24, weightIncrement: 4,
    difficulty: 'Beginner', equipment: 'Dumbbells or Kettlebells',
    description: "The quintessential ectomorph exercise. Loaded carries build the exact structural pillars hardgainers lack: trap density, grip strength, upper back thickness, and core rigidity. No barbell on the spine.",
    instructions: [
      'Pick up heavy dumbbells or kettlebells in each hand',
      'Stand completely tall — chest up, shoulders retracted and depressed',
      'Walk with deliberate, controlled steps — do NOT waddle or lean',
      'Keep ribcage braced: imagine armor around your core',
      'Do not let shoulders creep upward or forward',
      'At destination: set down under control, reset posture before next set',
    ],
    progressiveOverload: 'Add 2–4 kg when 40 steps feel comfortable. Progressively increase weight each week. Long-term target: carry 50%+ of bodyweight per hand.',
    science: 'Loaded carries are the single most effective exercise for building the trapezius, upper back, and grip strength simultaneously — the exact structural pillars ectomorphs need for safe compound lift progression.',
  },

  // ════════════════════════════════════════════════
  // STRENGTH — WORKOUT B
  // ════════════════════════════════════════════════
  {
    id: 'bss',
    pillar: 'strength', workout: 'B',
    name: 'Bulgarian Split Squat',
    icon: '🦵', category: 'Legs',
    muscles: ['Quadriceps', 'Gluteus Maximus', 'Gluteus Medius', 'Hip Flexors'],
    sets: '3', reps: '8–10 per leg', rest: '120 sec',
    repRange: [8, 10], defaultWeight: 16, weightIncrement: 2.5,
    difficulty: 'Intermediate', equipment: 'Dumbbells, Bench',
    description: 'The optimal bilateral progression from the goblet squat. Unilateral loading cuts the absolute weight in half, eliminating spinal compression while maximizing localized mechanical tension. Also corrects left-to-right strength asymmetries.',
    instructions: [
      'Stand 2–3 feet in front of a bench, dumbbells in each hand',
      'Place rear foot on bench — laces down, shin roughly vertical',
      'Lower straight down until rear knee nearly touches the floor',
      'Keep front shin vertical — knee tracks in line with toes',
      'Drive through heel of front foot to return to standing',
      'Complete ALL reps on one leg before switching',
    ],
    progressiveOverload: 'Double Progression: 10 reps each leg on all 3 sets, then add 2.5 kg per dumbbell. This is one of the hardest progressions — be patient.',
    science: 'Unilateral training forces the gluteus medius and ankle stabilizers to work maximally to prevent pelvic tilt, building functional stability needed for fall prevention and longevity.',
  },
  {
    id: 'pushup',
    pillar: 'strength', workout: 'B',
    name: 'Push-Up (Strict Form)',
    icon: '🤸', category: 'Push',
    muscles: ['Pectoralis Major', 'Serratus Anterior', 'Triceps Brachii', 'Core'],
    sets: '3', reps: 'AMRAP to Technical Failure', rest: '90 sec',
    repRange: [10, 30], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight',
    description: 'Unique advantage over bench press: free scapular movement engages the serratus anterior — a muscle critical for shoulder health and the prevention of impingement syndromes.',
    instructions: [
      'Hands shoulder-width apart, directly below chest — not shoulders',
      'Body forms a perfectly rigid, straight line from head to heels',
      'Lower chest to 1 cm off floor — elbows at ~45 degrees to torso',
      'At bottom: full chest stretch, core braced, hips level',
      'Press up powerfully until arms are extended — scapulae spread at top',
      'Stop at technical failure — when form breaks, not just when it burns',
    ],
    progressiveOverload: 'Track total reps per session. At 3x20 with perfect form: add weight plate on back, then archer push-ups, then single-arm progressions.',
    science: 'The serratus anterior — activated uniquely in push-ups — is the critical stabilizer that prevents shoulder impingement syndrome, affecting 40% of adults over 40.',
  },
  {
    id: 'chinup',
    pillar: 'strength', workout: 'B',
    name: 'Chin-Up / Underhand Lat Pulldown',
    icon: '🏊', category: 'Pull',
    muscles: ['Latissimus Dorsi', 'Biceps Brachii', 'Core'],
    sets: '3', reps: '8–10', rest: '120 sec',
    repRange: [8, 10], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner–Intermediate', equipment: 'Pull-up bar or cable machine',
    description: 'Vertical pulling movement that develops lat width — the primary driver of torso shape. The underhand grip (supinated) increases bicep involvement and allows more natural shoulder mechanics.',
    instructions: [
      'Hang from bar with underhand (supinated) shoulder-width grip',
      'Before pulling: depress and retract shoulder blades first',
      'Pull elbows toward hips — think "elbows to back pockets"',
      'Pull until chin clears bar or chest touches bar',
      'Lower SLOWLY — 3-second descent to maximize muscle damage',
      'Full dead hang at the bottom each rep — no kipping',
    ],
    progressiveOverload: "Can't do 8? Use resistance band assistance. At 3x12: add a weight belt with plates.",
    science: 'Chin-up strength correlates directly with lat thickness and bicep mass — the key muscles that give a narrow ectomorph frame its V-taper and structural width.',
  },
  {
    id: 'lateral_raise',
    pillar: 'strength', workout: 'B',
    name: 'Dumbbell Lateral Raises',
    icon: '🙆', category: 'Shoulders',
    muscles: ['Lateral Deltoids', 'Supraspinatus'],
    sets: '3', reps: '10–12', rest: '90 sec',
    repRange: [10, 12], defaultWeight: 8, weightIncrement: 2,
    difficulty: 'Beginner', equipment: 'Dumbbells',
    description: 'Isolation exercise for the lateral deltoid head — the sole driver of shoulder width. Critical for creating the visual width that transforms a narrow ectomorph frame into a powerful silhouette.',
    instructions: [
      'Hold light dumbbells at sides, slight bend in elbows',
      'Slight forward lean at hips (15 degrees) — places load on lateral head',
      'Raise arms out to sides — pour water out of a cup at the top',
      'At top: arms level with shoulders, elbows ABOVE wrists',
      'Lower slowly in 3 seconds — do not let gravity drop them',
      'Never use momentum — strict form with lighter weight always wins',
    ],
    progressiveOverload: 'Double Progression: 12-12-12 reps, then add 2 kg. Use very strict form — this exercise is ruined by excessive weight.',
    science: 'The lateral deltoid receives minimal direct stimulus from compound pressing and must be targeted in isolation to create shoulder width — one of the most impactful improvements for the ectomorphic frame.',
  },
  {
    id: 'front_plank',
    pillar: 'strength', workout: 'B',
    name: 'Front Plank',
    icon: '📐', category: 'Core',
    muscles: ['Transverse Abdominis', 'Core Stabilizers', 'Glutes'],
    sets: '3', reps: '45–60 seconds', rest: '60 sec',
    repRange: [45, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight, mat',
    description: 'Foundational core anti-extension exercise. Builds the transverse abdominis rigidity required for safe loading of all compound movements. Critical for an ectomorph lacking intra-abdominal pressure capacity.',
    instructions: [
      'Forearms on ground, elbows directly under shoulders',
      'Body forms a perfectly straight line from head to heels',
      'Posterior pelvic tilt: tuck pelvis slightly — no sagging hips',
      'Squeeze glutes, brace abs as if about to take a punch',
      'Breathe normally throughout — do not hold breath',
      'Progression: standard plank → forearm tap → RKC plank',
    ],
    progressiveOverload: 'Add 5–10 seconds per week. At 3x90 sec, progress to RKC plank or loaded plank with plate on back.',
    science: 'Core stability is the foundational prerequisite for all compound movements and is the primary modifiable risk factor for lower back pain — the leading cause of disability worldwide.',
  },

  // ════════════════════════════════════════════════
  // ZONE 2 CARDIO
  // ════════════════════════════════════════════════
  {
    id: 'rucking',
    pillar: 'zone2', workout: null,
    name: 'Rucking (Weighted Walk)',
    icon: '🎒', category: 'Walking',
    muscles: ['Full Body', 'Cardiovascular System', 'Traps', 'Core'],
    sets: '1', reps: '40–60 min', rest: 'N/A',
    repRange: [40, 60], defaultWeight: 10, weightIncrement: 2,
    difficulty: 'Beginner', equipment: 'Backpack with weight plates',
    description: 'The most time-efficient Zone 2 modality for an ectomorph. Combines cardiovascular endurance training with functional load-bearing capacity development. Each session simultaneously builds Zone 2 fitness AND postural strength.',
    instructions: [
      'Load a backpack with 10–15% of bodyweight (start with 6–8 kg)',
      'Walk at brisk pace — aim for 3.0–3.5 mph',
      'Maintain completely upright posture — chest up, shoulders back',
      'Target heart rate: 115–130 BPM (conversational)',
      'For Lahore: Race Course (Jilani) Park 3.5-mile loop — early morning only',
      'DHA Phase 7/8 Central Park also excellent — tree-shaded, car-free',
    ],
    progressiveOverload: 'Add 2 kg of pack weight every 2 weeks. Increase duration by 5 min/week. Long-term target: carry 20 kg for 60 min.',
    science: 'Rucking provides identical mitochondrial biogenesis benefits to cycling while simultaneously loading the musculoskeletal system — addressing the ectomorph\'s need for both cardiovascular fitness and structural loading.',
  },
  {
    id: 'incline_treadmill',
    pillar: 'zone2', workout: null,
    name: 'Incline Treadmill Walk',
    icon: '🏔️', category: 'Walking',
    muscles: ['Glutes', 'Hamstrings', 'Calves', 'Cardiovascular System'],
    sets: '1', reps: '45–60 min', rest: 'N/A',
    repRange: [45, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Treadmill',
    description: 'Ideal indoor Zone 2 for Lahore summer months. Setting 10–15% incline at 3.0–3.4 mph drives HR into the 115–130 BPM Zone 2 range without the joint impact of running. Protects knee and hip joints completely.',
    instructions: [
      'Set treadmill incline to 10–15%',
      'Speed: 3.0–3.4 mph — adjust to keep HR at 115–130 BPM',
      'Hold heart rate monitor or grip sensors — verify Zone 2',
      'Do NOT hold the handrails — forces true postural engagement',
      'Talk test: speaking a full sentence requires slight effort — this is correct',
      'Must be able to sing effortlessly = Zone 1 (too easy)',
    ],
    progressiveOverload: 'Gradually increase duration to 60 min. Then increase incline to 15%. Maintain Zone 2 HR as the primary constraint.',
    science: 'Incline walking generates identical cardiovascular adaptation to flat running at much lower joint impact forces — critical for the ectomorph recovering from strength sessions.',
  },
  {
    id: 'outdoor_jog',
    pillar: 'zone2', workout: null,
    name: 'Outdoor Easy Jog',
    icon: '🏃', category: 'Running',
    muscles: ['Full Body', 'Cardiovascular System'],
    sets: '1', reps: '30–50 min', rest: 'N/A',
    repRange: [30, 50], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Running shoes',
    description: 'Easy jogging at a pace that feels "embarrassingly slow" — this is correct Zone 2. The pace must allow full conversation without any breathlessness. Optimal Lahore locations: Race Course Park (Jilani) 3.5-mile loop, DHA Phase 8 Central Park.',
    instructions: [
      'Lahore outdoor rule: ONLY before 7:00 AM or after 7:30 PM',
      'Avoid outdoor jogging May–September (heat + AQI risk)',
      'Pace feels embarrassingly slow — this is intentional and correct',
      'Conversational test: speak in full sentences with slight vocal effort',
      'If gasping or fragmenting sentences: slow down immediately',
      'Aim for 170–180 steps/min cadence even at slow pace',
    ],
    progressiveOverload: 'Add 5 min/week. Progress from walk-jog intervals to continuous jog at Zone 2 HR.',
    science: 'Zone 2 jogging at this specific physiological intensity maximally activates the lactate shuttle mechanism — a marker of elite mitochondrial efficiency.',
  },

  // ════════════════════════════════════════════════
  // HIIT — NORWEGIAN 4x4
  // ════════════════════════════════════════════════
  {
    id: 'norwegian_4x4',
    pillar: 'hiit', workout: null,
    name: 'Norwegian 4x4 Intervals',
    icon: '🇳🇴', category: 'Interval Training',
    muscles: ['Cardiovascular System', 'Full Body'],
    sets: '4', reps: '4 min on / 3 min off', rest: '3 min active recovery',
    repRange: [4, 4], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Advanced', equipment: 'Treadmill (incline) or Rowing Ergometer',
    description: 'The gold-standard VO2 Max protocol, validated by Dr. Jan Helgerud. Forces the heart to maintain near-maximum stroke volume for extended periods, inducing eccentric left ventricular hypertrophy. One of the most potent interventions in all of exercise science.',
    instructions: [
      'Warm-Up (10 min): Easy pace, 60–70% max HR',
      'Interval 1 (4 min): Hard effort, 85–95% max HR — speech physically impossible',
      'Recovery 1 (3 min): Slow jog/walk — DO NOT stop completely',
      'Interval 2 (4 min): Match exact output of Interval 1',
      'Recovery 2 (3 min): Active lactate clearance — keep moving',
      'Interval 3 (4 min): Psychological and physiological peak',
      'Recovery 3 (3 min): Continuous lactate clearance',
      'Interval 4 (4 min): Final push — maximize cumulative time near max cardiac output',
      'Cool-Down (5 min): Light movement — return to homeostasis',
    ],
    progressiveOverload: 'Track average HR during work intervals. Aim to sustain higher HR at same perceived effort each week. Adaptation shows as running faster for the same HR over months.',
    science: 'Norwegian 4x4 is the most studied VO2 Max protocol on earth. RCTs show 10% VO2 Max gains in 8 weeks. Each 1 ml/kg/min improvement equals approximately 45 additional days of life expectancy.',
  },
  {
    id: 'incline_hiit',
    pillar: 'hiit', workout: null,
    name: 'Incline Treadmill HIIT',
    icon: '⚡', category: 'Interval Training',
    muscles: ['Legs', 'Cardiovascular System'],
    sets: '4', reps: '4 min high incline + 3 min easy', rest: '3 min walk',
    repRange: [4, 4], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Intermediate', equipment: 'Treadmill',
    description: 'Treadmill-based implementation of the Norwegian 4x4 using incline instead of pure speed. Drives HR into 85–95% range while protecting joints from high-impact sprint forces.',
    instructions: [
      '10-min incline walk warm-up at 5–8% grade',
      'Work interval: 10–15% incline at 4.5–6 mph (adjust until 85–95% HR)',
      'Recovery: reduce incline to 1–2%, slow to 2.5 mph',
      'Repeat 4 intervals — track peak HR each interval',
      'Never grab the handrails — compromises intensity',
      '5-min flat cool-down walk',
    ],
    progressiveOverload: 'Increase incline or speed each week while maintaining the same 4-interval structure.',
    science: 'Incline-based HIIT achieves identical cardiac adaptations to sprint HIIT at significantly lower hamstring injury risk — the most common HIIT injury in untrained individuals.',
  },

  // ════════════════════════════════════════════════
  // MOBILITY — 19-MINUTE DAILY PROTOCOL
  // ════════════════════════════════════════════════
  {
    id: 'arm_circles',
    pillar: 'mobility', workout: null,
    name: 'Arm Circles',
    icon: '🔄', category: 'Phase 1 — Dynamic Warm-Up',
    muscles: ['Glenohumeral Joint', 'Rotator Cuff', 'Deltoids'],
    sets: '1', reps: '60 sec (30 each direction)', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight',
    description: 'Bilateral arm circumduction to progressively warm the glenohumeral joints and rotator cuff musculature before loading.',
    instructions: [
      'Arms extended out to sides at shoulder height',
      'Make small circles forward — gradually increase diameter',
      'After 30 seconds: reverse direction',
      'Feel the synovial fluid warming and lubricating the joint',
    ],
    progressiveOverload: 'Increase circle diameter and speed over weeks.',
    science: 'Synovial fluid viscosity decreases with temperature — active joint warm-up reduces friction and cartilage wear during loading.',
  },
  {
    id: 'leg_swings',
    pillar: 'mobility', workout: null,
    name: 'Leg Swings',
    icon: '🦵', category: 'Phase 1 — Dynamic Warm-Up',
    muscles: ['Hip Flexors', 'Adductors', 'Gluteus Medius', 'Hamstrings'],
    sets: '1', reps: '60 sec (each leg, forward and lateral)', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight (wall for balance)',
    description: 'Forward, backward, and lateral sweeping motions targeting the hip flexors, adductors, and gluteus medius through their full physiological range.',
    instructions: [
      'Stand next to wall — place one hand on it for balance',
      'Swing one leg forward and backward in a pendulum motion',
      'Gradually increase the range with each swing',
      'After 15 swings: turn and swing laterally (out to side)',
    ],
    progressiveOverload: 'Increase range of motion with each session.',
    science: 'Dynamic leg swings improve hip flexor extensibility — the #1 cause of anterior pelvic tilt and lumbar pain in sedentary adults.',
  },
  {
    id: 'torso_twists',
    pillar: 'mobility', workout: null,
    name: 'Torso Twists',
    icon: '🌀', category: 'Phase 1 — Dynamic Warm-Up',
    muscles: ['Thoracic Spine', 'Obliques', 'Multifidus'],
    sets: '1', reps: '60 sec', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight',
    description: 'Gentle rhythmic rotational kinematics to mobilize the stiff thoracic spine region. Critical for a tall ectomorph who commonly develops kyphosis.',
    instructions: [
      'Stand with feet shoulder-width, arms crossed over chest',
      'Rotate torso left and right rhythmically — from the thoracic spine',
      'Keep hips square — this is thoracic rotation, not lumbar',
      'Gradually increase range with each rotation',
    ],
    progressiveOverload: 'Increase rotation depth and speed.',
    science: 'Thoracic immobility forces the lumbar spine to compensate during rotation, increasing disc injury risk significantly.',
  },
  {
    id: 'neck_circles',
    pillar: 'mobility', workout: null,
    name: 'Neck Circles',
    icon: '🔵', category: 'Phase 1 — Dynamic Warm-Up',
    muscles: ['Upper Trapezius', 'Levator Scapulae', 'Cervical Extensors'],
    sets: '1', reps: '60 sec (30 sec each direction)', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight',
    description: 'Slow, meticulously controlled cervical rotation to alleviate accumulated tension in the upper trapezius and levator scapulae. Move slowly — never forcefully.',
    instructions: [
      'Move slowly and deliberately — never forcefully',
      'Lower chin to chest, roll right ear to shoulder, head back, left ear',
      'Avoid any painful positions — reduce range if needed',
      '30 seconds clockwise, then 30 seconds counterclockwise',
    ],
    progressiveOverload: 'Gradual range increase over weeks as tension releases.',
    science: 'Forward head posture compresses cervical nerves and increases upper trapezius load by up to 4x — daily neck mobility prevents this chronic tension pattern.',
  },
  {
    id: 'shoulder_rolls',
    pillar: 'mobility', workout: null,
    name: 'Shoulder Rolls',
    icon: '🌐', category: 'Phase 2 — Core Circuit',
    muscles: ['Trapezius', 'Serratus Anterior', 'Scapular Stabilizers'],
    sets: '1', reps: '60 sec', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight',
    description: 'Focused elevation, retraction, depression, and protraction of the scapulae across the ribcage. Restores full scapular rhythm and prevents the fixed, elevated shoulder pattern of tall, lean individuals.',
    instructions: [
      'Roll shoulders backward in large, slow circles',
      'Feel: up (elevation) → back (retraction) → down (depression) → forward (protraction)',
      'Emphasize the "back and down" phase — this corrects posture',
      'After 30 seconds: reverse the circle direction',
    ],
    progressiveOverload: 'Increase range and slow the movement down.',
    science: 'Scapular dyskinesis (abnormal scapular movement) is present in 70% of patients with shoulder impingement — daily shoulder rolls restore normal scapulohumeral rhythm.',
  },
  {
    id: 'cat_cow',
    pillar: 'mobility', workout: null,
    name: 'Cat-Cow Stretch',
    icon: '🐱', category: 'Phase 2 — Core Circuit',
    muscles: ['Thoracic Spine', 'Lumbar Spine', 'Intervertebral Discs'],
    sets: '1', reps: '60 sec (continuous flow)', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Mat',
    description: 'Quadruped spinal flexion and extension. Promotes cerebrospinal fluid circulation and maintains the hydration of the intervertebral discs — critically preventing disc degeneration.',
    instructions: [
      'Start on hands and knees — wrists under shoulders, knees under hips',
      'Cow: inhale — drop belly down, lift head and tailbone up',
      'Cat: exhale — round spine up toward ceiling, tuck chin and pelvis',
      'Flow smoothly between positions — let breath guide the movement',
    ],
    progressiveOverload: 'Deepen range of spinal flexion/extension over weeks.',
    science: 'The intervertebral discs are avascular — they receive nutrients only through the pumping action of spinal movement. Daily cat-cow hydrates the discs and prevents degenerative disc disease.',
  },
  {
    id: 'plank_twists',
    pillar: 'mobility', workout: null,
    name: 'Plank Twists',
    icon: '📐', category: 'Phase 2 — Core Circuit',
    muscles: ['Obliques', 'Transverse Abdominis', 'Thoracic Rotators'],
    sets: '1', reps: '60 sec', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Mat',
    description: 'Transverse plane core activation that links upper and lower body mechanics. Builds rotational stability while maintaining spinal neutrality.',
    instructions: [
      'Start in a push-up position — hands under shoulders',
      'Rotate one arm up toward ceiling, opening chest to the side',
      'Follow the arm with your eyes — feel the thoracic rotation',
      'Return to plank and repeat on the other side alternately',
    ],
    progressiveOverload: 'Slow down the rotation; pause at end range 2 seconds.',
    science: 'Rotational core stability is the key missing element in most gym programs — it transfers directly to sport performance and spinal injury resilience.',
  },
  {
    id: 'childs_pose',
    pillar: 'mobility', workout: null,
    name: "Child's Pose",
    icon: '🧎', category: 'Phase 2 — Core Circuit',
    muscles: ['Latissimus Dorsi', 'Lumbar Fascia', 'Thoracic Extensors'],
    sets: '1', reps: '60 sec hold', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Mat',
    description: 'Deeply restorative posture that elongates the latissimus dorsi and stretches the dense lumbar fascia. Essential counter to the demands of farmer\'s carries and loaded movements.',
    instructions: [
      'Kneel, sit back onto heels, extend arms forward on floor',
      'Forehead rests on floor — if it does not, use a folded towel',
      'Breathe deeply into your back — feel ribs expand outward',
      'Walk hands out further to increase lat stretch',
    ],
    progressiveOverload: 'Walk hands further out; try the prayer stretch variation with one arm over.',
    science: 'The thoracolumbar fascia connects the latissimus dorsi to the opposite gluteus — child\'s pose releases this cross-body tension pattern critical for loaded movement recovery.',
  },
  {
    id: 'hip_circles_mob',
    pillar: 'mobility', workout: null,
    name: 'Hip Circles',
    icon: '⭕', category: 'Phase 2 — Core Circuit',
    muscles: ['Hip Joint Capsule', 'Hip Flexors', 'Glutes', 'Adductors'],
    sets: '1', reps: '60 sec (30 each direction)', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight',
    description: 'Closed-chain pelvic circumduction to maintain hip joint centration and lubrication of the hip capsule.',
    instructions: [
      'Stand with feet shoulder-width, hands on hips',
      'Make large circles with your pelvis — as if hula-hooping',
      '30 seconds in each direction',
      'Maximize the range in all four quadrants of movement',
    ],
    progressiveOverload: 'Increase circle size and add single-leg hip circles.',
    science: 'Hip joint centration — maintaining the femoral head centered in the acetabulum — prevents labral tears and the cartilage degradation that leads to hip osteoarthritis.',
  },
  {
    id: 'ankle_circles_mob',
    pillar: 'mobility', workout: null,
    name: 'Ankle Circles',
    icon: '🦶', category: 'Phase 2 — Core Circuit',
    muscles: ['Ankle Joint', 'Achilles Tendon', 'Peroneals'],
    sets: '1', reps: '60 sec (30 each ankle)', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight',
    description: 'Full-range dorsiflexion, plantarflexion, inversion, and eversion. Vital for preventing Achilles tendon tightening and plantar fasciitis — two of the most common and debilitating lower-limb injuries.',
    instructions: [
      'Sit or stand — lift one foot off the floor',
      'Rotate ankle through the full range in slow circles',
      'Include all four motions: point, flex, invert, evert',
      'Switch to other ankle after 30 seconds',
    ],
    progressiveOverload: 'Add resistance band around foot for loaded ankle circles.',
    science: 'Ankle dorsiflexion restriction is the most common biomechanical limitation in squatting patterns and directly increases injury risk through compensatory knee valgus.',
  },
  {
    id: 'toe_touches',
    pillar: 'mobility', workout: null,
    name: 'Toe Touches (Dynamic)',
    icon: '🖐️', category: 'Phase 2 — Core Circuit',
    muscles: ['Hamstrings', 'Lumbar Fascia', 'Calves'],
    sets: '1', reps: '60 sec (rhythmic bouncing)', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight',
    description: 'Dynamic rhythmic elongation of the hamstring complex. The bouncing motion uses the stretch reflex to safely increase range over time.',
    instructions: [
      'Stand with feet hip-width or together',
      'Bend forward from hips — reach toward toes',
      'Gently bounce up and down at the end range',
      'Keep knees soft — not locked out — to protect hamstrings',
    ],
    progressiveOverload: 'Aim to touch the floor with fingertips, then palms. Advance to standing forward fold hold.',
    science: 'Dynamic hamstring stretching improves hip flexion range of motion critical for RDL depth and running mechanics.',
  },
  {
    id: 'quad_stretch',
    pillar: 'mobility', workout: null,
    name: 'Quad Stretch (Static)',
    icon: '🏃', category: 'Phase 3 — Static Integration',
    muscles: ['Rectus Femoris', 'Quadriceps', 'Hip Flexors'],
    sets: '1', reps: '60 sec each side', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight (wall for balance)',
    description: 'Standing unilateral knee flexion, gently pulling heel toward glutes. Lengthens the rectus femoris that crosses both the knee and hip joints.',
    instructions: [
      'Stand on one leg — hold wall for balance if needed',
      'Pull heel toward glutes — hold at ankle or foot, not the knee',
      'Stand tall — posterior pelvic tilt for deeper stretch',
      'Breathe deeply — relax into the stretch on each exhale',
    ],
    progressiveOverload: 'Perform without wall support. Add slight forward lean to increase hip flexor stretch.',
    science: 'The rectus femoris simultaneously crosses the hip and knee — tightness causes anterior knee pain and limits hip extension critical for glute activation.',
  },
  {
    id: 'hamstring_stretch_static',
    pillar: 'mobility', workout: null,
    name: 'Hamstring Stretch (Static)',
    icon: '🦴', category: 'Phase 3 — Static Integration',
    muscles: ['Hamstrings', 'Posterior Calves'],
    sets: '1', reps: '60 sec each side', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Mat',
    description: 'Seated unilateral reach isolating the posterior thigh without compromising the lower back. Maintains RDL depth and posterior chain flexibility.',
    instructions: [
      'Sit with one leg extended, other bent with foot against inner thigh',
      'Hinge forward from the hips — NOT from the waist',
      'Reach toward extended foot — feel stretch in hamstring, not back',
      'Flex foot toward ceiling to increase soleus involvement',
    ],
    progressiveOverload: 'Use a towel around the foot to reach further. Progress to standing forward fold.',
    science: 'Hamstring tightness is strongly associated with both lumbar disc herniation and anterior knee pain syndrome.',
  },
  {
    id: 'calf_stretch',
    pillar: 'mobility', workout: null,
    name: 'Calf Stretch (Gastrocnemius + Soleus)',
    icon: '🦿', category: 'Phase 3 — Static Integration',
    muscles: ['Gastrocnemius', 'Soleus', 'Achilles Tendon'],
    sets: '1', reps: '60 sec each side', rest: 'None',
    repRange: [60, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Wall',
    description: 'Standing gastrocnemius and soleus stretch against a wall. Pressing the rear heel firmly into the ground maintains full Achilles and plantar fascia health.',
    instructions: [
      'Place foot against wall or step, heel grounded, toe elevated',
      'Lean forward to stretch gastrocnemius (straight back leg)',
      'Then bend back knee slightly to target soleus deeper',
      'Hold 30 sec straight-knee version, 30 sec bent-knee version',
    ],
    progressiveOverload: 'Increase lean distance. Add body weight over time.',
    science: 'Calf tightness limits ankle dorsiflexion — the most common biomechanical source of squat depth limitations and Achilles tendinopathy.',
  },
  {
    id: 'diaphragmatic_breathing',
    pillar: 'mobility', workout: null,
    name: 'Deep Diaphragmatic Breathing',
    icon: '🌬️', category: 'Phase 3 — Static Integration',
    muscles: ['Diaphragm', 'Autonomic Nervous System', 'Vagus Nerve'],
    sets: '1', reps: '5 cycles (5-sec inhale, 2-sec hold, 7-sec exhale)', rest: 'None',
    repRange: [5, 5], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'None',
    description: 'Nasal inhalation deep into belly, brief breath-hold, prolonged controlled oral exhalation. Activates the vagus nerve and shifts the autonomic nervous system into parasympathetic (recovery) mode.',
    instructions: [
      'Lie on back or sit comfortably',
      'Inhale through nose for 5 seconds — belly rises, not chest',
      'Hold breath gently for 2 seconds',
      'Exhale through mouth slowly for 7 seconds — belly falls completely',
      'Repeat 5–8 cycles — feel heart rate decelerate with each exhale',
    ],
    progressiveOverload: 'Extend exhale to 8–10 seconds as parasympathetic capacity improves.',
    science: 'Prolonged exhalation stimulates the vagus nerve — directly activating the parasympathetic nervous system and accelerating post-workout recovery and cortisol reduction.',
  },

  // ════════════════════════════════════════════════
  // BALANCE & PROPRIOCEPTION
  // ════════════════════════════════════════════════
  {
    id: 'single_leg_stand',
    pillar: 'balance', workout: null,
    name: 'Single-Leg Stand',
    icon: '🦩', category: 'Static Balance',
    muscles: ['Gluteus Medius', 'Ankle Stabilizers', 'Transverse Abdominis'],
    sets: '3', reps: '30–60 sec each leg', rest: '15 sec',
    repRange: [30, 60], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight',
    description: 'The fundamental longevity balance test. Inability to hold 10 seconds = 84% higher all-cause mortality risk. Eyes-closed progression exponentially increases neurological demand by removing the visual feedback loop.',
    instructions: [
      'Stand near wall initially for safety',
      'Shift weight fully onto one leg — lift other foot 6 inches',
      'Eyes OPEN: Fix gaze on a fixed point on the wall',
      'Rigid upright posture — do not lean into standing leg',
      'PROGRESSION: Once stable, close eyes completely',
      'Eyes closed: brain must use only vestibular and proprioceptive systems',
    ],
    progressiveOverload: 'Progress path: 30s eyes open → 60s eyes open → 30s eyes closed → 60s eyes closed → on folded mat → eyes closed on mat → add head turns.',
    science: 'Araujo et al., 2022 (BJSM): inability to stand on one leg for 10 seconds associated with 84% higher all-cause mortality, independent of age, sex, BMI, and comorbidities.',
  },
  {
    id: 'tandem_walk',
    pillar: 'balance', workout: null,
    name: 'Tandem Heel-Toe Walk',
    icon: '👣', category: 'Dynamic Balance',
    muscles: ['Core', 'Ankle Stabilizers', 'Hip Stabilizers'],
    sets: '3', reps: '10 meters each direction', rest: '15 sec',
    repRange: [10, 10], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Open floor (tape line optional)',
    description: 'Walking with heel directly touching toes of rear foot. Dramatically narrows base of support, training lateral ankle and hip stabilizers. The same test used in neurological examinations.',
    instructions: [
      'Place a straight tape line on the floor if available',
      'Place right heel directly touching left toes',
      'Then left heel touching right toes — continue slowly forward',
      'Look forward at a fixed point — NOT at your feet',
      'Arms out to sides initially for counterbalance',
      'Progress: arms at sides → eyes closed → holding light object',
    ],
    progressiveOverload: 'Eyes open → arms at sides → eyes closed → while turning head side to side → while carrying light weights.',
    science: 'Tandem gait speed and accuracy are standard neurological screening metrics — slower speeds predict cognitive decline and fall incidence in aging populations.',
  },
  {
    id: 'weight_shifts',
    pillar: 'balance', workout: null,
    name: 'Lateral Weight Shifts',
    icon: '⚖️', category: 'Dynamic Balance',
    muscles: ['Hip Stabilizers', 'Core', 'Ankle Complex'],
    sets: '2', reps: '10 slow shifts each direction', rest: '15 sec',
    repRange: [10, 10], defaultWeight: 0, weightIncrement: 0,
    difficulty: 'Beginner', equipment: 'Bodyweight',
    description: 'Standing with feet shoulder-width, systematically transferring full body weight from left to right leg without jerky motions. Ensures dynamic center-of-gravity control during lateral movement.',
    instructions: [
      'Stand with feet shoulder-width apart',
      'Slowly shift ALL your weight onto right leg over 5 seconds',
      'Feel the right hip stabilizers activate to prevent pelvic drop',
      'Slowly transfer to left leg over 5 seconds',
      'Eventually lift non-weight-bearing foot slightly off floor',
    ],
    progressiveOverload: 'Hold each position longer. Progress to single-leg stands between shifts.',
    science: 'Dynamic lateral weight transfer trains the gluteus medius eccentric control mechanism — the primary muscle preventing falls during walking and stair descent.',
  },
];

/* ===================================================
   5-DAY WEEKLY PROGRAM
   Mon=Strength A, Tue=Zone2, Wed=Strength B,
   Thu=HIIT, Fri=Strength A/B alternating
   Sat=Zone2 Long, Sun=Active Recovery
   Mobility + Balance: DAILY (every day)
=================================================== */
const WEEKLY_PROGRAM = [
  {
    day: 'Mon', dayFull: 'Monday', dayIndex: 1,
    primary: 'strength',
    sessions: [
      { pillar: 'strength', name: 'Strength A', duration: 60, icon: '💪',
        description: 'Goblet Squat → DB Bench → DB RDL → DB Row → Farmers Carry',
        color: 'var(--strength)', workout: 'A' },
      { pillar: 'mobility', name: '19-Min Mobility', duration: 19, icon: '🧘',
        description: 'Full 19-minute daily mobility routine (Phases 1, 2 and 3)',
        color: 'var(--mobility)', workout: null },
      { pillar: 'balance', name: 'Balance Drills', duration: 5, icon: '🎯',
        description: 'Single-leg stand + tandem walk + weight shifts',
        color: 'var(--balance)', workout: null },
    ]
  },
  {
    day: 'Tue', dayFull: 'Tuesday', dayIndex: 2,
    primary: 'zone2',
    sessions: [
      { pillar: 'zone2', name: 'Zone 2 Cardio', duration: 45, icon: '🚶',
        description: 'Rucking or incline treadmill walk at 115–130 BPM conversational pace',
        color: 'var(--zone2)', workout: null },
      { pillar: 'mobility', name: '19-Min Mobility', duration: 19, icon: '🧘',
        description: 'Full 19-minute daily mobility routine',
        color: 'var(--mobility)', workout: null },
      { pillar: 'balance', name: 'Balance Drills', duration: 5, icon: '🎯',
        description: 'Single-leg stand eyes open and eyes closed progression',
        color: 'var(--balance)', workout: null },
    ]
  },
  {
    day: 'Wed', dayFull: 'Wednesday', dayIndex: 3,
    primary: 'strength',
    sessions: [
      { pillar: 'strength', name: 'Strength B', duration: 60, icon: '💪',
        description: 'Bulgarian Split Squat → Push-Up → Chin-Up → Lateral Raise → Plank',
        color: 'var(--strength)', workout: 'B' },
      { pillar: 'mobility', name: '19-Min Mobility', duration: 19, icon: '🧘',
        description: 'Full 19-minute daily mobility routine',
        color: 'var(--mobility)', workout: null },
      { pillar: 'balance', name: 'Balance Drills', duration: 5, icon: '🎯',
        description: 'Tandem heel-toe walk + weight shifts',
        color: 'var(--balance)', workout: null },
    ]
  },
  {
    day: 'Thu', dayFull: 'Thursday', dayIndex: 4,
    primary: 'hiit',
    sessions: [
      { pillar: 'hiit', name: 'Norwegian 4x4', duration: 38, icon: '⚡',
        description: 'Norwegian 4x4: 10min warmup + 4x(4min @85-95% HR / 3min active recovery) + 5min cooldown',
        color: 'var(--hiit)', workout: null },
      { pillar: 'mobility', name: '19-Min Mobility', duration: 19, icon: '🧘',
        description: 'Full 19-minute daily mobility routine',
        color: 'var(--mobility)', workout: null },
      { pillar: 'balance', name: 'Balance Drills', duration: 5, icon: '🎯',
        description: 'Single-leg stand — eyes closed progression',
        color: 'var(--balance)', workout: null },
    ]
  },
  {
    day: 'Fri', dayFull: 'Friday', dayIndex: 5,
    primary: 'strength',
    sessions: [
      { pillar: 'strength', name: 'Strength A/B', duration: 60, icon: '💪',
        description: 'Alternates each Friday: Week 1=Workout A, Week 2=Workout B',
        color: 'var(--strength)', workout: 'AB' },
      { pillar: 'mobility', name: '19-Min Mobility', duration: 19, icon: '🧘',
        description: 'Full 19-minute daily mobility routine',
        color: 'var(--mobility)', workout: null },
      { pillar: 'balance', name: 'Balance Drills', duration: 5, icon: '🎯',
        description: 'Full balance circuit — single-leg + tandem + weight shifts',
        color: 'var(--balance)', workout: null },
    ]
  },
  {
    day: 'Sat', dayFull: 'Saturday', dayIndex: 6,
    primary: 'zone2',
    sessions: [
      { pillar: 'zone2', name: 'Long Zone 2', duration: 60, icon: '🚶',
        description: 'Long outdoor rucking session at Race Course Park or DHA (early AM only)',
        color: 'var(--zone2)', workout: null },
      { pillar: 'mobility', name: '19-Min Mobility', duration: 19, icon: '🧘',
        description: 'Full 19-minute daily mobility routine',
        color: 'var(--mobility)', workout: null },
      { pillar: 'balance', name: 'Balance Drills', duration: 5, icon: '🎯',
        description: 'Full balance circuit',
        color: 'var(--balance)', workout: null },
    ]
  },
  {
    day: 'Sun', dayFull: 'Sunday', dayIndex: 0,
    primary: 'recovery',
    sessions: [
      { pillar: 'zone2', name: 'Active Recovery', duration: 20, icon: '🌿',
        description: 'Light walking only — 10-min post-meal walks (x2). No elevated HR.',
        color: 'var(--zone2)', workout: null },
      { pillar: 'mobility', name: '19-Min Mobility', duration: 19, icon: '🧘',
        description: 'Full 19-minute daily mobility routine — extra time in Phase 3 parasympathetic breathing',
        color: 'var(--mobility)', workout: null },
      { pillar: 'balance', name: 'Balance Drills', duration: 5, icon: '🎯',
        description: 'Slow, meditative balance practice — eyes closed single-leg',
        color: 'var(--balance)', workout: null },
    ]
  },
];

/* ===================================================
   QUICK START TEMPLATES
=================================================== */
const QUICK_STARTS = [
  {
    id: 'strength_a',
    name: 'Strength A — Push/Pull/Hinge',
    pillar: 'strength',
    icon: '💪',
    duration: 60,
    workout: 'A',
    exercises: ['goblet_squat', 'db_bench_press', 'db_rdl', 'db_row', 'farmers_carry'],
  },
  {
    id: 'strength_b',
    name: 'Strength B — Unilateral/Pull/Push',
    pillar: 'strength',
    icon: '🦵',
    duration: 60,
    workout: 'B',
    exercises: ['bss', 'pushup', 'chinup', 'lateral_raise', 'front_plank'],
  },
  {
    id: 'norwegian_session',
    name: 'Norwegian 4x4 HIIT',
    pillar: 'hiit',
    icon: '🇳🇴',
    duration: 38,
    workout: null,
    exercises: ['norwegian_4x4'],
  },
  {
    id: 'incline_hiit_session',
    name: 'Incline Treadmill HIIT',
    pillar: 'hiit',
    icon: '⚡',
    duration: 38,
    workout: null,
    exercises: ['incline_hiit'],
  },
  {
    id: 'zone2_rucking',
    name: 'Zone 2 — Rucking',
    pillar: 'zone2',
    icon: '🎒',
    duration: 45,
    workout: null,
    exercises: ['rucking'],
  },
  {
    id: 'zone2_treadmill',
    name: 'Zone 2 — Incline Walk',
    pillar: 'zone2',
    icon: '🏔️',
    duration: 45,
    workout: null,
    exercises: ['incline_treadmill'],
  },
  {
    id: 'zone2_outdoor',
    name: 'Zone 2 — Outdoor Jog',
    pillar: 'zone2',
    icon: '🏃',
    duration: 40,
    workout: null,
    exercises: ['outdoor_jog'],
  },
  {
    id: 'mobility_19',
    name: '19-Min Daily Mobility',
    pillar: 'mobility',
    icon: '🧘',
    duration: 19,
    workout: null,
    exercises: [
      'arm_circles','leg_swings','torso_twists','neck_circles',
      'shoulder_rolls','cat_cow','plank_twists','childs_pose',
      'hip_circles_mob','ankle_circles_mob','toe_touches',
      'quad_stretch','hamstring_stretch_static','calf_stretch','diaphragmatic_breathing'
    ],
  },
  {
    id: 'balance_5',
    name: 'Daily Balance Drills',
    pillar: 'balance',
    icon: '🎯',
    duration: 5,
    workout: null,
    exercises: ['single_leg_stand', 'tandem_walk', 'weight_shifts'],
  },
];

/* ===================================================
   NORWEGIAN 4x4 INTERVAL STRUCTURE
   Used by the interval timer in the HIIT session
=================================================== */
const NORWEGIAN_4X4_PHASES = [
  { name: 'Warm-Up', duration: 600, type: 'warmup',   icon: '🌡️', instruction: 'Easy pace — 60-70% max HR. Build a sweat.' },
  { name: 'Interval 1', duration: 240, type: 'work',    icon: '🔥', instruction: '85-95% max HR. Speech impossible. Push hard!' },
  { name: 'Recovery 1', duration: 180, type: 'rest',    icon: '🌊', instruction: 'Active recovery — slow jog/walk. DO NOT stop.' },
  { name: 'Interval 2', duration: 240, type: 'work',    icon: '🔥', instruction: 'Match Interval 1 output. Stay above 85% HR.' },
  { name: 'Recovery 2', duration: 180, type: 'rest',    icon: '🌊', instruction: 'Active recovery — breathe, keep moving.' },
  { name: 'Interval 3', duration: 240, type: 'work',    icon: '🔥', instruction: 'Psychological peak. This is where you grow.' },
  { name: 'Recovery 3', duration: 180, type: 'rest',    icon: '🌊', instruction: 'Active recovery — almost there.' },
  { name: 'Interval 4', duration: 240, type: 'work',    icon: '🔥', instruction: 'Final push! Max cumulative time at max cardiac output.' },
  { name: 'Cool-Down',  duration: 300, type: 'cooldown',icon: '❄️', instruction: 'Light movement. Return to homeostasis. Great work.' },
];

/* ===================================================
   19-MIN MOBILITY PHASE STRUCTURE
   Used by the timed mobility session
=================================================== */
const MOBILITY_PHASES = [
  { phase: 1, name: 'Dynamic Warm-Up', duration: 300, exercises: ['arm_circles','leg_swings','torso_twists','neck_circles'], color: '#f97316' },
  { phase: 2, name: 'Core Circuit',    duration: 540, exercises: ['shoulder_rolls','cat_cow','plank_twists','childs_pose','hip_circles_mob','ankle_circles_mob','toe_touches','arm_circles','leg_swings'], color: '#a78bfa' },
  { phase: 3, name: 'Static + Breathing', duration: 300, exercises: ['quad_stretch','hamstring_stretch_static','calf_stretch','diaphragmatic_breathing'], color: '#38bdf8' },
];

/* ===================================================
   HELPERS
=================================================== */
function getExercisesByPillar(pillarId) {
  return EXERCISES.filter(e => e.pillar === pillarId);
}

function getExercisesByWorkout(workout) {
  return EXERCISES.filter(e => e.workout === workout);
}

function getExerciseById(id) {
  return EXERCISES.find(e => e.id === id);
}

function getPillarColor(pillarId) {
  return PILLARS[pillarId]?.color || '#888';
}

function getPillarIcon(pillarId) {
  return PILLARS[pillarId]?.icon || '❓';
}

function getPillarName(pillarId) {
  return PILLARS[pillarId]?.name || pillarId;
}

function getPillarBadgeClass(pillarId) {
  return PILLARS[pillarId]?.badgeClass || '';
}

function getTodayProgram() {
  const dayIndex = new Date().getDay(); // 0=Sun
  return WEEKLY_PROGRAM.find(d => d.dayIndex === dayIndex) || WEEKLY_PROGRAM[6];
}

function getWeeklyProgramByDayIndex(dayIndex) {
  return WEEKLY_PROGRAM.find(d => d.dayIndex === dayIndex) || WEEKLY_PROGRAM[6];
}
