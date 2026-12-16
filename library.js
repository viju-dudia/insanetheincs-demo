    const CATEGORIES = ['Calisthenics', 'Gym', 'Yoga', 'Functional'];

    const EXERCISE_LIBRARY = [
      // =====================================================================
      // 1. CALISTHENICS (6 WORKOUTS)
      // =====================================================================
      {
        id: 'ex-1',
        name: 'Muscle-Up Transitions',
        category: 'Calisthenics',
        difficulty: 'Advanced',
        icon: 'flame',
        demoStyle: 'pull',
        muscles: 'Lats • Chest • Triceps',
        prescription: '4 Sets × 5 Reps',
        type: 'reps',
        defaultSets: 4,
        defaultRepsOrSec: 5,
        defaultWeightKg: 0,
        cues: [
          'Initiate with a tight hollow-body swing slightly ahead of the bar.',
          'Pull explosively to lower chest while driving elbows back.',
          'Rotate wrists quickly over the bar into a deep straight-bar dip.'
        ]
      },
      {
        id: 'ex-2',
        name: 'Front Lever Tuck Hold',
        category: 'Calisthenics',
        difficulty: 'Intermediate',
        icon: 'shield',
        demoStyle: 'lever',
        muscles: 'Latissimus Dorsi • Core • Rear Delts',
        prescription: '4 Sets × 15s Hold',
        type: 'hold',
        defaultSets: 4,
        defaultRepsOrSec: 15,
        defaultWeightKg: 0,
        cues: [
          'Lock elbows completely and depress shoulders away from ears.',
          'Pull knees tightly toward chest while keeping hips at shoulder height.',
          'Engage lats as if trying to bend the bar downward toward your hips.'
        ]
      },
      {
        id: 'ex-3',
        name: 'Handstand Wall Push-Ups',
        category: 'Calisthenics',
        difficulty: 'Advanced',
        icon: 'compass',
        demoStyle: 'handstand',
        muscles: 'Anterior Delts • Triceps • Upper Traps',
        prescription: '4 Sets × 6 Reps',
        type: 'reps',
        defaultSets: 4,
        defaultRepsOrSec: 6,
        defaultWeightKg: 0,
        cues: [
          'Stack hands shoulder-width apart 6 inches from the wall with fingers spread.',
          'Lower head forward to form a tripod with your hands at the bottom.',
          'Press straight up and push shoulders tall into full scapular elevation.'
        ]
      },
      {
        id: 'ex-4',
        name: 'L-Sit Compression Hold',
        category: 'Calisthenics',
        difficulty: 'Intermediate',
        icon: 'anchor',
        demoStyle: 'lsit',
        muscles: 'Hip Flexors • Transverse Abdominis • Triceps',
        prescription: '4 Sets × 20s Hold',
        type: 'hold',
        defaultSets: 4,
        defaultRepsOrSec: 20,
        defaultWeightKg: 0,
        cues: [
          'Press palms or parallettes down hard to depress your shoulder blades.',
          'Lock knees straight and point toes forward above hip level.',
          'Breathe steadily behind a braced core without rounding upper back.'
        ]
      },
      {
        id: 'ex-5',
        name: 'Pistol Squat Progressions',
        category: 'Calisthenics',
        difficulty: 'Intermediate',
        icon: 'trending-down',
        demoStyle: 'squat',
        muscles: 'Quads • Glutes • Ankle Mobility',
        prescription: '4 Sets × 6 Reps/Leg',
        type: 'reps',
        defaultSets: 4,
        defaultRepsOrSec: 6,
        defaultWeightKg: 0,
        cues: [
          'Extend non-working leg straight forward with quad locked.',
          'Sit hips back and down while keeping your heel planted firmly.',
          'Drive through mid-foot to stand tall without collapsing knee inward.'
        ]
      },
      {
        id: 'ex-6',
        name: 'Archer Push-Ups',
        category: 'Calisthenics',
        difficulty: 'Beginner',
        icon: 'maximize-2',
        demoStyle: 'pushup',
        muscles: 'Pectorals • Anterior Delts • Core',
        prescription: '4 Sets × 8 Reps',
        type: 'reps',
        defaultSets: 4,
        defaultRepsOrSec: 8,
        defaultWeightKg: 0,
        cues: [
          'Place hands wider than shoulder-width with fingers angled outward.',
          'Shift torso toward one hand while keeping the opposite arm straight.',
          'Keep glutes squeezed and ribs tucked so hips never sag.'
        ]
      },

      // =====================================================================
      // 2. GYM (6 WORKOUTS)
      // =====================================================================
      {
        id: 'ex-7',
        name: 'Weighted Pull-Ups',
        category: 'Gym',
        difficulty: 'Intermediate',
        icon: 'arrow-up-circle',
        demoStyle: 'pull',
        muscles: 'Latissimus Dorsi • Biceps • Rhomboids',
        prescription: '4 Sets × 6–8 Reps',
        type: 'reps',
        defaultSets: 4,
        defaultRepsOrSec: 7,
        defaultWeightKg: 15,
        cues: [
          'Start from a dead hang by depressing the shoulder blades first.',
          'Drive upper chest toward the bar without craning your chin.',
          'Lower with a controlled 2-second eccentric tempo.'
        ]
      },
      {
        id: 'ex-8',
        name: 'Barbell Back Squat',
        category: 'Gym',
        difficulty: 'Intermediate',
        icon: 'dumbbell',
        demoStyle: 'squat',
        muscles: 'Quads • Glutes • Spinal Erectors',
        prescription: '4 Sets × 8 Reps',
        type: 'reps',
        defaultSets: 4,
        defaultRepsOrSec: 8,
        defaultWeightKg: 85,
        cues: [
          'Brace 360 degrees around your core before unracking the bar.',
          'Sit between the heels while tracking knees over middle toes.',
          'Drive up explosively while maintaining a rigid torso angle.'
        ]
      },
      {
        id: 'ex-9',
        name: 'Incline Dumbbell Press',
        category: 'Gym',
        difficulty: 'Beginner',
        icon: 'layers',
        demoStyle: 'pushup',
        muscles: 'Upper Chest • Front Delts • Triceps',
        prescription: '4 Sets × 10 Reps',
        type: 'reps',
        defaultSets: 4,
        defaultRepsOrSec: 10,
        defaultWeightKg: 26,
        cues: [
          'Set bench to 30 degrees and retract shoulder blades into the pad.',
          'Lower dumbbells smoothly until elbows reach torso level.',
          'Press upward in a controlled arc without clanging weights.'
        ]
      },
      {
        id: 'ex-10',
        name: 'Romanian Deadlift',
        category: 'Gym',
        difficulty: 'Intermediate',
        icon: 'activity',
        demoStyle: 'hinge',
        muscles: 'Hamstrings • Glutes • Lower Back',
        prescription: '4 Sets × 8–10 Reps',
        type: 'reps',
        defaultSets: 4,
        defaultRepsOrSec: 9,
        defaultWeightKg: 80,
        cues: [
          'Maintain a soft bend in the knees and keep lats packed tight.',
          'Push hips straight backward until you feel a deep hamstring stretch.',
          'Keep barbell grazing thighs and shins as you snap hips forward.'
        ]
      },
      {
        id: 'ex-11',
        name: 'Overhead Barbell Press',
        category: 'Gym',
        difficulty: 'Intermediate',
        icon: 'chevrons-up',
        demoStyle: 'press',
        muscles: 'Deltoids • Triceps • Upper Core',
        prescription: '4 Sets × 6–8 Reps',
        type: 'reps',
        defaultSets: 4,
        defaultRepsOrSec: 7,
        defaultWeightKg: 45,
        cues: [
          'Squeeze glutes and brace abs to prevent excessive lower-back arch.',
          'Press bar vertically past your face and push head through at lockout.',
          'Lower bar under control back to the upper clavicle.'
        ]
      },
      {
        id: 'ex-12',
        name: 'Cable Face Pulls',
        category: 'Gym',
        difficulty: 'Beginner',
        icon: 'sliders',
        demoStyle: 'pull',
        muscles: 'Rear Delts • Rotator Cuff • Mid Traps',
        prescription: '3 Sets × 15 Reps',
        type: 'reps',
        defaultSets: 3,
        defaultRepsOrSec: 15,
        defaultWeightKg: 18,
        cues: [
          'Set rope pulley at upper-chest height and step back into tension.',
          'Pull rope toward forehead while externally rotating thumbs backward.',
          'Pause for 1 second at peak contraction before returning smoothly.'
        ]
      },

      // =====================================================================
      // 3. YOGA (6 WORKOUTS)
      // =====================================================================
      {
        id: 'ex-13',
        name: 'Sun Salutation A (Surya Namaskar)',
        category: 'Yoga',
        difficulty: 'Beginner',
        icon: 'sun',
        demoStyle: 'flow',
        muscles: 'Spine • Hamstrings • Shoulders',
        prescription: '4 Sets × 45s Flow',
        type: 'hold',
        defaultSets: 4,
        defaultRepsOrSec: 45,
        defaultWeightKg: 0,
        cues: [
          'Synchronize every spinal extension and fold with slow nasal breaths.',
          'Press palms evenly in Downward Dog to decompress wrists.',
          'Engage quads in Upward Dog to protect the lower back.'
        ]
      },
      {
        id: 'ex-14',
        name: 'Crow Pose (Bakasana)',
        category: 'Yoga',
        difficulty: 'Intermediate',
        icon: 'feather',
        demoStyle: 'lsit',
        muscles: 'Wrists • Core • Scapular Stabilizers',
        prescription: '4 Sets × 20s Hold',
        type: 'hold',
        defaultSets: 4,
        defaultRepsOrSec: 20,
        defaultWeightKg: 0,
        cues: [
          'Spread fingers wide and claw the mat firmly with fingertips.',
          'Nestle knees high onto the backs of your upper triceps.',
          'Gaze slightly forward rather than straight down to float toes.'
        ]
      },
      {
        id: 'ex-15',
        name: 'Pigeon Hip Opener',
        category: 'Yoga',
        difficulty: 'Beginner',
        icon: 'heart',
        demoStyle: 'flow',
        muscles: 'Glutes • Piriformis • Hip Flexors',
        prescription: '2 Sets × 40s/Side',
        type: 'hold',
        defaultSets: 2,
        defaultRepsOrSec: 40,
        defaultWeightKg: 0,
        cues: [
          'Square pelvis toward the front of the mat before folding forward.',
          'Flex front ankle gently to protect the knee joint.',
          'Exhale deeply to release tension through the outer hip.'
        ]
      },
      {
        id: 'ex-16',
        name: 'Warrior II to Reverse Flow',
        category: 'Yoga',
        difficulty: 'Beginner',
        icon: 'wind',
        demoStyle: 'flow',
        muscles: 'Quads • Obliques • Thoracic Spine',
        prescription: '3 Sets × 30s/Side',
        type: 'hold',
        defaultSets: 3,
        defaultRepsOrSec: 30,
        defaultWeightKg: 0,
        cues: [
          'Track front knee directly over the second toe at a 90-degree bend.',
          'Reach top arm overhead to lengthen side ribs without collapsing back.',
          'Keep shoulders relaxed down away from your ears.'
        ]
      },
      {
        id: 'ex-17',
        name: 'Downward Dog to Plank Flow',
        category: 'Yoga',
        difficulty: 'Beginner',
        icon: 'repeat',
        demoStyle: 'pushup',
        muscles: 'Shoulders • Core • Calves',
        prescription: '4 Sets × 30s Flow',
        type: 'hold',
        defaultSets: 4,
        defaultRepsOrSec: 30,
        defaultWeightKg: 0,
        cues: [
          'Ripple forward vertebra by vertebra into a hollow high plank.',
          'Stack wrists directly under shoulders at the top of each plank.',
          'Press hips high and back toward heels on every exhale.'
        ]
      },
      {
        id: 'ex-18',
        name: 'Thoracic Bridge & Wheel Prep',
        category: 'Yoga',
        difficulty: 'Intermediate',
        icon: 'sunrise',
        demoStyle: 'flow',
        muscles: 'Thoracic Spine • Chest • Hip Flexors',
        prescription: '3 Sets × 25s Hold',
        type: 'hold',
        defaultSets: 3,
        defaultRepsOrSec: 25,
        defaultWeightKg: 0,
        cues: [
          'Drive through heels and squeeze glutes to lift hips evenly.',
          'Press chest toward the wall behind you to open tight shoulders.',
          'Keep knees parallel and hip-width apart throughout the hold.'
        ]
      },

      // =====================================================================
      // 4. FUNCTIONAL TRAINING (6 WORKOUTS)
      // =====================================================================
      {
        id: 'ex-19',
        name: 'Kettlebell Swings',
        category: 'Functional',
        difficulty: 'Intermediate',
        icon: 'zap',
        demoStyle: 'hinge',
        muscles: 'Posterior Chain • Grip • Conditioning',
        prescription: '5 Sets × 15 Reps',
        type: 'reps',
        defaultSets: 5,
        defaultRepsOrSec: 15,
        defaultWeightKg: 16,
        cues: [
          'Snap hips explosively like a broad jump—never lift with arms.',
          'Wait until forearms touch inner thighs before hinging hips back.',
          'Lock out knees and squeeze glutes at chest-height float.'
        ]
      },
      {
        id: 'ex-20',
        name: 'Turkish Get-Up',
        category: 'Functional',
        difficulty: 'Advanced',
        icon: 'award',
        demoStyle: 'press',
        muscles: 'Shoulder Stability • Core • Full Body',
        prescription: '3 Sets × 3 Reps/Side',
        type: 'reps',
        defaultSets: 3,
        defaultRepsOrSec: 3,
        defaultWeightKg: 12,
        cues: [
          'Keep eyes locked on the overhead bell until standing fully upright.',
          'Pack working shoulder down into its socket at every transition.',
          'Reverse every step with deliberate control back to the floor.'
        ]
      },
      {
        id: 'ex-21',
        name: 'Farmers Carry',
        category: 'Functional',
        difficulty: 'Beginner',
        icon: 'move-horizontal',
        demoStyle: 'carry',
        muscles: 'Forearms • Traps • Obliques',
        prescription: '4 Sets × 30s Walk',
        type: 'hold',
        defaultSets: 4,
        defaultRepsOrSec: 30,
        defaultWeightKg: 24,
        cues: [
          'Stand tall with shoulders packed down and away from ears.',
          'Take brisk, controlled steps without letting weights sway.',
          'Keep ribs stacked directly over pelvis throughout the walk.'
        ]
      },
      {
        id: 'ex-22',
        name: 'Box Jump & Step-Downs',
        category: 'Functional',
        difficulty: 'Intermediate',
        icon: 'arrow-up-right',
        demoStyle: 'squat',
        muscles: 'Explosive Power • Calves • Glutes',
        prescription: '4 Sets × 8 Reps',
        type: 'reps',
        defaultSets: 4,
        defaultRepsOrSec: 8,
        defaultWeightKg: 0,
        cues: [
          'Swing arms back and load hips before exploding onto the box.',
          'Land softly in a quarter-squat with full foot on the platform.',
          'Stand tall at the top and step down one foot at a time.'
        ]
      },
      {
        id: 'ex-23',
        name: 'Battle Rope Alternating Waves',
        category: 'Functional',
        difficulty: 'Intermediate',
        icon: 'activity',
        demoStyle: 'ropes',
        muscles: 'Deltoids • Core • Anaerobic Engine',
        prescription: '4 Sets × 30s Sprint',
        type: 'hold',
        defaultSets: 4,
        defaultRepsOrSec: 30,
        defaultWeightKg: 0,
        cues: [
          'Drop into an athletic quarter-squat with chest proud.',
          'Drive rapid, alternating waves all the way to the anchor point.',
          'Keep torso steady without twisting side-to-side.'
        ]
      },
      {
        id: 'ex-24',
        name: 'Sled Push / Bear Crawl Drive',
        category: 'Functional',
        difficulty: 'Intermediate',
        icon: 'chevrons-right',
        demoStyle: 'pushup',
        muscles: 'Quads • Core • Anterior Chain',
        prescription: '4 Sets × 25s Drive',
        type: 'hold',
        defaultSets: 4,
        defaultRepsOrSec: 25,
        defaultWeightKg: 0,
        cues: [
          'Keep knees hovering 1 inch above the ground with a flat back.',
          'Move opposite hand and foot together in short, powerful steps.',
          'Drive forcefully through balls of feet while bracing core.'
        ]
      }
];
