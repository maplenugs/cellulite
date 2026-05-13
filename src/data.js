export const galvestonLexicon = {
  proteins: [
    { id: 'p1', name: 'Chicken Breast (Cooked)', blockCost: 1, amount: 3, unit: 'oz' },
    { id: 'p2', name: 'Wild-Caught Salmon', blockCost: 1, amount: 3, unit: 'oz' },
    { id: 'p3', name: 'Firm Tofu', blockCost: 1, amount: 10, unit: 'oz' },
    { id: 'p4', name: 'Lean Pork Loin', blockCost: 1, amount: 3, unit: 'oz' },
    { id: 'p5', name: 'Large Eggs', blockCost: 1, amount: 3, unit: 'units' },
    { id: 'p6', name: 'Shrimp/Prawns', blockCost: 1, amount: 4, unit: 'oz' },
    { id: 'p7', name: 'White Fish (Cod/Tilapia)', blockCost: 1, amount: 4, unit: 'oz' },
    { id: 'p8', name: 'Sashimi (Tuna/Yellowtail)', blockCost: 1, amount: 4.5, unit: 'oz' },
    { id: 'p9', name: 'Canned Tuna (Water)', blockCost: 1, amount: 5, unit: 'oz' },
    { id: 'p10', name: 'Scallops', blockCost: 1, amount: 5, unit: 'oz' },
    { id: 'p11', name: 'Beef (Top Sirloin/Lean)', blockCost: 1, amount: 3, unit: 'oz' },
    { id: 'p12', name: 'Greek Yogurt (Full Fat)', blockCost: 1, amount: 1, unit: 'cup', notes: 'Adds 0.5 Fat Block' }
  ],
  fats: [
    { id: 'f1', name: 'Toasted Sesame Oil', blockCost: 1, amount: 1, unit: 'tbsp' },
    { id: 'f2', name: 'Extra Virgin Olive Oil', blockCost: 1, amount: 1, unit: 'tbsp' },
    { id: 'f3', name: 'Avocado', blockCost: 1, amount: 0.5, unit: 'medium' },
    { id: 'f4', name: 'Full-Fat Coconut Milk', blockCost: 1, amount: 0.25, unit: 'cup' },
    { id: 'f5', name: 'Pecans or Walnuts', blockCost: 1, amount: 1, unit: 'oz' },
    { id: 'f6', name: 'Grass-fed Butter/Ghee', blockCost: 1, amount: 1, unit: 'tbsp' },
    { id: 'f7', name: 'Macadamia Nuts', blockCost: 1, amount: 0.5, unit: 'oz' },
    { id: 'f8', name: 'Avocado Oil Mayonnaise', blockCost: 1, amount: 1.5, unit: 'tbsp' },
    { id: 'f9', name: 'Olives (Black/Green)', blockCost: 1, amount: 18, unit: 'units' },
    { id: 'f10', name: 'Almond or Peanut Butter', blockCost: 1, amount: 1.5, unit: 'tbsp' },
    { id: 'f11', name: 'Hemp Hearts/Chia Seeds', blockCost: 1, amount: 2, unit: 'tbsp' }
  ],
  carbs: [
    { id: 'c1', name: 'Brown Rice (Cooked)', blockCost: 1, amount: 0.33, unit: 'cup' },
    { id: 'c2', name: 'White Rice (Resistant)', blockCost: 1, amount: 0.33, unit: 'cup', notes: 'Cool 24h' },
    { id: 'c3', name: 'Regular Potato (Cooked)', blockCost: 1, amount: 0.5, unit: 'cup' },
    { id: 'c4', name: 'Sweet Potato (Cooked)', blockCost: 1, amount: 0.5, unit: 'cup' },
    { id: 'c5', name: 'Quinoa (Cooked)', blockCost: 1, amount: 0.5, unit: 'cup' },
    { id: 'c6', name: 'Mixed Berries', blockCost: 1, amount: 1, unit: 'cup' },
    { id: 'c7', name: 'Lentils (Cooked)', blockCost: 1, amount: 0.5, unit: 'cup' },
    { id: 'c8', name: 'Jicama (Raw)', blockCost: 0.5, amount: 1.5, unit: 'cups' },
    { id: 'c9', name: 'Oyster Sauce', blockCost: 0.5, amount: 1.5, unit: 'tbsp' },
    { id: 'c10', name: 'Apple or Orange', blockCost: 1, amount: 1, unit: 'medium' }
  ],
  free: [
    { id: 'fr1', name: 'Bok Choy / Napa Cabbage', blockCost: 0, amount: 'Unlimited', unit: 'volume' },
    { id: 'fr2', name: 'Spinach / Kale / Arugula', blockCost: 0, amount: 'Unlimited', unit: 'volume' },
    { id: 'fr3', name: 'Broccoli / Cauliflower', blockCost: 0, amount: 'Unlimited', unit: 'volume' },
    { id: 'fr4', name: 'Daikon / Seaweed / Sprouts', blockCost: 0, amount: 'Unlimited', unit: 'volume' },
    { id: 'fr5', name: 'Garlic / Ginger / Scallions', blockCost: 0, amount: 'Unlimited', unit: 'volume' },
    { id: 'fr6', name: 'Chicken Broth / Dashi', blockCost: 0, amount: 'Unlimited', unit: 'volume' }
  ],
  meals: [
    { 
      id: 'm_congee', 
      name: 'Made with Lau Chicken Congee', 
      amount: '1', 
      unit: 'Bowl', 
      notes: '0.75 Protein, 0.5 Fat, 2 Carbs. 1/4 of total pot. Uses oil & oyster sauce.',
      blockCost: 'Composite', 
      pCost: 0.75,
      fCost: 0.5,
      cCost: 2.0
    },
    { 
      id: 'm_tuna', 
      name: 'Tuna Salad w/ Snacky Side', 
      amount: '1', 
      unit: 'Serving', 
      notes: '0.5 Protein, 3 Fat, 0.5 Carbs. Inc. added celery & optional stevia.',
      blockCost: 'Composite', 
      pCost: 0.5,
      fCost: 3.0,
      cCost: 0.5
    },
    { 
      id: 'm_pancake', 
      name: 'Flaxseed Pancakes', 
      amount: '2-3', 
      unit: 'Pancakes', 
      notes: '1 Protein, 1.5 Fat, 0.5 Carbs. 1/4 of batch. Inc. stevia addition.',
      blockCost: 'Composite', 
      pCost: 1.0,
      fCost: 1.5,
      cCost: 0.5
    },
    { 
      id: 'm_bisque', 
      name: 'Roasted Tomato Bisque', 
      amount: '1', 
      unit: 'Serving', 
      notes: '0 Protein, 3 Fat, 1.5 Carbs. Uses garlic oil & extra fire-roasted tomatoes.',
      blockCost: 'Composite', 
      pCost: 0,
      fCost: 3.0,
      cCost: 1.5
    },
    { 
      id: 'm_peppers', 
      name: 'Stuffed Bell Peppers (Turkey)', 
      amount: '1', 
      unit: 'Serving', 
      notes: '2 Protein, 2.5 Fat, 0 Carbs. Inc. lean turkey, cauliflower rice, cheese.',
      blockCost: 'Composite', 
      pCost: 2.0,
      fCost: 2.5,
      cCost: 0
    },
    { 
      id: 'm_pizza', 
      name: 'Portobello Pizzas', 
      amount: '1', 
      unit: 'Serving', 
      notes: '0.5 Protein, 2 Fat, 0 Carbs. Uses garlic oil, red pepper flakes, basil.',
      blockCost: 'Composite', 
      pCost: 0.5,
      fCost: 2.0,
      cCost: 0
    },
    { 
      id: 'm_salad', 
      name: 'Steak, Spinach & Blue Cheese Salad', 
      amount: '1', 
      unit: 'Serving', 
      notes: '1 Protein, 1.5 Fat, 0.5 Carbs. 1/3 of batch. Uses 3oz prime tenderloin & added blueberries.',
      blockCost: 'Composite', 
      pCost: 1.0,
      fCost: 1.5,
      cCost: 0.5
    },
    { 
      id: 'm_bites', 
      name: 'Everything-Bagel Cucumber Bites', 
      amount: '1', 
      unit: 'Serving', 
      notes: '0 Protein, 1.5 Fat, 0 Carbs. Can use stevia & cinnamon for sweet variant.',
      blockCost: 'Composite', 
      pCost: 0,
      fCost: 1.5,
      cCost: 0
    }
  ]
};
