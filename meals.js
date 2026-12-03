// Fuel plan content: day types, meals and grocery items.
// Built from the sailing-weekend plan (gluten-free, high protein, mostly no-cook, low-bloat),
// changed for training: a modest deficit, carbs around lift and run sessions, lighter rest days.

/* ---------- Day types ---------- */
// slots: the meals on that kind of day, in order.
const DAY_TYPES = {
  lift: { t: 'Lift day', chip: 'lift', slots: ['breakfast', 'lunch', 'pre', 'post', 'dinner'],
    note: 'Carbs go where the work is: a small carb snack before you lift and protein with carbs after. Breakfast, lunch and dinner stay protein and veg.' },
  run: { t: 'Run day', chip: 'run', slots: ['breakfast', 'lunch', 'pre', 'post', 'dinner'],
    note: 'Have the pre-run snack 60–90 minutes before you go. Afterwards, protein with some carbs. Everything else stays lean.' },
  active: { t: 'Tennis day', chip: 'tennis', slots: ['breakfast', 'lunch', 'pre', 'dinner'],
    note: 'A carb snack before you play. Otherwise eat like a rest day.' },
  rest: { t: 'Rest day', chip: 'off', slots: ['breakfast', 'lunch', 'snack', 'dinner'],
    note: 'The lean day: protein, vegetables and healthy fats, very little starch. This is where most of the deficit comes from.' },
  ski: { t: 'Ski day', chip: 'run', slots: ['breakfast', 'slope', 'lunch', 'apres', 'dinner'],
    note: 'Don’t diet on the hill. Cold and altitude burn a lot, and tired, under-fuelled legs are when falls happen. Eat a real breakfast, snack on every lift ride or two, and refuel after. Back to lean eating the next day.' },
  final: { t: 'Final push', chip: 'taper', slots: ['breakfast', 'lunch', 'snack', 'dinner'],
    note: 'One or two days out: lighter, low-bloat, moderate salt, plenty of water, no alcohol. Familiar foods only.' },
  event: { t: 'Big day', chip: 'taper', slots: ['breakfast', 'pre', 'celebrate'],
    note: 'Light, low-bloat and familiar. Then enjoy it.' },
};
// Which day types count as training (carb-friendly) days.
const CARB_DAYS = ['lift', 'run', 'active', 'ski'];
const SLOT_NAMES = {
  breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner', snack: 'Snack',
  pre: 'Before training', post: 'After training', slope: 'On the slopes', apres: 'Après-ski', celebrate: 'Celebrate',
};

/* ---------- Grocery items ---------- */
const AISLES = ['Protein', 'Dairy & eggs', 'Produce', 'Carbs (training days)', 'Pantry & drinks'];
const ING = {
  smokedSalmon: ['Smoked salmon', 0], salmon: ['Salmon fillets', 0], cod: ['Cod or white fish fillets', 0],
  prawns: ['Cooked king prawns', 0], rawPrawns: ['Raw prawns or shrimp', 0], tuna: ['Tinned tuna in spring water', 0],
  rotisserie: ['Rotisserie chicken', 0], chickenBreast: ['Chicken breast', 0], chickenThigh: ['Boneless chicken thighs', 0],
  turkeyDeli: ['Sliced deli turkey (gluten-free)', 0], turkeyMince: ['Lean turkey mince', 0], steak: ['Sirloin steak', 0],
  jerky: ['Beef jerky (gluten-free)', 0], proteinPowder: ['Gluten-free protein powder', 0],
  eggs: ['Eggs', 1], greekYogurt: ['Greek yogurt', 1], cottage: ['Cottage cheese', 1], creamCheese: ['Cream cheese', 1],
  feta: ['Feta', 1], parmesan: ['Parmesan', 1], stringCheese: ['String cheese', 1], milk: ['Milk or lactose-free milk', 1],
  almondMilk: ['Unsweetened almond milk', 1],
  avocado: ['Avocados', 2], cucumber: ['Cucumber', 2], tomatoes: ['Cherry tomatoes', 2], rocket: ['Rocket', 2],
  spinach: ['Spinach', 2], cos: ['Cos lettuce', 2], asparagus: ['Asparagus', 2], courgette: ['Courgettes', 2],
  peppers: ['Peppers', 2], greenBeans: ['Green beans', 2], celery: ['Celery', 2], pakChoi: ['Pak choi', 2],
  berries: ['Berries (frozen is fine)', 2], banana: ['Bananas', 2], apple: ['Apples', 2], lemon: ['Lemons and limes', 2],
  herbs: ['Fresh herbs (dill, coriander)', 2], ginger: ['Ginger and spring onions', 2], garlic: ['Garlic', 2],
  rice: ['Rice or microwave rice pouches', 3], potatoes: ['Baby potatoes', 3], sweetPotato: ['Sweet potatoes', 3],
  oats: ['Certified gluten-free oats', 3], riceCakes: ['Rice cakes', 3], granola: ['Gluten-free granola', 3],
  quinoa: ['Quinoa', 3], gfBar: ['Gluten-free snack bars', 3], driedFruit: ['Dried mango or dates', 3],
  oliveOil: ['Olive oil', 4], almondButter: ['Almond butter', 4], capers: ['Capers and olives', 4], dijon: ['Dijon mustard', 4],
  tamari: ['Tamari (gluten-free soy sauce)', 4], miso: ['Miso paste (gluten-free)', 4], passata: ['Passata', 4],
  nuts: ['Almonds or trail mix', 4], seeds: ['Hemp and pumpkin seeds', 4], honey: ['Honey', 4], spices: ['Taco spices (gluten-free)', 4],
  tea: ['Peppermint and ginger tea', 4],
};

/* ---------- Meals ---------- */
// slots: where it can go. cook: needs cooking. p: grams of protein (approximate).
// days: which day types it suits (default: every type except 'event').
const MEALS = [
  // Breakfasts
  { id: 'b-salmon-board', name: 'Smoked salmon & cottage cheese board', slots: ['breakfast'], p: 40, cook: false, days: ['lift', 'run', 'active', 'rest', 'final'],
    detail: '100 g smoked salmon · 150 g cottage cheese · cucumber and radish · lemon · dill', why: 'Big protein start with no cooking.', ing: ['smokedSalmon', 'cottage', 'cucumber', 'lemon', 'herbs'] },
  { id: 'b-smoothie', name: 'Protein smoothie', slots: ['breakfast', 'post', 'apres'], p: 32, cook: false,
    detail: '1 scoop protein · 250 ml almond milk · ½ cup frozen berries · 1 tbsp almond butter. Add a banana on training days.', why: 'Fast, filling, and easy to take with you.', ing: ['proteinPowder', 'almondMilk', 'berries', 'almondButter'] },
  { id: 'b-parfait', name: 'Greek yogurt parfait', slots: ['breakfast', 'snack'], p: 24, cook: false, days: ['lift', 'run', 'active', 'rest'],
    detail: '200 g Greek yogurt · 80 g berries · 1 tbsp hemp seeds · cinnamon', why: 'Protein plus gut-friendly yogurt.', ing: ['greekYogurt', 'berries', 'seeds'] },
  { id: 'b-scramble', name: 'Spinach & feta egg scramble', slots: ['breakfast'], p: 30, cook: true,
    detail: '3 eggs + 2 whites · handful of spinach · peppers · 30 g feta · 8 minutes in one pan', why: 'A cooked breakfast that’s quicker than it sounds.', ing: ['eggs', 'spinach', 'peppers', 'feta'] },
  { id: 'b-egg-muffins', name: 'Batch egg muffins', slots: ['breakfast', 'snack'], p: 24, cook: true,
    detail: 'Bake 12 on a Sunday: 10 eggs, spinach, peppers, diced turkey, 20 min at 180°C. Eat 3, heat for 30 s.', why: 'Cook once, breakfast sorted for four days.', ing: ['eggs', 'spinach', 'peppers', 'turkeyDeli'] },
  { id: 'b-oats', name: 'Protein overnight oats', slots: ['breakfast'], p: 30, cook: false, days: ['lift', 'run', 'active', 'ski'], carbs: true,
    detail: '50 g gluten-free oats · 1 scoop protein · 150 g Greek yogurt · berries · soak overnight', why: 'Slow carbs for a training or ski morning.', ing: ['oats', 'proteinPowder', 'greekYogurt', 'berries'] },
  { id: 'b-hash', name: 'Sweet potato & egg hash', slots: ['breakfast'], p: 26, cook: true, days: ['lift', 'run', 'ski'], carbs: true,
    detail: '1 small sweet potato, diced and pan-fried · peppers · 3 eggs on top · 15 minutes', why: 'A warm, carb-and-protein breakfast before a big day.', ing: ['sweetPotato', 'peppers', 'eggs'] },
  { id: 'b-salmon-wraps', name: 'Smoked salmon & cream cheese lettuce wraps', slots: ['breakfast', 'lunch'], p: 26, cook: false, days: ['rest', 'final', 'event'],
    detail: '100 g smoked salmon · 2 tbsp cream cheese · cucumber · spinach · wrapped in cos leaves', why: 'Light and low-bloat.', ing: ['smokedSalmon', 'creamCheese', 'cucumber', 'spinach', 'cos'] },
  { id: 'b-light-plate', name: 'Lemon water + light protein plate', slots: ['breakfast'], p: 28, cook: false, days: ['final', 'event'],
    detail: 'Warm lemon water first · 2 boiled eggs · 60 g smoked salmon · cucumber · black coffee if you like', why: 'Familiar, light and won’t bloat.', ing: ['eggs', 'smokedSalmon', 'cucumber', 'lemon'] },

  // Lunches
  { id: 'l-chicken-box', name: 'Rotisserie chicken & rocket box', slots: ['lunch'], p: 40, cook: false,
    detail: '150 g pulled rotisserie chicken · rocket · cherry tomatoes · cucumber · parmesan · lemon and olive oil', why: 'The no-effort high-protein lunch.', ing: ['rotisserie', 'rocket', 'tomatoes', 'cucumber', 'parmesan', 'lemon', 'oliveOil'] },
  { id: 'l-tuna-smash', name: 'Tuna & avocado smash bowl', slots: ['lunch'], p: 38, cook: false,
    detail: '1 tin tuna · ½ avocado mashed · lemon · capers · cucumber · cherry tomatoes', why: 'Protein and good fats, ready in two minutes.', ing: ['tuna', 'avocado', 'lemon', 'capers', 'cucumber', 'tomatoes'] },
  { id: 'l-nicoise', name: 'Tuna niçoise jar', slots: ['lunch'], p: 42, cook: false, days: ['lift', 'run', 'active', 'rest'],
    detail: '1 tin tuna · 2 boiled eggs · olives · cherry tomatoes · green beans · Dijon-lemon dressing · layered in a jar. Add a few boiled baby potatoes on training days.', why: 'Packs well and keeps you full all afternoon.', ing: ['tuna', 'eggs', 'capers', 'tomatoes', 'greenBeans', 'dijon', 'lemon'] },
  { id: 'l-rice-bowl', name: 'Chicken, rice & veg bowl', slots: ['lunch'], p: 40, cook: true, days: ['lift', 'run', 'ski'], carbs: true,
    detail: '150 g chicken breast (batch-cook 3 at once) · ¾ cup cooked rice · peppers · spinach · tamari and lime', why: 'Your carbs land where the training is.', ing: ['chickenBreast', 'rice', 'peppers', 'spinach', 'tamari', 'lemon'] },
  { id: 'l-turkey-wraps', name: 'Turkey & avocado lettuce wraps', slots: ['lunch'], p: 30, cook: false,
    detail: '120 g deli turkey · ½ avocado · cucumber · tomato · Dijon · rolled in cos leaves', why: 'Like a sandwich, without the bread.', ing: ['turkeyDeli', 'avocado', 'cucumber', 'tomatoes', 'dijon', 'cos'] },
  { id: 'l-prawn-plate', name: 'Prawn & avocado plate', slots: ['lunch', 'dinner'], p: 38, cook: false, days: ['rest', 'active', 'final'],
    detail: '200 g cooked king prawns · ½ avocado · cucumber · coriander · lime · chilli flakes', why: 'Very lean protein, very little effort.', ing: ['prawns', 'avocado', 'cucumber', 'herbs', 'lemon'] },
  { id: 'l-quinoa-salmon', name: 'Salmon & quinoa salad', slots: ['lunch'], p: 35, cook: true, days: ['lift', 'run', 'active'], carbs: true,
    detail: 'Leftover or tinned salmon · ½ cup cooked quinoa · cucumber · tomatoes · rocket · lemon-olive oil', why: 'Omega-3s for recovery and carbs for training.', ing: ['salmon', 'quinoa', 'cucumber', 'tomatoes', 'rocket', 'lemon', 'oliveOil'] },
  { id: 'l-light-bowl', name: 'Rotisserie chicken & avocado bowl', slots: ['lunch'], p: 36, cook: false, days: ['final'],
    detail: '150 g pulled chicken · ½ avocado · rocket · cherry tomatoes · lemon and olive oil', why: 'Simple and familiar for the final days.', ing: ['rotisserie', 'avocado', 'rocket', 'tomatoes', 'lemon', 'oliveOil'] },
  { id: 'l-ski-packed', name: 'Packed ski lunch', slots: ['lunch'], p: 35, cook: false, days: ['ski'], carbs: true,
    detail: 'Chicken and rice in a thermos or box · or 2 rice cakes with turkey and avocado · plus a piece of fruit', why: 'Saves you from fried lodge food.', ing: ['rotisserie', 'rice', 'riceCakes', 'turkeyDeli', 'avocado', 'apple'] },
  { id: 'l-lodge', name: 'Lodge lunch, the smart way', slots: ['lunch'], p: 35, cook: false, days: ['ski'], carbs: true,
    detail: 'Grilled chicken, chili without beans, or soup plus a baked potato. Skip fried food and bread (gluten). Ask about gluten-free options.', why: 'Real food at the halfway point keeps the afternoon safe.', ing: [] },

  // Dinners (mostly home-cooked)
  { id: 'd-salmon-asparagus', name: 'Pan-fried salmon with asparagus', slots: ['dinner'], p: 40, cook: true,
    detail: '180 g salmon fillet · roasted asparagus · lemon butter · 10 minutes. Add baby potatoes on training days.', why: 'Omega-3s help recovery between sessions.', ing: ['salmon', 'asparagus', 'lemon'] },
  { id: 'd-steak-spinach', name: 'Sirloin steak & garlic spinach', slots: ['dinner'], p: 42, cook: true, days: ['lift', 'run', 'active', 'rest'],
    detail: '150 g lean sirloin · spinach wilted with garlic · 1 tsp olive oil · 12 minutes. Add sweet potato wedges on training days.', why: 'Iron and protein for building muscle.', ing: ['steak', 'spinach', 'garlic', 'oliveOil'] },
  { id: 'd-cod-courgette', name: 'Baked cod with courgette', slots: ['dinner'], p: 40, cook: true,
    detail: '200 g cod · sliced courgette · capers · lemon · olive oil · bake together 15 min at 200°C', why: 'Very lean and light on the stomach.', ing: ['cod', 'courgette', 'capers', 'lemon', 'oliveOil'] },
  { id: 'd-traybake', name: 'Sheet-pan chicken thighs, peppers & potatoes', slots: ['dinner'], p: 40, cook: true, days: ['lift', 'run', 'ski'], carbs: true,
    detail: '2 chicken thighs · peppers · courgette · 150 g baby potatoes · olive oil, paprika · one tray, 30 min at 200°C', why: 'Recovery carbs and protein in one tray.', ing: ['chickenThigh', 'peppers', 'courgette', 'potatoes', 'oliveOil'] },
  { id: 'd-traybake-lean', name: 'Sheet-pan chicken & veg (no potatoes)', slots: ['dinner'], p: 40, cook: true, days: ['rest', 'active'],
    detail: '150 g chicken breast · peppers · courgette · cherry tomatoes · olive oil and herbs · 25 min at 200°C', why: 'Same easy tray, lighter for a rest day.', ing: ['chickenBreast', 'peppers', 'courgette', 'tomatoes', 'oliveOil'] },
  { id: 'd-meatballs', name: 'Turkey meatballs with courgetti', slots: ['dinner'], p: 38, cook: true, days: ['lift', 'run', 'active', 'rest'],
    detail: '150 g turkey mince + 1 egg + garlic (no breadcrumbs) · simmer in passata · spiralised courgette. Add rice on training days.', why: 'Comfort food that fits the plan; makes great leftovers.', ing: ['turkeyMince', 'eggs', 'garlic', 'passata', 'courgette'] },
  { id: 'd-stir-fry', name: 'Prawn & veg stir-fry with rice', slots: ['dinner'], p: 35, cook: true, days: ['lift', 'run', 'ski'], carbs: true,
    detail: '200 g raw prawns · peppers · pak choi · ginger · garlic · tamari · ¾ cup rice · 10 minutes', why: 'Quick carbs and protein after a hard day.', ing: ['rawPrawns', 'peppers', 'pakChoi', 'ginger', 'garlic', 'tamari', 'rice'] },
  { id: 'd-salmon-sweet', name: 'Salmon, sweet potato & greens', slots: ['dinner'], p: 40, cook: true, days: ['lift', 'run', 'ski'], carbs: true,
    detail: '180 g salmon · 1 small roasted sweet potato · green beans · lemon · 25 minutes', why: 'Refills your legs for tomorrow.', ing: ['salmon', 'sweetPotato', 'greenBeans', 'lemon'] },
  { id: 'd-taco-cups', name: 'Turkey taco lettuce cups', slots: ['dinner'], p: 36, cook: true, days: ['lift', 'run', 'active', 'rest'],
    detail: '150 g turkey mince · gluten-free taco spices · tomatoes · avocado · lime · served in cos leaves', why: 'Fun, fast and lean.', ing: ['turkeyMince', 'spices', 'tomatoes', 'avocado', 'lemon', 'cos'] },
  { id: 'd-miso-fish', name: 'Steamed white fish in light miso broth', slots: ['dinner'], p: 38, cook: true, days: ['rest', 'final'],
    detail: '200 g cod or hake · light miso broth · ginger · spring onion · steamed pak choi', why: 'Very light the night before a big day.', ing: ['cod', 'miso', 'ginger', 'pakChoi'] },
  { id: 'd-chicken-roast-veg', name: 'Rotisserie chicken & roast veg', slots: ['dinner'], p: 40, cook: false, days: ['rest', 'active', 'final'],
    detail: '150 g rotisserie chicken · tray of roast peppers, courgette and tomatoes · olive oil', why: 'Almost no cooking on a busy night.', ing: ['rotisserie', 'peppers', 'courgette', 'tomatoes', 'oliveOil'] },

  // Snacks (rest and final days)
  { id: 's-yogurt', name: 'Greek yogurt + berries', slots: ['snack'], p: 15, cook: false,
    detail: '150 g Greek yogurt · small handful blueberries · cinnamon', why: 'Protein to bridge to dinner.', ing: ['greekYogurt', 'berries'] },
  { id: 's-eggs-celery', name: 'Boiled eggs + celery', slots: ['snack', 'slope'], p: 14, cook: false,
    detail: '2 boiled eggs (boil a batch on Sunday) · celery sticks · salt', why: 'Portable protein.', ing: ['eggs', 'celery'] },
  { id: 's-turkey-rolls', name: 'Turkey roll-ups', slots: ['snack'], p: 18, cook: false,
    detail: '80 g deli turkey · ¼ avocado · cucumber · rolled in cos leaves', why: 'Savoury protein hit.', ing: ['turkeyDeli', 'avocado', 'cucumber', 'cos'] },
  { id: 's-cottage', name: 'Cottage cheese & cucumber', slots: ['snack'], p: 16, cook: false,
    detail: '120 g cottage cheese · cucumber · black pepper · pumpkin seeds', why: 'Slow protein, good before bed.', ing: ['cottage', 'cucumber', 'seeds'] },
  { id: 's-shake', name: 'Protein shake', slots: ['snack'], p: 25, cook: false,
    detail: '1 scoop protein in water or almond milk', why: 'The easiest way to hit your protein target.', ing: ['proteinPowder', 'almondMilk'] },

  // Before training
  { id: 'p-banana', name: 'Banana + almond butter', slots: ['pre'], p: 4, cook: false,
    detail: '1 banana · 1 tbsp almond butter · 60–90 min before', why: 'Quick carbs that sit well.', ing: ['banana', 'almondButter'] },
  { id: 'p-rice-cakes', name: 'Rice cakes with yogurt & honey', slots: ['pre'], p: 12, cook: false,
    detail: '2 rice cakes · 100 g Greek yogurt · drizzle of honey', why: 'Light carbs plus a little protein.', ing: ['riceCakes', 'greekYogurt', 'honey'] },
  { id: 'p-oats', name: 'Small bowl of oats & berries', slots: ['pre'], p: 8, cook: true,
    detail: '30 g gluten-free oats cooked with milk · berries', why: 'Steady energy for a longer session.', ing: ['oats', 'milk', 'berries'] },
  { id: 'p-apple-cheese', name: 'Apple + string cheese', slots: ['pre'], p: 7, cook: false,
    detail: '1 apple · 1 string cheese', why: 'Small and portable.', ing: ['apple', 'stringCheese'] },

  // After training
  { id: 'r-shake-banana', name: 'Protein shake + banana', slots: ['post', 'apres'], p: 27, cook: false,
    detail: '1 scoop protein · water or milk · 1 banana', why: 'Protein and carbs straight after the session.', ing: ['proteinPowder', 'banana'] },
  { id: 'r-yogurt-granola', name: 'Greek yogurt, berries & granola', slots: ['post'], p: 22, cook: false,
    detail: '200 g Greek yogurt · berries · 2 tbsp gluten-free granola', why: 'Recovery snack that feels like a treat.', ing: ['greekYogurt', 'berries', 'granola'] },
  { id: 'r-choc-milk', name: 'Chocolate milk + boiled egg', slots: ['post', 'apres'], p: 20, cook: false,
    detail: '300 ml chocolate milk (lactose-free is fine) · 1 boiled egg', why: 'The classic recovery drink.', ing: ['milk', 'eggs'] },
  { id: 'r-rice-cakes-turkey', name: 'Rice cakes with turkey & avocado', slots: ['post'], p: 20, cook: false,
    detail: '2 rice cakes · 80 g deli turkey · ¼ avocado', why: 'Savoury recovery option.', ing: ['riceCakes', 'turkeyDeli', 'avocado'] },

  // Ski day
  { id: 'o-pocket', name: 'Pocket pack', slots: ['slope'], p: 15, cook: false, days: ['ski'],
    detail: 'Trail mix · a gluten-free bar · dried mango · a stick of jerky. Eat a little every lift ride or two.', why: 'Steady energy in the cold, so legs don’t fade.', ing: ['nuts', 'gfBar', 'driedFruit', 'jerky'] },
  { id: 'o-banana-cheese', name: 'Banana, nut butter & cheese', slots: ['slope'], p: 12, cook: false, days: ['ski'],
    detail: 'A banana · almond butter squeeze pack · 2 string cheeses', why: 'Carbs and a bit of protein, easy with gloves.', ing: ['banana', 'almondButter', 'stringCheese'] },

  // Big day
  { id: 'e-pre', name: 'Smoked salmon & avocado', slots: ['pre'], p: 18, cook: false, days: ['event'],
    detail: '80 g smoked salmon · ¼ avocado · cucumber · lemon', why: 'Light, no bloat, steady energy.', ing: ['smokedSalmon', 'avocado', 'cucumber', 'lemon'] },
  { id: 'e-celebrate', name: 'Enjoy it', slots: ['celebrate'], p: 0, cook: false, days: ['event'],
    detail: 'Eat normally at the celebration. Water between drinks.', why: 'You did the work.', ing: [] },
];
const MEAL = Object.fromEntries(MEALS.map(m => [m.id, m]));

const FUEL_TIPS = [
  'Gluten-free checks: tamari not soy sauce, certified gluten-free oats, and read labels on deli meat, jerky and sausages.',
  'Batch-cook on Sunday: boil a dozen eggs, bake egg muffins, cook 3 chicken breasts and a pot of rice.',
  'Water: about 2.5 L a day, more on ski days. Peppermint or ginger tea after dinner.',
  'Low-bloat: go easy on raw broccoli, cabbage, onion, beans and fizzy drinks, especially in the final days.',
  'Keep salt moderate; deli meat and jerky are the usual hidden sources.',
  'Sleep 7–8 hours. Poor sleep makes you hungrier and holds water.',
  'No alcohol until the big day, or keep it to one drink.',
  'Hungry on a rest day? Add protein or vegetables, not snacks.',
];
