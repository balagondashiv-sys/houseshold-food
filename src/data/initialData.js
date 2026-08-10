// Default Initial Data for Household Food Waste Tracker

export const initialInventory = [
  {
    id: 'inv-1',
    name: 'Organic Whole Milk',
    category: 'Dairy',
    location: 'Fridge',
    quantity: 1,
    unit: 'liter',
    weightKg: 1.0,
    cost: 3.50,
    purchaseDate: '2026-08-05',
    expiryDate: '2026-08-11', // Expiring in 1 day
    notes: 'Opened 3 days ago. Store on middle shelf.',
    imageEmoji: '🥛'
  },
  {
    id: 'inv-2',
    name: 'Fresh Spinach Leaves',
    category: 'Produce',
    location: 'Fridge',
    quantity: 250,
    unit: 'grams',
    weightKg: 0.25,
    cost: 2.80,
    purchaseDate: '2026-08-04',
    expiryDate: '2026-08-10', // Expiring Today!
    notes: 'Crisper drawer. Great for smoothy or stir-fry.',
    imageEmoji: '🥬'
  },
  {
    id: 'inv-3',
    name: 'Greek Yogurt (Plain)',
    category: 'Dairy',
    location: 'Fridge',
    quantity: 500,
    unit: 'grams',
    weightKg: 0.5,
    cost: 4.20,
    purchaseDate: '2026-08-02',
    expiryDate: '2026-08-12', // Expiring in 2 days
    notes: 'Sealed. Good for breakfast parfaits.',
    imageEmoji: '🥣'
  },
  {
    id: 'inv-4',
    name: 'Artisan Whole Wheat Bread',
    category: 'Bakery',
    location: 'Pantry',
    quantity: 1,
    unit: 'loaf',
    weightKg: 0.6,
    cost: 3.90,
    purchaseDate: '2026-08-06',
    expiryDate: '2026-08-11', // Expiring in 1 day
    notes: 'Consider freezing half for toast later.',
    imageEmoji: '🍞'
  },
  {
    id: 'inv-5',
    name: 'Boneless Chicken Breast',
    category: 'Meat',
    location: 'Freezer',
    quantity: 800,
    unit: 'grams',
    weightKg: 0.8,
    cost: 8.50,
    purchaseDate: '2026-08-01',
    expiryDate: '2026-09-15', // Safe in freezer
    notes: 'Vaccum packed & labeled.',
    imageEmoji: '🍗'
  },
  {
    id: 'inv-6',
    name: 'Ripe Avocados',
    category: 'Produce',
    location: 'Fridge',
    quantity: 3,
    unit: 'pcs',
    weightKg: 0.45,
    cost: 4.50,
    purchaseDate: '2026-08-07',
    expiryDate: '2026-08-13',
    notes: 'Moved to fridge to slow ripening.',
    imageEmoji: '🥑'
  },
  {
    id: 'inv-7',
    name: 'Canned Plum Tomatoes',
    category: 'Pantry',
    location: 'Pantry',
    quantity: 2,
    unit: 'cans',
    weightKg: 0.8,
    cost: 2.20,
    purchaseDate: '2026-07-15',
    expiryDate: '2027-01-20',
    notes: 'Emergency pasta sauce backup.',
    imageEmoji: '🥫'
  },
  {
    id: 'inv-8',
    name: 'Cooked Vegetable Curry (Leftover)',
    category: 'Leftovers',
    location: 'Fridge',
    quantity: 1,
    unit: 'container',
    weightKg: 0.4,
    cost: 4.00,
    purchaseDate: '2026-08-08',
    expiryDate: '2026-08-11',
    notes: 'Reheat thoroughly before eating.',
    imageEmoji: '🍲'
  }
];

export const initialWasteLogs = [
  {
    id: 'log-1',
    itemName: 'Strawberries',
    category: 'Produce',
    quantity: 300,
    unit: 'grams',
    weightKg: 0.3,
    cost: 4.50,
    reason: 'Spoiled/Molded',
    date: '2026-08-08',
    co2ImpactKg: 0.9,
    notes: 'Left in plastic box too long near moisture.'
  },
  {
    id: 'log-2',
    itemName: 'Cheddar Cheese Slice',
    category: 'Dairy',
    quantity: 150,
    unit: 'grams',
    weightKg: 0.15,
    cost: 2.30,
    reason: 'Expired',
    date: '2026-08-06',
    co2ImpactKg: 1.2,
    notes: 'Pushed to back of fridge shelf behind juice.'
  },
  {
    id: 'log-3',
    itemName: 'Baguette',
    category: 'Bakery',
    quantity: 1,
    unit: 'piece',
    weightKg: 0.25,
    cost: 1.80,
    reason: 'Stale/Hard',
    date: '2026-08-03',
    co2ImpactKg: 0.4,
    notes: 'Forgotten on counter overnight.'
  },
  {
    id: 'log-4',
    itemName: 'Cooked Rice Extra',
    category: 'Leftovers',
    quantity: 200,
    unit: 'grams',
    weightKg: 0.2,
    cost: 1.00,
    reason: 'Cooked Too Much',
    date: '2026-07-31',
    co2ImpactKg: 0.5,
    notes: 'Made too big a batch for dinner.'
  },
  {
    id: 'log-5',
    itemName: 'Fresh Cilantro',
    category: 'Produce',
    quantity: 50,
    unit: 'grams',
    weightKg: 0.05,
    cost: 1.20,
    reason: 'Slimy/Improper Storage',
    date: '2026-07-28',
    co2ImpactKg: 0.15,
    notes: 'Did not trim stems or put in water glass.'
  }
];

export const initialBadges = [
  {
    id: 'badge-1',
    title: 'Zero Waste Starter',
    description: 'Log your first inventory item and waste entry.',
    icon: '🌱',
    unlocked: true,
    progress: 100
  },
  {
    id: 'badge-2',
    title: 'Rescue Chef',
    description: 'Cook 3 meals using expiring inventory items.',
    icon: '🍳',
    unlocked: true,
    progress: 100
  },
  {
    id: 'badge-3',
    title: 'Streak Master (7 Days)',
    description: 'Maintain a 7-day food waste prevention streak.',
    icon: '🔥',
    unlocked: false,
    progress: 71 // 5/7 days
  },
  {
    id: 'badge-4',
    title: 'Eco Guardian ($50 Saved)',
    description: 'Save over $50 in prevented food waste.',
    icon: '💎',
    unlocked: true,
    progress: 100
  },
  {
    id: 'badge-5',
    title: 'Pantry Strategist',
    description: 'Organize over 10 items in your smart inventory.',
    icon: '📦',
    unlocked: false,
    progress: 80
  },
  {
    id: 'badge-6',
    title: 'Compost Hero',
    description: 'Log 5 organic compost items instead of landfill waste.',
    icon: '♻️',
    unlocked: false,
    progress: 40
  }
];

export const initialChallenges = [
  {
    id: 'chal-1',
    title: 'Eat-Me-First Shelf Challenge',
    description: 'Designate a clear top shelf in your fridge for items expiring within 48 hours.',
    rewardPoints: 150,
    category: 'Organization',
    completed: true
  },
  {
    id: 'chal-2',
    title: 'Veggie Scrap Broth Booster',
    description: 'Collect onion peels, carrot ends, and celery tops in a freezer bag for soup broth.',
    rewardPoints: 200,
    category: 'Cooking',
    completed: false
  },
  {
    id: 'chal-3',
    title: 'Weekend Leftover Buffet',
    description: 'Clear out all fridge leftovers before your next grocery run.',
    rewardPoints: 250,
    category: 'Habits',
    completed: false
  }
];

export const categoryCO2Factors = {
  'Produce': 2.0,   // kg CO2 per kg food
  'Dairy': 4.5,
  'Meat': 15.0,
  'Bakery': 1.6,
  'Leftovers': 3.0,
  'Pantry': 1.8,
  'Beverages': 1.2
};

export const foodPresets = [
  { name: 'Apples', category: 'Produce', defaultUnit: 'pcs', avgWeightKg: 0.18, shelfDays: 14, emoji: '🍎', avgCost: 0.80 },
  { name: 'Bananas', category: 'Produce', defaultUnit: 'bunch', avgWeightKg: 0.6, shelfDays: 5, emoji: '🍌', avgCost: 1.50 },
  { name: 'Carrots', category: 'Produce', defaultUnit: 'grams', avgWeightKg: 0.5, shelfDays: 21, emoji: '🥕', avgCost: 1.20 },
  { name: 'Fresh Milk', category: 'Dairy', defaultUnit: 'liter', avgWeightKg: 1.0, shelfDays: 7, emoji: '🥛', avgCost: 3.50 },
  { name: 'Cheddar Cheese', category: 'Dairy', defaultUnit: 'grams', avgWeightKg: 0.25, shelfDays: 20, emoji: '🧀', avgCost: 4.00 },
  { name: 'Sliced Bread', category: 'Bakery', defaultUnit: 'loaf', avgWeightKg: 0.5, shelfDays: 6, emoji: '🍞', avgCost: 2.80 },
  { name: 'Eggs', category: 'Dairy', defaultUnit: 'dozen', avgWeightKg: 0.6, shelfDays: 25, emoji: '🥚', avgCost: 3.80 },
  { name: 'Ground Beef', category: 'Meat', defaultUnit: 'grams', avgWeightKg: 0.5, shelfDays: 3, emoji: '🥩', avgCost: 6.50 },
  { name: 'Chicken Breast', category: 'Meat', defaultUnit: 'grams', avgWeightKg: 0.6, shelfDays: 4, emoji: '🍗', avgCost: 7.20 },
  { name: 'Tomatoes', category: 'Produce', defaultUnit: 'pcs', avgWeightKg: 0.3, shelfDays: 7, emoji: '🍅', avgCost: 2.00 },
  { name: 'Pasta Noodles', category: 'Pantry', defaultUnit: 'box', avgWeightKg: 0.5, shelfDays: 180, emoji: '🍝', avgCost: 1.50 }
];

export const rescueRecipesData = [
  {
    id: 'rec-1',
    title: 'Crisper Drawer Everything Stir-Fry',
    timeMinutes: 20,
    difficulty: 'Easy',
    mainIngredientCategory: 'Produce',
    matchingIngredients: ['Spinach', 'Carrots', 'Broccoli', 'Peppers', 'Cabbage', 'Onions'],
    description: 'Quickly sauté wilting or excess vegetables with garlic, soy sauce, and sesame oil to save them before spoilage!',
    instructions: [
      'Chop all vegetables into uniform bite-sized pieces.',
      'Heat 1 tbsp oil in a large skillet or wok over medium-high heat.',
      'Sauté hardy veggies (carrots, broccoli) for 3-4 minutes first.',
      'Add leafy greens (spinach, kale) and garlic sauce, toss for 2 minutes until wilted.',
      'Serve hot over rice or noodles.'
    ],
    proTip: 'Add leftover cooked chicken or tofu for a protein boost.',
    imageEmoji: '🥘'
  },
  {
    id: 'rec-2',
    title: 'Ripe Fruit & Yogurt Power Smoothie',
    timeMinutes: 5,
    difficulty: 'Easy',
    mainIngredientCategory: 'Produce',
    matchingIngredients: ['Spinach', 'Strawberries', 'Bananas', 'Milk', 'Yogurt', 'Avocado'],
    description: 'Transform overripe fruits, bruised berries, or spotty bananas into a nutrient-packed creamy smoothie.',
    instructions: [
      'Place overripe fruits and spinach into a blender.',
      'Add 1/2 cup of Greek yogurt and 1 cup of milk or plant milk.',
      'Blend on high for 45-60 seconds until silky smooth.',
      'Optional: blend in a handful of ice cubes or flax seeds.'
    ],
    proTip: 'Freeze overripe banana chunks beforehand for an ice-cream-like texture!',
    imageEmoji: '🥤'
  },
  {
    id: 'rec-3',
    title: 'Savory Stale Bread Strata / French Toast Bake',
    timeMinutes: 30,
    difficulty: 'Medium',
    mainIngredientCategory: 'Bakery',
    matchingIngredients: ['Bread', 'Milk', 'Eggs', 'Cheese'],
    description: 'Turn dry, hard, or stale bread into a rich golden savory breakfast casserole or sweet French toast bake.',
    instructions: [
      'Cut stale bread into 1-inch cubes.',
      'Whisk 4 eggs, 1 cup milk, salt, pepper, and cheese in a bowl.',
      'Pour egg mixture over bread cubes in a greased baking dish.',
      'Bake at 350°F (175°C) for 25 minutes until golden and puffed.'
    ],
    proTip: 'Stale bread absorbs egg custard much better than fresh soft bread!',
    imageEmoji: '🍳'
  },
  {
    id: 'rec-4',
    title: 'Golden Leftover Curry Rice Balls / Patties',
    timeMinutes: 15,
    difficulty: 'Easy',
    mainIngredientCategory: 'Leftovers',
    matchingIngredients: ['Cooked Rice', 'Leftover Curry', 'Vegetables', 'Breadcrumbs'],
    description: 'Repurpose leftover rice or stew into crispy pan-fried snack patties.',
    instructions: [
      'Mix cold leftover rice and thick curry in a bowl with 1 egg to bind.',
      'Shape into small 2-inch patties and roll in breadcrumbs or flour.',
      'Pan-fry in a lightly oiled pan for 3 minutes per side until golden brown and crispy.'
    ],
    proTip: 'Serve with sriracha mayo or yogurt dip.',
    imageEmoji: '🧆'
  }
];

export const storageTipsData = [
  {
    category: 'Herbs & Greens',
    emoji: '🌿',
    title: 'Keep Herb Stems in Water',
    tip: 'Treat soft herbs (cilantro, parsley, mint) like fresh flowers! Cut stem tips and place upright in a glass with 1 inch of water, loosely covered with a bag in the fridge.'
  },
  {
    category: 'Produce',
    emoji: '🍎',
    title: 'Separate Ethylene Producers',
    tip: 'Apples, bananas, and tomatoes release ethylene gas which speeds up spoilage of nearby greens, berries, and cucumbers. Store them separately!'
  },
  {
    category: 'Bakery',
    emoji: '🍞',
    title: 'Freeze Bread Slices Immediately',
    tip: 'Never store bread in the fridge (it crystallizes starch faster!). Keep at room temp for 3 days, or freeze pre-sliced. Toast directly from frozen!'
  },
  {
    category: 'Dairy',
    emoji: '🧀',
    title: 'Store Milk on Middle Shelves',
    tip: 'Fridge doors fluctuate in temperature every time opened. Store milk, yogurt, and cheese on interior middle or lower shelves for maximum cold stability.'
  },
  {
    category: 'Leftovers',
    emoji: '🍲',
    title: 'The 2-Hour Cool & 3-Day Rule',
    tip: 'Cool cooked meals within 2 hours before refrigerating in airtight shallow containers. Consume within 3-4 days or freeze.'
  }
];
