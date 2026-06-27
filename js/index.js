const recipes = [
    {
        image: './img/Burger.jfif',
        title: 'Beef Burger',
        subtitle: 'Juicy beef patty with fresh lettuce and cheese',
        tag1: 'Easy',
        tag2: 'American',
        rating: '4.6',
        reviews: '(421 reviews)',
        prepTime: '15 min',
        cookTime: '10 min',
        servings: '1 person',
        nutrition: { cal: '650 kcal', protein: '42g', carbs: '45g', fat: '35g', fiber: '3g', sodium: '850mg' },
        showAlert: false,
        ingredients: [
            '200g ground beef',
            '1 burger bun',
            '1 slice cheddar cheese',
            'Lettuce, tomato, and onion',
            'Pickles',
            'Burger sauce'
        ],
        instructions: [
            'Shape the ground beef into a patty and season with salt and pepper.',
            'Grill or pan-fry the patty for 3-4 minutes per side.',
            'In the last minute of cooking, place the cheese slice on the patty to melt.',
            'Toast the burger buns slightly.',
            'Assemble the burger with sauce, lettuce, tomato, patty, and pickles.'
        ],
        tips: [
            'Use 80/20 ground beef for the juiciest patty',
            'Do not press down on the patty while cooking',
            'Let the meat rest for 2 minutes before assembling',
            'Toast the bun to prevent it from getting soggy'
        ]
    },
    {
        image: './img/Margherita Pizza.jfif',
        title: 'Margherita Pizza',
        subtitle: 'Classic Italian pizza with fresh mozzarella and basil',
        tag1: 'Intermediate',
        tag2: 'Italian',
        rating: '4.9',
        reviews: '(512 reviews)',
        prepTime: '90 min',
        cookTime: '12 min',
        servings: '2 people',
        nutrition: { cal: '580 kcal', protein: '24g', carbs: '68g', fat: '22g', fiber: '4g', sodium: '920mg' },
        showAlert: true,
        ingredients: [
            '300g pizza dough',
            '100ml tomato sauce',
            '125g fresh mozzarella',
            'Fresh basil leaves',
            '1 tablespoon olive oil',
            'Parmesan cheese for topping'
        ],
        instructions: [
            'Let pizza dough come to room temperature and rest for 1 hour.',
            'Preheat oven to maximum temperature (usually 250°C/480°F).',
            'Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.',
            'Roll out dough on a floured surface to desired thickness.',
            'Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.',
            'Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.'
        ],
        tips: [
            'Use a pizza stone for crispier crust',
            "Don't overload with toppings - less is more",
            'Add basil after baking to keep it fresh',
            'Let dough rest properly for best texture'
        ]
    },
    {
        image: './img/Salmon.jfif',
        title: 'Honey Garlic Salmon',
        subtitle: 'Pan-seared salmon with a sweet and savory glaze',
        tag1: 'Easy',
        tag2: 'Seafood',
        rating: '4.9',
        reviews: '(187 reviews)',
        prepTime: '10 min',
        cookTime: '15 min',
        servings: '2 people',
        nutrition: { cal: '380 kcal', protein: '35g', carbs: '28g', fat: '14g', fiber: '0g', sodium: '720mg' },
        showAlert: false,
        ingredients: [
            '2 salmon fillets (6oz each)',
            '3 tablespoons honey',
            '2 tablespoons soy sauce',
            '4 cloves garlic, minced',
            '1 tablespoon olive oil',
            '1 teaspoon fresh ginger, grated',
            'Sesame seeds for garnish',
            'Green onions, sliced'
        ],
        instructions: [
            'Pat salmon fillets dry with paper towels. Season with salt and pepper.',
            'In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.',
            'Heat olive oil in a large skillet over medium-high heat.',
            'Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.',
            'Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.',
            'Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice.'
        ],
        tips: [
            "Don't overcook salmon - it should be slightly pink in the center",
            'Use wild-caught salmon for best flavor and nutrition',
            'Let the sauce caramelize slightly for deeper flavor',
            'Pair with steamed broccoli or asparagus for a complete meal'
        ]
    },
    {
        image: './img/BBQ Pulled Pork.jfif',
        title: 'BBQ Pulled Pork',
        subtitle: 'Slow-cooked tender pork in smoky barbecue sauce',
        tag1: 'Easy',
        tag2: 'American',
        rating: '4.7',
        reviews: '(412 reviews)',
        prepTime: '15 min',
        cookTime: '240 min',
        servings: '4 people',
        nutrition: { cal: '620 kcal', protein: '48g', carbs: '52g', fat: '22g', fiber: '3g', sodium: '1180mg' },
        showAlert: true,
        ingredients: [
            '1kg pork shoulder',
            '1 cup BBQ sauce',
            '1/2 cup apple cider vinegar',
            '2 tablespoons brown sugar',
            '1 tablespoon paprika',
            '1 tablespoon garlic powder',
            'Burger buns',
            'Coleslaw for serving'
        ],
        instructions: [
            'Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.',
            'Place pork in slow cooker with apple cider vinegar and 1/2 cup water.',
            'Cook on low for 8 hours or high for 4 hours until meat is very tender.',
            'Remove pork and shred with two forks. Discard excess fat.',
            'Return shredded pork to slow cooker, mix with BBQ sauce.',
            'Serve on toasted buns with coleslaw on top.'
        ],
        tips: [
            'Use pork shoulder for best results - it stays moist',
            'Let pork rest before shredding for juicier meat',
            'Make your own BBQ sauce for better flavor',
            'Leftovers freeze well for up to 3 months'
        ]
    },
    {
        image: './img/Chicken Stir-Fry.jfif',
        title: 'Chicken Stir-Fry',
        subtitle: 'Quick and healthy stir-fry with colorful vegetables',
        tag1: 'Easy',
        tag2: 'Asian',
        rating: '4.5',
        reviews: '(324 reviews)',
        prepTime: '15 min',
        cookTime: '15 min',
        servings: '4 people',
        nutrition: { cal: '320 kcal', protein: '34g', carbs: '18g', fat: '12g', fiber: '5g', sodium: '840mg' },
        showAlert: false,
        ingredients: [
            '500g chicken breast, sliced',
            '2 bell peppers, sliced',
            '1 broccoli head, florets',
            '2 carrots, julienned',
            '3 tablespoons soy sauce',
            '2 tablespoons oyster sauce',
            '1 tablespoon sesame oil',
            '2 cloves garlic, minced',
            'Fresh ginger, grated'
        ],
        instructions: [
            'Mix soy sauce, oyster sauce, and sesame oil for the sauce.',
            'Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.',
            'Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.',
            'Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.',
            'Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.',
            'Serve immediately over steamed rice or noodles.'
        ],
        tips: [
            'Cut all ingredients before starting to cook',
            'Keep heat high for authentic stir-fry texture',
            "Don't overcrowd the wok or vegetables will steam",
            'Add cashews or peanuts for extra crunch'
        ]
    },
    {
        image: './img/Vegetable Curry.jfif',
        title: 'Vegetable Curry',
        subtitle: 'Hearty vegetarian curry with coconut milk',
        tag1: 'Easy',
        tag2: 'Asian',
        rating: '4.6',
        reviews: '(289 reviews)',
        prepTime: '20 min',
        cookTime: '30 min',
        servings: '4 people',
        nutrition: { cal: '380 kcal', protein: '14g', carbs: '48g', fat: '16g', fiber: '12g', sodium: '480mg' },
        showAlert: true,
        ingredients: [
            '2 potatoes, cubed',
            '1 cauliflower, florets',
            '2 carrots, sliced',
            '1 can chickpeas',
            '400ml coconut milk',
            '3 tablespoons curry powder',
            '1 onion, diced',
            '3 cloves garlic, minced',
            'Fresh spinach'
        ],
        instructions: [
            'Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.',
            'Add potatoes and carrots, cook for 5 minutes.',
            'Pour in coconut milk and 1 cup water. Bring to simmer.',
            'Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.',
            'Stir in fresh spinach and cook until wilted.',
            'Serve hot over basmati rice or with naan bread.'
        ],
        tips: [
            'Add vegetables in order of cooking time needed',
            'Adjust curry powder amount to taste',
            'Use full-fat coconut milk for creamier curry',
            'Add protein like tofu or paneer if desired'
        ]
    }
];

let currentIndex = 0;

document.getElementById('changeRecipeBtn').addEventListener('click', function() {
    const imgElement = document.getElementById('recipeImage');
    currentIndex = (currentIndex + 1) % recipes.length;
    const recipe = recipes[currentIndex];
    imgElement.src = recipe.image;
    document.getElementById('recipeTitle').textContent = recipe.title;
    document.getElementById('recipeSubtitle').textContent = recipe.subtitle;
    const tag1 = document.getElementById('tag1');
    const tag2 = document.getElementById('tag2');
    tag1.textContent = recipe.tag1;
    tag2.textContent = recipe.tag2;
    tag1.className = 'badge rounded-pill px-3 py-2 fw-normal';

    if (recipe.tag1 === 'Easy') {
        tag1.classList.add('tag-easy', 'text-success');
    } else {
        tag1.classList.add('tag-intermediate');
    }

    tag2.className = 'badge tag-cuisine text-primary rounded-pill px-3 py-2 fw-normal';

    document.getElementById('recipeRating').textContent = recipe.rating;
    document.getElementById('recipeReviews').textContent = recipe.reviews;
    document.getElementById('prepTime').textContent = recipe.prepTime;
    document.getElementById('cookTime').textContent = recipe.cookTime;
    document.getElementById('servings').textContent = recipe.servings;
    
    document.getElementById('calValue').textContent = recipe.nutrition.cal;
    document.getElementById('proteinValue').textContent = recipe.nutrition.protein;
    document.getElementById('carbsValue').textContent = recipe.nutrition.carbs;
    document.getElementById('fatValue').textContent = recipe.nutrition.fat;
    document.getElementById('fiberValue').textContent = recipe.nutrition.fiber;
    document.getElementById('sodiumValue').textContent = recipe.nutrition.sodium;

    const alertBox = document.getElementById('recipeAlert');

    if (recipe.showAlert) {
        alertBox.classList.remove('d-none');
    } else {
        alertBox.classList.add('d-none');
    }

    const ingredientsList = document.getElementById('ingredientsList');
    if (recipe.ingredients && recipe.ingredients.length > 0) {
        ingredientsList.innerHTML = recipe.ingredients.map((ing, idx) => `
            <div class="ingredient-item d-flex align-items-center">
                <span class="ingredient-num">${idx + 1}</span>
                <span class="ms-2">${ing}</span>
            </div>
        `).join('');
    }

    const instructionsList = document.getElementById('instructionsList');
    if (recipe.instructions && recipe.instructions.length > 0) {
        instructionsList.innerHTML = recipe.instructions.map((step, index) => `
            <div class="instruction-step d-flex align-items-center gap-4">
                <span class="step-num">${index + 1}</span>
                <p class="mb-0">${step}</p>
            </div>
        `).join('');
    }

    const tipsList = document.getElementById('tipsList');
    
    if (recipe.tips && recipe.tips.length > 0) {
        tipsList.innerHTML = recipe.tips.map(tip => `
            <div class="tip-item">
                <i class="fa-solid fa-circle-check"></i>
                <p class="tip-text">${tip}</p>
            </div>
        `).join('');
    }
});
