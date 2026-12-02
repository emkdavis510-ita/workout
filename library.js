// Exercise library for swapping lift exercises by muscle group.
// Loaded after plan.js. Adds more exercises to EX and tags every lift exercise with
// target groups (first one is the main target), equipment, and a default dose.

const TARGETS = [
  ['quads', 'Quads & knees'],
  ['glutes', 'Glutes'],
  ['hams', 'Hamstrings'],
  ['adduct', 'Inner thigh'],
  ['abduct', 'Outer hip'],
  ['power', 'Power & landing'],
  ['balance', 'Balance & ankles'],
  ['hold', 'Leg endurance'],
  ['core', 'Core'],
  ['pilates', 'Pilates & control'],
  ['back', 'Back & pulling'],
  ['push', 'Shoulders & pushing'],
];
const EQUIP = { db: 'Free weights', mc: 'Machine & cable', band: 'Band', bw: 'Bodyweight' };

Object.assign(EX, {
  // Quads & knees
  'Front-foot-elevated split squat': { m: 'Quads, glutes, adductors', ski: 'A deeper knee bend under load, for powder, bumps and getting low in a turn.', cue: 'Front foot on a low step or plate, lower the back knee to the floor.' },
  'Single-leg leg press': { m: 'Quads, glutes', ski: 'Heavy one-leg strength without balance getting in the way, so the outside-ski leg can work hard.', cue: 'Foot mid-platform, lower until the knee is about 90°, don’t lock out.' },
  'Leg extension': { m: 'Quads, especially the inner quad (VMO)', ski: 'Strong quads brace the knee when your weight drifts back.', cue: '3 seconds down, pause at the top.' },
  'Heel-elevated goblet squat': { m: 'Quads, glutes', ski: 'Shins forward and heels raised, the same angle a ski boot holds you in.', cue: 'Heels on a small plate or wedge, let the knees travel over the toes.' },
  'Front squat': { m: 'Quads, glutes, upper back, core', ski: 'An upright chest over deeply bent knees, which is a loaded ski stance.', cue: 'Elbows high, sit straight down between the heels.' },
  'Eccentric step-down': { m: 'Quads, glute medius', ski: 'Teaches the knee to stay in line while absorbing load, like soaking up a bump.', cue: 'Stand on a box, take 4 s to lower the other heel to the floor, knee over the toes.' },
  'Skater squat': { m: 'Quads, glutes, balance', ski: 'Deep one-leg strength for the outside ski, with the balance challenge built in.', cue: 'Stand on one leg, lower the back knee to a pad behind you, arms forward.' },
  'Walking lunge': { m: 'Quads, glutes, adductors', ski: 'Leg endurance with the load passing from leg to leg, like linked turns.', cue: 'Long steps, chest up, back knee just above the floor.' },
  'Reverse sled drag': { m: 'Quads (knee-friendly)', ski: 'Builds quad endurance with almost no next-day soreness, handy close to a trip.', cue: 'Walk backwards with short quick steps, hips low.' },
  'Single-leg box squat': { m: 'Quads, glutes, balance', ski: 'Controlled one-leg squatting to a set depth, for confidence on the outside ski.', cue: 'Sit back onto a box on one leg, touch lightly, stand without rocking.' },

  // Glutes
  'Kettlebell swing': { m: 'Glutes, hamstrings, core', ski: 'A quick hip snap, the drive you use to extend and unweight between turns.', cue: 'Hinge, then snap the hips through so the bell floats to chest height.' },
  'Trap bar deadlift': { m: 'Glutes, quads, hamstrings, back', ski: 'Whole-leg strength in a safe position, a big base for everything else.', cue: 'Stand in the middle, chest up, push the floor away.' },
  'Cable kickback': { m: 'Glutes', ski: 'Strengthens each glute on its own so the weaker side catches up.', cue: 'Cuff on the ankle, small forward lean, kick back without arching.' },
  'Frog pump': { m: 'Glutes', ski: 'High-rep glute work that wakes up the hips before leg sessions.', cue: 'On your back, soles together, knees out, squeeze the hips up.' },

  // Hamstrings
  'Nordic curl, assisted': { m: 'Hamstrings', ski: 'One of the best-studied moves for hamstring strength, which protects the ACL.', cue: 'Heels anchored, lower forward as slowly as you can, catch yourself with your hands.' },
  'Hamstring curl machine': { m: 'Hamstrings', ski: 'Hamstrings pull the shin back and support the ACL when you get thrown backwards.', cue: 'Curl up smoothly, take 3 seconds on the way down.' },
  'Stability ball hamstring curl': { m: 'Hamstrings, glutes, core', ski: 'Hamstrings working while the hips stay up and steady.', cue: 'Heels on the ball, hips up, roll the ball in and out.' },
  'Good morning': { m: 'Hamstrings, glutes, lower back', ski: 'Hip-hinge strength to hold a forward-pressured stance.', cue: 'Bar or plate on the upper back, soft knees, push the hips back.' },
  'Single-leg slider curl': { m: 'Hamstrings, glutes', ski: 'One leg at a time hamstring strength, no machine needed.', cue: 'Bridge up, one heel on a slider or towel, slide it out slowly and pull it back.' },

  // Inner thigh
  'Adductor machine': { m: 'Adductors (inner thigh)', ski: 'Inner-thigh strength keeps the skis together and the knees stable.', cue: 'Squeeze in, take 3 seconds to open.' },
  'Cable hip adduction': { m: 'Adductors (inner thigh)', ski: 'One side at a time inner-thigh strength for the inside ski.', cue: 'Cuff on the inside ankle, sweep the leg across in front of you.' },
  'Slider lateral lunge': { m: 'Adductors, quads, glutes', ski: 'Controlling a leg sliding out sideways, like saving a ski that wanders.', cue: 'One foot on a slider, slide it out wide, pull it back with the inner thigh.' },
  'Lateral lunge to balance': { m: 'Adductors, quads, balance', ski: 'Push off a wide stance and finish balanced on one leg, like an edge change.', cue: 'Lunge to the side, push back up to standing on one leg, hold 1 s.' },
  'Isometric lateral lunge hold': { m: 'Adductors, quads (isometric)', ski: 'Strength at long length in the inner thigh, where splits and tweaks happen.', cue: 'Hold the bottom of a side lunge, chest up.' },

  // Outer hip
  'Hip abduction machine': { m: 'Glute medius, outer hip', ski: 'Outer-hip strength stops the knee caving in on the downhill ski.', cue: 'Sit tall or lean slightly forward, push out, slow return.' },
  'Cable hip abduction': { m: 'Glute medius, outer hip', ski: 'One side at a time outer-hip strength for holding an edge.', cue: 'Cuff on the outside ankle, sweep the leg out without leaning.' },
  'Monster walk': { m: 'Glute medius, glutes', ski: 'Keeps the knees tracking out while you move, a good warm-up before jumps.', cue: 'Band around the knees, half squat, step forward and out on the diagonal.' },
  'Single-leg wall press': { m: 'Glute medius (isometric), balance', ski: 'The standing-leg hip holding firm, like the outside hip in a long turn.', cue: 'Side to a wall, press the inside knee into the wall, stand on the other leg.' },
  'Side plank with hip abduction': { m: 'Obliques, glute medius', ski: 'Side core and outer hip together, the combination that holds an edge.', cue: 'In a side plank, lift the top leg and lower it slowly.' },

  // Power & landing
  'Box jump': { m: 'Glutes, quads, calves (power)', ski: 'Explosive leg drive and soft landings for terrain changes.', cue: 'Jump up, land softly in a half squat, step down.' },
  'Squat jump to stick': { m: 'Quads, glutes (power + landing)', ski: 'Absorbing force on landing, like dropping off a lip.', cue: 'Jump straight up, land quietly and freeze for 2 s.' },
  'Lateral box jump': { m: 'Glutes, adductors, outer hip (power)', ski: 'Sideways power for quick edge-to-edge moves.', cue: 'Stand beside a low box, jump sideways onto it, step down.' },
  'Single-leg hop to stick': { m: 'Quads, glutes, ankle stabilisers', ski: 'Landing on one leg with a stable knee, a key ACL-protection skill.', cue: 'Small hop forward on one leg, land soft, knee over toes, hold 2 s.' },
  'Broad jump to stick': { m: 'Glutes, hamstrings, quads (power)', ski: 'Hip power and a solid landing position.', cue: 'Swing the arms, jump forward, land in a half squat and freeze.' },
  'Split jump lunge': { m: 'Quads, glutes (power)', ski: 'Fast leg switching and absorbing load, close to quick short turns.', cue: 'From a lunge, jump and switch legs in the air, land softly.' },
  'Lateral hurdle hop': { m: 'Calves, glutes, ankle stabilisers', ski: 'Quick, light feet side to side, the rhythm of short turns.', cue: 'Hop side to side over a low object on both feet, stay on the balls of the feet.' },
  'Drop landing': { m: 'Quads, glutes (landing)', ski: 'Teaches the knees to stay in line when you land, which is where many ski injuries start.', cue: 'Step off a low box, land on both feet, knees over toes, hold 2 s.' },
  'Medicine ball rotational throw': { m: 'Obliques, hips (power)', ski: 'Power that starts in the hips and passes through the trunk.', cue: 'Side-on to a wall, rotate from the back hip and throw the ball into the wall.' },

  // Balance & ankles
  'BOSU squat': { m: 'Quads, ankle stabilisers', ski: 'Squatting on an unstable base, like uneven snow.', cue: 'Stand on the flat side (or dome), squat slowly, knees stay out.' },
  'Y-balance reach': { m: 'Glutes, quads, ankle stabilisers', ski: 'Reaching in different directions while one leg holds steady.', cue: 'Stand on one leg, reach the other foot forward, back-left and back-right.' },
  'Tibialis raise': { m: 'Shin muscles (tibialis anterior)', ski: 'Strong shins control pressure against the boot tongue and protect against shin pain.', cue: 'Back against a wall, heels forward, lift the toes up and down.' },
  'Single-leg calf raise': { m: 'Calves, Achilles', ski: 'Ankle strength for fine edge control, and tendon resilience for running.', cue: 'Full range on a step, 2 s up, 2 s down.' },
  'Single-leg balance + ball toss': { m: 'Ankle and hip stabilisers, core', ski: 'Balance while your attention is elsewhere, like reading terrain.', cue: 'Stand on one leg, throw and catch a ball against a wall.' },

  // Leg endurance
  'Wall sit': { m: 'Quads (isometric), glutes', ski: 'The classic answer to burning thighs halfway down a run.', cue: 'Back on the wall, knees at about 90°, weight in the heels.' },
  'Single-leg wall sit': { m: 'Quads, glutes (isometric), balance', ski: 'Outside-ski endurance, one leg at a time.', cue: 'Wall sit, then lift one foot a few centimetres.' },
  'Tempo goblet squat': { m: 'Quads, glutes', ski: 'Time under tension for leg endurance in a ski-like position.', cue: '5 seconds down, 1 second pause, stand up.' },
  'Squat pulses': { m: 'Quads, glutes', ski: 'Continuous work in a low stance, like a long run without a rest.', cue: 'Stay in a half squat and pulse up and down a few centimetres.' },

  // Core
  'Ab wheel rollout': { m: 'Deep abdominals, lats', ski: 'Resists the trunk arching, so your hips stay under you.', cue: 'From the knees, roll out only as far as your lower back stays flat.' },
  'Plank shoulder taps': { m: 'Deep core, obliques, shoulders', ski: 'Anti-rotation bracing with movement on top.', cue: 'High plank, feet wide, tap opposite shoulder without the hips rocking.' },
  'Side plank with hip dip': { m: 'Obliques, outer hip', ski: 'Side core strength through movement.', cue: 'Side plank, lower the hips a few centimetres, lift back up.' },
  'Suitcase carry': { m: 'Obliques, quadratus lumborum, grip', ski: 'Staying upright with uneven load, like carrying skis on one side.', cue: 'Heavy weight in one hand, walk tall without leaning.' },
  'Farmer carry': { m: 'Core, grip, upper back', ski: 'Whole-body bracing and posture.', cue: 'Heavy weight in each hand, walk with shoulders down and back.' },
  'Hanging knee raise': { m: 'Lower abdominals, hip flexors, grip', ski: 'Lifting the knees with control, used to absorb bumps.', cue: 'Hang from a bar, curl the knees up without swinging.' },
  'Stir the pot': { m: 'Deep core, shoulders', ski: 'Hard anti-rotation and anti-extension work.', cue: 'Forearms on a ball in a plank, draw small circles.' },
  'Cable woodchop': { m: 'Obliques, hips', ski: 'Rotation that starts at the hips, like the pole plant through a turn.', cue: 'High to low across the body, turn the back foot as you rotate.' },
  'Half-kneeling cable lift': { m: 'Obliques, deep core, hip stabilisers', ski: 'Rotating force through a stable hip, low to high.', cue: 'Half kneeling, pull the rope from low to high across the body.' },
  'Hollow hold': { m: 'Deep abdominals', ski: 'Total trunk tension, so the upper body stays quiet.', cue: 'Lower back pressed down, arms and legs long, hold.' },

  // Back & pulling
  'Seated cable row': { m: 'Mid-back, lats, biceps', ski: 'Upright posture on long days and strength for poling.', cue: 'Chest tall, pull to the stomach, shoulder blades together.' },
  'Single-arm cable row': { m: 'Lats, mid-back, obliques', ski: 'Pulling with one arm while the trunk resists twisting, like a pole plant.', cue: 'Stand or half kneel, row to the hip without rotating.' },
  'Pull-up': { m: 'Lats, biceps, mid-back', ski: 'Strength to haul yourself up after a fall or onto a lift.', cue: 'Start from a dead hang, chest to the bar.' },
  'Straight-arm pulldown': { m: 'Lats, core', ski: 'The exact pulling motion of a double pole push across flats.', cue: 'Arms straight, sweep the bar from eye level to the thighs.' },
  'Bent-over barbell row': { m: 'Mid-back, lats, hamstrings (holding the hinge)', ski: 'Back strength while holding a hinged position, like a forward stance.', cue: 'Hinge to about 45°, pull the bar to the lower ribs.' },

  // Shoulders & pushing
  'Push-up': { m: 'Chest, triceps, shoulders, core', ski: 'Pushing up off the snow after a fall.', cue: 'Body in one line, chest to a fist’s height off the floor.' },
  'Dumbbell bench press': { m: 'Chest, triceps, shoulders', ski: 'General pushing strength for getting up and carrying gear.', cue: 'Feet down, lower to chest level, press up.' },
  'Incline dumbbell press': { m: 'Upper chest, shoulders, triceps', ski: 'Pushing strength between a bench press and an overhead press.', cue: 'Bench at about 30°, press up and slightly back.' },
  'Arnold press': { m: 'Shoulders, triceps', ski: 'Shoulder strength through a big range, for poling.', cue: 'Start palms facing you, rotate as you press overhead.' },
  'Turkish get-up': { m: 'Shoulders, core, hips, full body', ski: 'Literally practises getting up off the ground with control.', cue: 'Light weight overhead, eyes on it, move slowly from lying to standing.' },
});

// name: 'targets | equipment | dose'. Targets are keys from TARGETS; the first is the main one.
const TAGS = {
  'Bulgarian split squat': 'quads glutes adduct | db | 8 / side',
  'Single-arm dumbbell row': 'back core | db | 10 / side',
  'Single-leg RDL, opposite hand': 'hams glutes balance | db | 10 / side',
  'Single-leg RDL': 'hams glutes balance | db | 10 / side',
  'Half-kneeling overhead press': 'push core | db | 10 / side',
  'Hip thrust': 'glutes hams | db | 10',
  'Pallof press': 'core | mc | 10 / side',
  'Pallof press with a step out': 'core balance | mc | 8 / side',
  'Lateral step-up': 'quads abduct | db | 10 / side',
  'Lateral bound to stick': 'power balance adduct | bw | 5 / side',
  'Face pull': 'back push | mc | 15',
  'Wall sit into ski tuck': 'hold quads | bw | 60 s',
  'Step-up, high box': 'glutes quads | db | 8 / side',
  'Lat pulldown': 'back | mc | 10',
  'Cossack squat': 'adduct quads glutes | db | 6 / side',
  'Skater bound, stick it': 'power balance abduct | bw | 5 / side',
  'B-stance hip thrust': 'glutes hams | db | 10 / side',
  'Copenhagen plank, short lever': 'adduct core | bw | 20 s / side',
  'Copenhagen plank': 'adduct core | bw | 20 s / side',
  'Single-leg stand + cable chop': 'balance core | mc | 8 / side',
  'Lateral raise': 'push | db | 12',
  'Ski tuck with weight shifts': 'hold quads adduct | bw | 45 s',

  'Reverse lunge': 'quads glutes | db | 8 / side',
  'Split squat, back foot on floor': 'quads glutes | db | 8 / side',
  'Goblet squat': 'quads glutes core | db | 10',
  'Chest-supported dumbbell row': 'back | db | 10',
  'Band row': 'back | band | 15',
  'Inverted row': 'back core | bw | 8',
  'Kickstand RDL': 'hams glutes | db | 10 / side',
  'Romanian deadlift': 'hams glutes | db | 10',
  'Single-leg hip hinge, hand on wall': 'hams balance | bw | 10 / side',
  'Landmine press': 'push core | db | 10 / side',
  'Seated dumbbell press': 'push | db | 10',
  'Pike push-up': 'push core | bw | 8',
  'Glute bridge': 'glutes hams | db | 12',
  'Single-leg glute bridge': 'glutes hams | bw | 12 / side',
  'Cable pull-through': 'glutes hams | mc | 12',
  'Band Pallof press': 'core | band | 10 / side',
  'Dead bug': 'core | bw | 8 / side',
  'Bird dog': 'core glutes | bw | 8 / side',
  'Lateral lunge': 'adduct quads glutes | db | 8 / side',
  'Curtsy lunge': 'abduct glutes quads | db | 8 / side',
  'Banded lateral walk': 'abduct | band | 12 steps / side',
  'Lateral line hop': 'power balance | bw | 20 s',
  'Skater step': 'balance adduct abduct | bw | 6 / side',
  'Band pull-apart': 'back push | band | 15',
  'Reverse dumbbell fly': 'back | db | 12',
  'Prone Y-T raise': 'back push | bw | 8 each',
  'Ski-stance squat hold': 'hold quads | bw | 45 s',
  'Spanish squat': 'hold quads | band | 45 s',
  'Split squat hold': 'hold quads glutes | bw | 30 s / side',
  'Low box step-up': 'glutes quads | db | 10 / side',
  'Band lat pulldown': 'back | band | 15',
  'Assisted pull-up': 'back | mc | 6–8',
  'Sumo squat': 'adduct glutes quads | db | 10',
  'Side-to-side squat shift': 'adduct hold | bw | 8 / side',
  'Single-leg hip thrust': 'glutes hams | bw | 10 / side',
  'Side-lying adductor lift': 'adduct | bw | 12 / side',
  'Adductor ball squeeze': 'adduct | bw | 10 s squeeze, 6 reps',
  'Side plank': 'core abduct | bw | 30 s / side',
  'Single-leg stand + band chop': 'balance core | band | 8 / side',
  'Single-leg stand + med ball rotation': 'balance core | db | 8 / side',
  'Single-leg balance, eyes closed': 'balance | bw | 30 s / side',
  'Band lateral raise': 'push | band | 15',
  'Cable lateral raise': 'push | mc | 12 / side',
  'Leaning lateral raise': 'push | db | 12 / side',

  'Front-foot-elevated split squat': 'quads glutes adduct | db | 8 / side',
  'Single-leg leg press': 'quads glutes | mc | 10 / side',
  'Leg extension': 'quads | mc | 12',
  'Heel-elevated goblet squat': 'quads glutes | db | 10',
  'Front squat': 'quads glutes core | db | 6–8',
  'Eccentric step-down': 'quads abduct balance | bw | 8 / side',
  'Skater squat': 'quads glutes balance | bw | 6 / side',
  'Walking lunge': 'quads glutes hold | db | 10 / side',
  'Reverse sled drag': 'quads hold | mc | 20 m',
  'Single-leg box squat': 'quads glutes balance | bw | 8 / side',
  'Kettlebell swing': 'glutes hams power | db | 15',
  'Trap bar deadlift': 'glutes quads hams | db | 6–8',
  'Cable kickback': 'glutes | mc | 12 / side',
  'Frog pump': 'glutes | bw | 20',
  'Nordic curl, assisted': 'hams | bw | 5',
  'Hamstring curl machine': 'hams | mc | 10',
  'Stability ball hamstring curl': 'hams glutes core | bw | 10',
  'Good morning': 'hams glutes back | db | 10',
  'Single-leg slider curl': 'hams glutes | bw | 8 / side',
  'Adductor machine': 'adduct | mc | 12',
  'Cable hip adduction': 'adduct | mc | 12 / side',
  'Slider lateral lunge': 'adduct quads glutes | bw | 8 / side',
  'Lateral lunge to balance': 'adduct balance quads | bw | 6 / side',
  'Isometric lateral lunge hold': 'adduct hold | bw | 30 s / side',
  'Hip abduction machine': 'abduct glutes | mc | 15',
  'Cable hip abduction': 'abduct | mc | 12 / side',
  'Monster walk': 'abduct glutes | band | 12 steps each way',
  'Single-leg wall press': 'abduct balance | bw | 20 s / side',
  'Side plank with hip abduction': 'abduct core | bw | 8 / side',
  'Box jump': 'power quads glutes | bw | 5',
  'Squat jump to stick': 'power quads | bw | 5',
  'Lateral box jump': 'power abduct adduct | bw | 4 / side',
  'Single-leg hop to stick': 'power balance | bw | 4 / side',
  'Broad jump to stick': 'power glutes | bw | 5',
  'Split jump lunge': 'power quads | bw | 6 / side',
  'Lateral hurdle hop': 'power balance | bw | 6 / side',
  'Drop landing': 'power balance quads | bw | 5',
  'Medicine ball rotational throw': 'power core | db | 6 / side',
  'BOSU squat': 'balance quads | bw | 10',
  'Y-balance reach': 'balance glutes quads | bw | 5 each way / side',
  'Tibialis raise': 'balance | bw | 15',
  'Single-leg calf raise': 'balance | db | 12 / side',
  'Single-leg balance + ball toss': 'balance core | db | 20 s / side',
  'Wall sit': 'hold quads | bw | 60 s',
  'Single-leg wall sit': 'hold quads balance | bw | 20 s / side',
  'Tempo goblet squat': 'hold quads glutes | db | 8',
  'Squat pulses': 'hold quads | bw | 30 s',
  'Ab wheel rollout': 'core | bw | 8',
  'Plank shoulder taps': 'core push | bw | 10 / side',
  'Side plank with hip dip': 'core abduct | bw | 10 / side',
  'Suitcase carry': 'core balance | db | 30 m / side',
  'Farmer carry': 'core back | db | 40 m',
  'Hanging knee raise': 'core | bw | 10',
  'Stir the pot': 'core | bw | 8 each way',
  'Cable woodchop': 'core power | mc | 10 / side',
  'Half-kneeling cable lift': 'core balance | mc | 10 / side',
  'Hollow hold': 'core | bw | 30 s',
  'Seated cable row': 'back | mc | 10',
  'Single-arm cable row': 'back core | mc | 10 / side',
  'Pull-up': 'back | bw | 5–8',
  'Straight-arm pulldown': 'back core | mc | 12',
  'Bent-over barbell row': 'back hams | db | 8',
  'Push-up': 'push core | bw | 10',
  'Dumbbell bench press': 'push | db | 10',
  'Incline dumbbell press': 'push | db | 10',
  'Arnold press': 'push | db | 10',
  'Turkish get-up': 'push core balance | db | 2 / side',
};

// Pilates-style core control and less common stability moves.
Object.assign(EX, {
  'Bear plank step-out to push-up': { m: 'Deep core, shoulders, chest, hip flexors', ski: 'Holding a braced trunk while the legs move in and out, then pressing, like recovering from a fall without losing your centre.', cue: 'Bear position, knees 2–3 cm off the floor. Step one foot back, then the other, into a plank, do a push-up, step back into the bear. Hips stay still.' },
  'Bear plank hold': { m: 'Deep abdominals, shoulders, quads', ski: 'Quiet, braced core in a bent-knee position, the ski stance turned upside down.', cue: 'Hands under shoulders, knees under hips, lift the knees 2–3 cm and breathe without the back moving.' },
  'Bear plank shoulder tap': { m: 'Deep core, obliques, shoulders', ski: 'Resisting rotation while weight shifts, like moving from ski to ski.', cue: 'Bear position, knees hovering. Tap one shoulder at a time without the hips rocking.' },
  'Single-leg bear hold': { m: 'Deep core, obliques, glutes', ski: 'Anti-rotation on three points of contact, so the trunk stays square when one leg is light.', cue: 'Bear position, knees hovering, slide one foot back and lift it a few centimetres, hold, switch.' },
  'Lateral bear crawl': { m: 'Core, shoulders, quads, outer hip', ski: 'Moving sideways with a stable trunk, the coordination of an edge change.', cue: 'Knees hovering, step the hand and foot on the same side out together, small steps, back flat.' },
  'Crab reach': { m: 'Glutes, mid-back, shoulders, obliques', ski: 'Hip drive plus upper-body rotation, opening the front of the hips after a forward stance.', cue: 'Seated, hands behind you. Drive the hips up and reach one arm over and behind, then sit back down.' },
  'Plank ski hops': { m: 'Core, shoulders, obliques, hip flexors', ski: 'Feet moving side to side under a stable trunk, like linked turns.', cue: 'High plank. Hop both feet to the right, then to the left, landing softly. Shoulders stay over the hands.' },
  'Body saw': { m: 'Deep abdominals, shoulders, lats', ski: 'Resisting the lower back arching as the load moves forward and back.', cue: 'Forearm plank with feet on sliders. Rock the body back a few centimetres and return.' },
  'Plank to pike on sliders': { m: 'Lower abdominals, shoulders, hip flexors', ski: 'Lifting the hips with control from a braced plank.', cue: 'High plank, feet on sliders. Pull the feet in and lift the hips into a pike, then slide back out.' },
  'Slow slider mountain climber': { m: 'Deep core, hip flexors, shoulders', ski: 'Legs moving one at a time under a still trunk, like absorbing uneven snow.', cue: 'High plank with feet on sliders. Slide one knee in slowly, back out, switch.' },
  'Side plank reach-through': { m: 'Obliques, shoulders, upper back', ski: 'Side strength plus rotation, close to a pole plant through a turn.', cue: 'Side plank. Reach the top arm under the body, then open back up to the ceiling.' },
  'Hollow rock': { m: 'Deep abdominals, hip flexors', ski: 'Total-body tension you can hold while moving.', cue: 'In a hollow hold, rock gently from shoulders to hips without losing the shape.' },
  'Dead bug with ball squeeze': { m: 'Deep abdominals, obliques', ski: 'Cross-body core tension that keeps the trunk solid while limbs move.', cue: 'Press a ball between one hand and the opposite knee, then lower the other arm and leg slowly.' },
  'Bridge with ball squeeze': { m: 'Glutes, hamstrings, adductors', ski: 'Glutes and inner thighs working together, which keeps the knees from splaying apart on skis.', cue: 'Ball or pillow between the knees, squeeze and roll up into a bridge one vertebra at a time.' },
  'Kneeling side kick': { m: 'Glute medius, obliques, shoulder', ski: 'Side-hip control with the trunk braced, like holding an edge.', cue: 'Kneel on one knee, hand under the shoulder, top leg straight at hip height. Swing it forward and back, hips still.' },
  'Leg pull back': { m: 'Glutes, hamstrings, shoulders, core', ski: 'Strength at the back of the body, the counterweight to a forward stance.', cue: 'Reverse plank on straight arms, hips high. Lift one leg without the hips dropping.' },
  'Double-leg stretch': { m: 'Deep abdominals', ski: 'Core control as the arms and legs reach away from the centre.', cue: 'Head up, hug the knees, then reach arms overhead and legs long, circle back in.' },
  'Scissors': { m: 'Deep abdominals, hamstrings', ski: 'Alternating legs with a still pelvis, like independent leg action.', cue: 'Head up, legs long, switch legs with two pulses, low back steady.' },
  'Corkscrew': { m: 'Obliques, deep abdominals', ski: 'Controlled rotation through the pelvis while the shoulders stay planted.', cue: 'Legs up together, circle them to one side, down and around, small circles.' },
  'Single-leg teaser': { m: 'Deep core, hip flexors, balance', ski: 'Balancing on your centre, the same skill as staying stacked over your skis.', cue: 'One leg extended at 45°, roll up to reach for it, roll down slowly.' },
  'Swan prep': { m: 'Back extensors, glutes, shoulders', ski: 'Strength to stay tall and resist being pitched forward.', cue: 'Face down, hands by the shoulders. Lift the chest with the back, not the arms.' },
  'Standing leg circles': { m: 'Standing-leg ankle and hip stabilisers, glute medius', ski: 'One-leg balance while the other leg moves, like steering one ski.', cue: 'Stand on one leg, draw slow circles with the other in front, to the side and behind.' },
  'Bird dog row': { m: 'Lats, mid-back, deep core, glutes', ski: 'Pulling while balancing on one knee and one hand, the trunk staying square.', cue: 'One hand and opposite knee on a bench, other leg reaching back, row a dumbbell.' },
  'Side plank row': { m: 'Obliques, lats, shoulder', ski: 'Side core strength holding firm while you pull.', cue: 'Forearm side plank facing a cable or band, row with the top arm without the hips dropping.' },
  'Stability ball knee tuck': { m: 'Lower abdominals, shoulders, hip flexors', ski: 'Drawing the knees up under a braced trunk, the motion of absorbing a bump.', cue: 'Shins on the ball in a plank, roll the knees to the chest and back out.' },
  'Kettlebell halo': { m: 'Shoulders, upper back, core', ski: 'Shoulder mobility and a braced trunk while weight moves around you.', cue: 'Hold a light bell by the horns, circle it around your head, ribs down.' },

  // Less common leg and ski-specific moves
  'Slide board skaters': { m: 'Glutes, adductors, outer hip, quads', ski: 'The closest gym copy of linked turns: push off, glide, absorb.', cue: 'Low stance, push off one wall, glide across, catch on the outside leg.' },
  'Single-leg RDL to knee drive': { m: 'Hamstrings, glutes, hip flexors, balance', ski: 'Hinge, then drive back up on one leg, like recovering stance after a jolt.', cue: 'Hinge forward on one leg, then stand and drive the back knee up to hip height, hold 1 s.' },
  'Reverse lunge with rotation': { m: 'Quads, glutes, obliques', ski: 'Legs stable while the trunk turns over them, like a pole plant.', cue: 'Reverse lunge holding a light weight, rotate toward the front leg at the bottom.' },
  'Lateral sled drag': { m: 'Outer hip, adductors, quads', ski: 'Side-to-side leg drive with no impact, close to pushing against an edge.', cue: 'Side-on to the sled, half squat, cross-over or side steps, stay low.' },
  'Curtsy lunge to balance': { m: 'Glute medius, quads, balance', ski: 'Loading across the body, then finishing balanced on one leg.', cue: 'Curtsy lunge, then drive up to standing on the front leg and hold 1 s.' },
});

// Moves already in the morning and evening sessions, given a cue so they can be swapped into a lift.
const MAT_CUES = {
  'The Hundred': 'Head up, legs at 45° or tabletop, pump the arms for 100 counts.',
  'Swimming': 'Face down, lift opposite arm and leg, flutter quickly with a long spine.',
  'Teaser prep': 'Knees bent, roll up to balance on the tailbone, arms reaching forward.',
  'Single-leg stretch + criss-cross': 'Head up, switch legs, then add a twist toward the bent knee.',
  'Leg pull front': 'High plank, lift one leg without the hips moving.',
  'Side plank star': 'Side plank, lift the top leg and arm.',
  'Shoulder bridge, single leg': 'Bridge up, extend one leg, lower it slowly and lift.',
  'Roll-up': 'Arms overhead, roll up one vertebra at a time, roll down slowly.',
  'Single-leg pelvic curl': 'One foot down, peel up through the spine, keep the hips level.',
  'Bridge march': 'Bridge up, lift one foot at a time, hips stay level.',
  'Imprint toe taps': 'Tabletop legs, low back gently pressed down, tap one toe at a time.',
  'Side-lying series': 'Lying on your side, front and back kicks, lifts and circles.',
};
for (const [n, c] of Object.entries(MAT_CUES)) if (EX[n]) EX[n].cue = c;

Object.assign(TAGS, {
  'Bear plank step-out to push-up': 'core pilates push | bw | 6',
  'Bear plank hold': 'core pilates | bw | 30 s',
  'Bear plank shoulder tap': 'core pilates | bw | 8 / side',
  'Single-leg bear hold': 'core pilates glutes | bw | 15 s / side',
  'Lateral bear crawl': 'core pilates abduct | bw | 5 steps each way',
  'Crab reach': 'glutes pilates core | bw | 6 / side',
  'Plank ski hops': 'core power | bw | 20 s',
  'Body saw': 'core pilates | bw | 8',
  'Plank to pike on sliders': 'core pilates | bw | 8',
  'Slow slider mountain climber': 'core pilates | bw | 6 / side',
  'Side plank reach-through': 'core pilates | bw | 8 / side',
  'Hollow rock': 'core pilates | bw | 20 s',
  'Dead bug with ball squeeze': 'core pilates | bw | 8 / side',
  'Bridge with ball squeeze': 'glutes adduct pilates | bw | 12',
  'Kneeling side kick': 'abduct pilates core | bw | 10 / side',
  'Leg pull back': 'hams pilates glutes | bw | 6 / side',
  'Double-leg stretch': 'pilates core | bw | 10',
  'Scissors': 'pilates core | bw | 10 / side',
  'Corkscrew': 'pilates core | bw | 5 each way',
  'Single-leg teaser': 'pilates core balance | bw | 5 / side',
  'Swan prep': 'back pilates | bw | 8',
  'Standing leg circles': 'balance pilates abduct | bw | 5 each way / side',
  'Bird dog row': 'back core | db | 10 / side',
  'Side plank row': 'core back | mc | 8 / side',
  'Stability ball knee tuck': 'core pilates | bw | 10',
  'Kettlebell halo': 'push core | db | 5 each way',
  'Slide board skaters': 'abduct adduct power | mc | 30 s',
  'Single-leg RDL to knee drive': 'hams balance glutes | db | 8 / side',
  'Reverse lunge with rotation': 'quads core | db | 8 / side',
  'Lateral sled drag': 'abduct adduct quads | mc | 20 m each way',
  'Curtsy lunge to balance': 'abduct balance quads | bw | 8 / side',
  'The Hundred': 'pilates core | bw | 100 counts',
  'Swimming': 'back pilates glutes | bw | 30 s',
  'Teaser prep': 'pilates core | bw | 6',
  'Single-leg stretch + criss-cross': 'pilates core | bw | 10 / side',
  'Leg pull front': 'pilates core push | bw | 6 / side',
  'Side plank star': 'pilates core abduct | bw | 15 s / side',
  'Shoulder bridge, single leg': 'glutes pilates hams | bw | 6 / side',
  'Roll-up': 'pilates core | bw | 8',
  'Single-leg pelvic curl': 'glutes pilates | bw | 8 / side',
  'Bridge march': 'glutes pilates core | bw | 20 steps',
  'Imprint toe taps': 'pilates core | bw | 10 / side',
  'Side-lying series': 'abduct pilates | bw | 10 each / side',
  'Dead bug': 'core pilates | bw | 8 / side',
  'Bird dog': 'core pilates glutes | bw | 8 / side',
  'Hollow hold': 'core pilates | bw | 30 s',
  'Side plank with hip abduction': 'abduct core pilates | bw | 8 / side',
});

// Hip rotator work (added with the specific-muscle picker).
Object.assign(EX, {
  'Fire hydrant': { m: 'Gluteus medius, deep hip rotators', ski: 'Hip control in rotation and out to the side, so the knee doesn’t take the twist.', cue: 'On all fours, lift one bent knee out to the side without shifting the hips.' },
  '90/90 hip lift-off': { m: 'Deep hip rotators, hip flexors', ski: 'Active hip rotation range, which lets you steer the skis from the hip.', cue: 'Sit in a 90/90 position, lean slightly forward and lift the back knee and foot a few centimetres.' },
  'Hip airplane': { m: 'Deep hip rotators, gluteus medius, balance', ski: 'Rotating the pelvis over a planted leg, which is exactly how the hips steer over the outside ski.', cue: 'Hinge on one leg, hold a support if needed, open the hips to the side and close them back.' },
  'Banded seated hip external rotation': { m: 'Deep hip rotators', ski: 'Strength in the small hip rotators that protect the knee from twisting.', cue: 'Sit on a bench, band around the ankle, rotate the foot inward so the thigh turns out.' },
});
EX['Clamshell'].cue = 'Lie on your side, heels together, open the top knee without the pelvis rolling back.';
EX['Side-lying leg circles'].cue = 'Lie on your side, top leg at hip height, draw small circles each way.';
Object.assign(TAGS, {
  'Fire hydrant': 'abduct glutes pilates | bw | 12 / side',
  '90/90 hip lift-off': 'glutes abduct | bw | 6 / side',
  'Hip airplane': 'balance glutes abduct | bw | 5 / side',
  'Banded seated hip external rotation': 'glutes abduct | band | 12 / side',
  'Clamshell': 'abduct glutes pilates | band | 15 / side',
  'Side-lying leg circles': 'abduct pilates | bw | 10 each way / side',
});

for (const [name, spec] of Object.entries(TAGS)) {
  const e = EX[name];
  if (!e) { console.warn('TAGS: no EX entry for', name); continue; }
  const [g, eq, dose] = spec.split('|').map(x => x.trim());
  e.g = g.split(/\s+/);
  e.eq = eq;
  e.dose = dose;
  if (e.load === undefined) e.load = eq === 'db' || eq === 'mc';
}
// Every exercise you can pick when browsing, by name.
const LIB = Object.keys(TAGS).filter(n => EX[n]);

// Pilates-style options in the quick picks for the core and inner-thigh slots.
for (const k of ['Pallof press', 'Pallof press with a step out']) {
  SWAPS[k].push(['Bear plank step-out to push-up', 'Pilates-style'], ['Bear plank shoulder tap', 'Pilates-style']);
}
for (const k of ['Copenhagen plank, short lever', 'Copenhagen plank']) SWAPS[k].push(['Bridge with ball squeeze', 'Pilates-style']);
SWAPS['Single-leg stand + cable chop'].push(['Standing leg circles', 'Pilates-style']);

// Plan exercises picked into another slot borrow their cue from the plan.
for (const s of Object.values(SESS)) {
  if (!s.lift) continue;
  for (const [, name, , cue] of s.ex) if (EX[name] && !EX[name].cue && cue) EX[name].cue = cue;
}
EX['Single-leg RDL'].cue = EX['Single-leg RDL'].cue || 'Hips square, long spine, feel the hamstring and glute.';
EX['Copenhagen plank'].cue = EX['Copenhagen plank'].cue || 'Top leg on a bench, lift the hips into a side plank, bottom leg hanging free.';

/* ---------- Specific muscles ---------- */
// The second layer of the picker: group → specific muscle → exercise.
const SUBS = {
  quadall: 'Whole quad', vmo: 'VMO (inner quad)', rf: 'Rectus femoris',
  gmax: 'Gluteus maximus', gmed: 'Gluteus medius', rotators: 'Deep hip rotators',
  hamhip: 'Hamstrings at the hip (hinges)', hamknee: 'Hamstrings at the knee (curls)',
  addlong: 'Adductor longus & groin', addmag: 'Adductor magnus',
  calves: 'Calves & Achilles', tib: 'Tibialis (shins)', foot: 'Ankle & foot stabilisers',
  tva: 'Transverse abdominis (deep core)', rectus: 'Rectus abdominis', obliques: 'Obliques',
  hipflex: 'Hip flexors', erectors: 'Back extensors', ql: 'Quadratus lumborum',
  lats: 'Lats', midback: 'Mid-back & traps', reardelt: 'Rear delts & rotator cuff',
  frontdelt: 'Front delts', sidedelt: 'Side delts', chest: 'Chest', triceps: 'Triceps',
  vertical: 'Jumping & landing', lateral: 'Side to side', oneleg: 'One-leg landing', rotational: 'Rotational',
  twoleg: 'Two legs', single: 'One leg',
};
const GROUP_SUBS = {
  quads: ['vmo', 'rf'],
  glutes: ['gmax', 'gmed', 'rotators'],
  hams: ['hamhip', 'hamknee'],
  adduct: ['addlong', 'addmag'],
  abduct: ['gmed', 'rotators'],
  power: ['vertical', 'lateral', 'oneleg', 'rotational'],
  balance: ['foot', 'calves', 'tib', 'gmed'],
  hold: ['twoleg', 'single'],
  core: ['tva', 'rectus', 'obliques', 'hipflex', 'erectors', 'ql'],
  pilates: ['tva', 'rectus', 'obliques', 'hipflex', 'erectors', 'gmax', 'gmed'],
  back: ['lats', 'midback', 'reardelt', 'erectors'],
  push: ['frontdelt', 'sidedelt', 'reardelt', 'chest', 'triceps'],
};
// Read the specific muscles from each exercise's "Targets" text, plus a few rules by name.
const SUB_RULES = [
  ['quadall', /\bquads?\b/i], ['vmo', /VMO|inner quad/i],
  ['gmax', /\bglutes\b|maximus/i], ['gmed', /medius|outer hip|side-hip/i], ['rotators', /hip rotators|piriformis/i],
  ['calves', /calves|calf|achilles/i], ['tib', /tibialis|shin muscles/i], ['foot', /ankle|foot/i],
  ['tva', /\bcore\b|deep abdominals|transverse|anti-rotation/i], ['rectus', /(?<!deep )abdominals|rectus abdominis/i],
  ['obliques', /obliques|anti-rotation|rotation\)/i], ['hipflex', /hip flexors/i],
  ['erectors', /back extensors|lower back|spinal/i], ['ql', /quadratus/i],
  ['lats', /\blats\b/i], ['midback', /mid-back|mid traps|upper back|lower traps|rhomboid/i],
  ['reardelt', /rear delt|rear shoulder|rotator cuff/i],
  ['frontdelt', /\bshoulders?\b|front delt/i], ['sidedelt', /side delts/i], ['chest', /chest/i], ['triceps', /triceps/i],
];
const RF_NAMES = /leg extension|reverse sled drag|bulgarian|front-foot-elevated|walking lunge|split jump|reverse lunge/i;
const VMO_NAMES = /leg extension|heel-elevated|step-down|spanish squat|lateral step-up|reverse sled drag|front-foot-elevated|skater squat|box squat|wall sit|ski-stance/i;
for (const n of LIB) {
  const e = EX[n], text = e.m, s = new Set();
  for (const [k, re] of SUB_RULES) if (re.test(text)) s.add(k);
  if (RF_NAMES.test(n) && e.g.includes('quads')) s.add('rf');
  if (/hamstring/i.test(text)) s.add(/curl|nordic|leg pull back/i.test(n) ? 'hamknee' : 'hamhip');
  if (/adductor|inner thigh/i.test(text)) s.add(/copenhagen|squeeze|adduction|adductor (machine|lift)|skater|slide board|ski tuck|ball/i.test(n) ? 'addlong' : 'addmag');
  if (e.g.includes('power')) {
    if (/lateral|skater|slide board|ski hops|line hop|hurdle/i.test(n)) s.add('lateral');
    if (/rotational|woodchop/i.test(n)) s.add('rotational');
    if (/single-leg|bound|skater/i.test(n)) s.add('oneleg');
    if (!/rotational|woodchop|lateral|line hop|hurdle|ski hops|slide board/i.test(n)) s.add('vertical');
  }
  if (e.g.includes('hold')) s.add(/single-leg|split|lateral|side-to-side|walking lunge/i.test(n) ? 'single' : 'twoleg');
  if (VMO_NAMES.test(n) && e.g.includes('quads')) s.add('vmo');
  if (/good morning|swan|swimming|bird dog|romanian|deadlift|bent-over|rdl/i.test(n)) s.add('erectors');
  if (/side plank|suitcase|copenhagen/i.test(n)) s.add('ql');
  if (/clamshell|leg circles|kneeling side kick|90\/90|airplane|hip external/i.test(n)) s.add('rotators');
  // One-leg lower-body work always loads the standing hip's glute medius.
  if (e.g.includes('glutes') && /single-leg|split squat|step-up|lunge|skater|b-stance|step-down|box squat/i.test(n)) s.add('gmed');
  if (e.g.includes('abduct') && !s.has('gmed') && !s.has('rotators')) s.add('gmed');
  // A one-leg balance move always works the standing hip's glute medius.
  if (e.g.includes('balance') && /single-leg|one leg|standing|y-balance/i.test(n + text)) s.add('gmed');
  if (e.g.includes('balance') && !['foot', 'calves', 'tib', 'gmed'].some(k => s.has(k))) s.add('foot');
  e.s = [...s];
}
