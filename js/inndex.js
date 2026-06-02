var btnReci = document.getElementById("btnRecipe");
var container = document.getElementById("recipeContainer");
function updatecontent(){
  var randomIndex = Math.floor(Math.random() * DailyMeal.length);
  var meal = DailyMeal[randomIndex];

var ingredientsHTML = "";
var ingredientsArray = Object.values(meal.Ingredients);
for (var i = 0; i < ingredientsArray.length; i++) {
  ingredientsHTML += `
    <li>
      <span class="num">${i + 1}</span>
      ${ingredientsArray[i]}
    </li>
  `;
}

var InstructionHTML = "";
var instructionsArray = Object.values(meal.Instruction);
for (var i = 0; i < instructionsArray.length; i++) {
  InstructionHTML += `
    <li class="d-flex mb-2 align-items-center justify-content-center">
    <span class="step-num">${i + 1}</span>
        <p class="ms-3 flex-grow-1">
          ${instructionsArray[i]}
        </p>
    </li>
  `;
}

var warningBox = "";

if (meal.maker.CookTime > 45) {
  warningBox = `
    <div class="totti d-flex align-items-center">
      <i class="fa-solid fa-triangle-exclamation"></i>
      <div>
        <h3 class="mb-0">Extended Preparation Time</h3>
        <p>This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
      </div>
    </div>
  `;
}


  container.innerHTML=` <div class="col-md-5 position-relative left-img ">
        <div><img class="cool" src="${meal.img}" alt="cook"></div>
        <div class="rating-badge">
        <i class="fa-solid fa-star text-warning"></i>
        <span>${meal.details.rating}</span> <span class="recja">(${meal.details.reviews} reviews)</span>
        </div>
        <div class="row text-center px-5 justify-content-center garensh">
        <div class="col-4 info-box ">
        <i class="fa-solid fa-clock"></i>
        <p class="m-0 ">Prep Time</p>
        <span>${meal.maker.PrepTime} min</span>
        </div>
        <div class="col-4 info-box ">
        <i class="fa-solid fa-fire-burner"></i>
        <p class="m-0 ">Cook Time</p>
        <span> ${meal.maker.CookTime} min</span>
        </div>
        <div class="col-4 info-box ">
        <i class="fa-solid fa-users"></i>
        <p class="m-0 ">Servings</p>
        <span>${meal.maker.Servings} people</span>
        </div>
        </div>
        </div>
        <!-- Right Content -->
        <div class="col-md-7 px-4 py-4 position-relative casisia">
        <div class="loreti">
            <span>${meal.area.HoW}</span>
            <span>${meal.area.Location}</span>
        </div> 
        <div class="d-flex align-items-center justify-content-between noop">
            <h3>${meal.name}</h3>
            <div>
                <i class="fa-solid fa-bookmark"></i>
                <i class="fa-solid fa-share-nodes"></i>
            </div>
        </div>
        <p class="text-muted">${meal.title}</p>
        ${warningBox}
        <ul class="nav justify-content-evenly align-items-center position-relative" id="myTab" role="tablist">
            <div class="line2"></div>
        <li class="nav-item col-3 d-flex align-items-center" role="presentation">
            <button class="nav-link active" id="Ingredients-tab" data-bs-toggle="tab" data-bs-target="#Ingredients-tab-pane" type="button" role="tab" aria-controls="Ingredients-tab-pane" aria-selected="true"> <i class="fa-solid fa-list-check"></i> Ingredients</button> 
        </li>
        <li class="nav-item col-3 d-flex align-items-center" role="presentation"> 
            <button class="nav-link" id="Instructions-tab" data-bs-toggle="tab" data-bs-target="#Instructions-tab-pane" type="button" role="tab" aria-controls="Instructions-tab-pane" aria-selected="false"><i class="fa-solid fa-book-open"></i> Instructions</button>
        </li>
        <li class="nav-item col-3 d-flex align-items-center" role="presentation">
            
            <button class="nav-link" id="Nutrition-tab" data-bs-toggle="tab" data-bs-target="#Nutrition-tab-pane" type="button" role="tab" aria-controls="Nutrition-tab-pane" aria-selected="false"><i class="fa-solid fa-chart-pie"></i> Nutrition</button>  
        </li>
        <li class="nav-item col-3 d-flex align-items-center" role="presentation">
            <button class="nav-link" id="Chef-tab" data-bs-toggle="tab" data-bs-target="#Chef-tab-pane" type="button" role="tab" aria-controls="Chef-tab-pane" aria-selected="false"> <i class="fa-solid fa-lightbulb"></i> Chef's Tips</button> 
        </li>
        
        </ul>
        <div class="tab-content" id="myTabContent">
            <div class="tab-pane fade show active" id="Ingredients-tab-pane" role="tabpanel" aria-labelledby="Ingredients-tab" tabindex="0">
                <div class="ingredients-box">
                    <ul class="list-unstyled">
                        <ul class="list-unstyled">
                          ${ingredientsHTML}
                        </ul>
                    </ul>
                </div>
            </div>
            <div class="tab-pane fade" id="Instructions-tab-pane" role="tabpanel" aria-labelledby="Instructions-tab" tabindex="0">
                <div class="container my-4">
                <ul class="list-unstyled steps-list">
                      ${InstructionHTML}
                </ul>
            </div>
            </div>
            <div class="tab-pane fade" id="Nutrition-tab-pane" role="tabpanel" aria-labelledby="Nutrition-tab" tabindex="0">
                <div class="container ">
                <div class="row g-3 ball">
                    <div class="col-md-6 ">
                    <div class="nutrient-box d-flex align-items-center justify-content-between">
                        <div class="d-flex align-items-center gap-0">
                        <div class="icon calories">
                            <i class="fa-solid fa-fire"></i>
                        </div>
                        <span>Calories</span>
                        </div>
                        <strong>${meal.Nutrtion.Calories} kcal</strong>
                    </div>
                    </div>

                    <div class="col-md-6">
                    <div class="nutrient-box d-flex align-items-center justify-content-between">
                        <div class="d-flex align-items-center gap-0">
                        <div class="icon protein">
                            <i class="fa-solid fa-dumbbell"></i>
                        </div>
                        <span>Protein</span>
                        </div>
                        <strong>${meal.Nutrtion.Protein}g</strong>
                    </div>
                    </div>

                    <div class="col-md-6">
                    <div class="nutrient-box d-flex align-items-center justify-content-between">
                        <div class="d-flex align-items-center gap-0">
                        <div class="icon carbs">
                            <i class="fa-solid fa-wheat-awn"></i>
                        </div>
                        <span>Carbohydrates</span>
                        </div>
                        <strong>${meal.Nutrtion.Carbohydrates}g</strong>
                    </div>
                    </div>

                    <div class="col-md-6">
                    <div class="nutrient-box d-flex align-items-center justify-content-between">
                        <div class="d-flex align-items-center gap-0">
                        <div class="icon fat">
                            <i class="fa-solid fa-droplet"></i>
                        </div>
                        <span>Fat</span>
                        </div>
                        <strong>${meal.Nutrtion.Fat}g</strong>
                    </div>
                    </div>

                    <div class="col-md-6">
                    <div class="nutrient-box d-flex align-items-center justify-content-between">
                        <div class="d-flex align-items-center gap-0">
                        <div class="icon fiber">
                            <i class="fa-solid fa-seedling"></i>
                        </div>
                        <span>Fiber</span>
                        </div>
                        <strong>${meal.Nutrtion.Fiber}g</strong>
                    </div>
                    </div>

                    <div class="col-md-6">
                    <div class="nutrient-box d-flex align-items-center justify-content-between">
                        <div class="d-flex align-items-center gap-0">
                        <div class="icon sodium">
                            <i class="fa-solid fa-cube"></i>
                        </div>
                        <span>Sodium</span>
                        </div>
                        <strong>${meal.Nutrtion.Sodium}mg</strong>
                    </div>
                    </div>

                </div>
                </div>

            </div>
            <div class="tab-pane fade" id="Chef-tab-pane" role="tabpanel" aria-labelledby="Chef-tab" tabindex="0">
                <div class="container py-4">
                    <div class="tips-box">

                        <div class="tip-item d-flex align-items-start">
                        <div class="tip-icon">
                            <i class="fa-solid fa-check"></i>
                        </div>
                        <p>${meal.ChefsTips.Chef1}</p>
                        </div>
                        <div class="tip-item d-flex align-items-start">
                        <div class="tip-icon">
                            <i class="fa-solid fa-check"></i>
                        </div>
                        <p>${meal.ChefsTips.Chef2}</p>
                        </div>

                        <div class="tip-item d-flex align-items-start">
                        <div class="tip-icon">
                            <i class="fa-solid fa-check"></i>
                        </div>
                        <p>${meal.ChefsTips.Chef3}</p>
                        </div>

                        <div class="tip-item d-flex align-items-start">
                        <div class="tip-icon">
                            <i class="fa-solid fa-check"></i>
                        </div>
                        <p>${meal.ChefsTips.Chef4}</p>
                        </div>

                        <div class="tip-item d-flex align-items-start">
                        <div class="tip-icon">
                            <i class="fa-solid fa-check"></i>
                        </div>
                        <p>${meal.ChefsTips.Chef5}</p>
                        </div>

                    </div>
                </div>
                
            </div>
            <div class="btn-container">
                <div class="linej"></div>
                <button onclick="updatecontent()" id="btnRecipe" class="hagii"><i class="fa-solid fa-rotate me-2"></i>Try Another Recipe</button>
            </div>
        </div>
        
        `  
};

var DailyMeal = [
  {
    id: 1,
    img:"./img/BBQ Pulled.avif",
    name:"Caprese Sandwich",
    title:"Juicy homemade burger with all the fixings",
    details: {
      reviews: "389",
      rating: "4.7"
    },
    maker: {
      PrepTime: "20",
      CookTime: "30",
      Servings: "4"
    },
    area: {
      HoW: "Easy",
      Location: "American",
    },
    Ingredients: {
      ingr1: "1 ciabatta bread",
      ingr2: "200g fresh mozzarella, sliced",
      ingr3: "2 large tomatoes, sliced",
      ingr4: "Fresh basil leaves",
      ingr5: "3 tablespoons pesto",
      ingr6: "2 tablespoons balsamic glaze",
      ingr7: "Olive oil",
      ingr8: "Salt and pepper",
    },
    Instruction: {
      instr1: "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      instr2: "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      instr3: "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      instr4: "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      instr5: "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta.",
    },
    Nutrtion: {
      Calories: "650",
      Carbohydrates: "42",
      Fiber: "2",
      Protein: "38",
      Fat: "35",
      Sodium: "920",
    },
    ChefsTips: {
      Chef1: "Use a pizza stone for crispier crust",
      Chef2: "Don't overload with toppings - less is more",
      Chef3: "Add basil after baking to keep it fresh",
      Chef4: "Let dough rest properly for best texture",
    }
  },
  {
    id: 2,
    img:"./img/CaesarSalad.avif",
    name:"French Onion Soup",
    title:"Rich beef broth with caramelized onions and melted cheese",
    details: {
      reviews: "267",
      rating: "4.7"
    },
    maker: {
      PrepTime: "15",
      CookTime: "60",
      Servings: "4"
    },
    area: {
      HoW: "Easy",
      Location: "American",
    },
    Ingredients: {
      ingr1: "4 large onions, thinly sliced",
      ingr2: "4 tablespoons butter",
      ingr3: "1 liter beef broth",
      ingr4: "1/2 cup white wine",
      ingr5: "2 bay leaves",
      ingr6: "Fresh thyme",
      ingr7: "Baguette slices",
      ingr8: "200g Gruyère cheese, grated",
    },
    Instruction: {
      instr1: "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      instr2: "Add white wine and deglaze the pot, scraping up brown bits.",
      instr3: "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      instr4: "Meanwhile, toast baguette slices until golden.",
      instr5: "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      instr6: "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
    },
    Nutrtion: {
      Calories: "380",
      Carbohydrates: "36",
      Fiber: "4",
      Protein: "18",
      Fat: "18",
      Sodium: "980",
    },
    ChefsTips: {
      Chef1: "Patience is key - don't rush the onion caramelization",
      Chef2: "Use good quality beef broth for best flavor",
      Chef3: "Gruyère can be substituted with Swiss cheese",
      Chef4: "Watch carefully when broiling to avoid burning",
    }
  },
  {
    id: 3,
    img:"./img/Vegetable.avif",
    name:"Vegetable Curry",
    title:"Hearty vegetarian curry with coconut milk",
    details: {
      reviews: "289",
      rating: "4.6"
    },
    maker: {
      PrepTime: "20",
      CookTime: "30",
      Servings: "4"
    },
    area: {
      HoW: "Easy",
      Location: "Asian",
    },
    Ingredients: {
      ingr1: "2 potatoes, cubed",
      ingr2: "1 cauliflower, florets",
      ingr3: "2 carrots, sliced",
      ingr4: "1 can chickpeas",
      ingr5: "400ml coconut milk",
      ingr6: "3 tablespoons curry powder",
      ingr7: "1 onion, diced",
      ingr8: "3 cloves garlic, minced",
      ingr9: "Fresh spinach",
    },
    Instruction: {
      instr1: "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      instr2: "Add potatoes and carrots, cook for 5 minutes.",
      instr3: "Pour in coconut milk and 1 cup water. Bring to simmer.",
      instr4: "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      instr5: "Stir in fresh spinach and cook until wilted.",
      instr6: "Serve hot over basmati rice or with naan bread.",
    },
    Nutrtion: {
      Calories: "380",
      Carbohydrates: "48",
      Fiber: "12",
      Protein: "14",
      Fat: "16",
      Sodium: "480",
    },
    ChefsTips: {
      Chef1: "Add vegetables in order of cooking time needed",
      Chef2: "Adjust curry powder amount to taste",
      Chef3: "Use full-fat coconut milk for creamier curry",
      Chef4: "Add protein like tofu or paneer if desired",
      Chef5: "Add protein like tofu or paneer if desired",
    }
  },
 
  {
    id: 4,
    img:"./img/Greek.avif",
    name:"Greek Moussaka",
    title:"Traditional layered eggplant casserole with lamb",
    details: {
      reviews: "234",
      rating: "4.8"
    },
    maker: {
      PrepTime: "30",
      CookTime: "60",
      Servings: "4"
    },
    area: {
      HoW: "Intermediate",
      Location: "Mediterranean",
    },
    Ingredients: {
      ingr1: "3 large eggplants, sliced",
      ingr2: "500g ground lamb",
      ingr3: "400g canned tomatoes",
      ingr4: "1 onion, diced",
      ingr5: "3 cloves garlic, minced",
      ingr6: "500ml béchamel sauce",
      ingr7: "Cinnamon and oregano",
      ingr8: "Olive oil",
    },
    Instruction: {
      instr1: "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      instr2: "Brush eggplant slices with olive oil, grill or bake until softened.",
      instr3: "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      instr4: "APreheat oven to 180°C (350°F).",
      instr5: "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      instr6: "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
    },
    Nutrtion: {
      Calories: "580",
      Carbohydrates: "32",
      Fiber: "8",
      Protein: "36",
      Fat: "32",
      Sodium: "820",
    },
    ChefsTips: {
      Chef1: "Salt eggplant to remove bitterness",
      Chef2: "Don't skip the resting time - it helps set the layers",
      Chef3: "Use ground beef if lamb is unavailable",
      Chef4: "Make ahead and reheat for easier serving",
    }
  },
 
  {
    id: 5,
    img:"./img/Creamy.avif",
    name:"Creamy Spaghetti Carbonara",
    title:"A classic Italian pasta dish with eggs, cheese, and pancetta",
    details: {
      reviews: "234",
      rating: "4.8"
    },
    maker: {
      PrepTime: "15",
      CookTime: "20",
      Servings: "4"
    },
    area: {
      HoW: "Easy",
      Location: "Italian",
    },
    Ingredients: {
      ingr1: "400g spaghetti pasta",
      ingr2: "200g pancetta or guanciale, diced",
      ingr3: "4 large eggs",
      ingr4: "100g Pecorino Romano cheese, grated",
      ingr5: "50g Parmesan cheese, grated",
      ingr6: "500ml béchamel sauce",
      ingr7: "Freshly ground black pepper",
      ingr8: "Salt for pasta water",
    },
    Instruction: {
      instr1: "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      instr2: "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      instr3: "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      instr4: "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      instr5: "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      instr6: "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    },
    Nutrtion: {
      Calories: "520",
      Carbohydrates: "62",
      Fiber: "3",
      Protein: "28",
      Fat: "18",
      Sodium: "680",
    },
    ChefsTips: {
      Chef1: "Use room temperature eggs for a smoother sauce consistency",
      Chef2: "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      Chef3: "Reserve extra pasta water - it's the secret to perfect creaminess",
      Chef4: "Freshly grated cheese makes all the difference in flavor",
      Chef5: "Never add cream - authentic carbonara is made with eggs only",
    }
  },
  {
    id: 5,
    img:"./img/Beef.avif",
    name:"Beef Tacos",
    title:"Flavorful Mexican tacos with seasoned ground beef",
    details: {
      reviews: "278",
      rating: "4.6"
    },
    maker: {
      PrepTime: "15",
      CookTime: "20",
      Servings: "4"
    },
    area: {
      HoW: "Easy",
      Location: "American",
    },
    Ingredients: {
      ingr1: "500g ground beef",
      ingr2: "8 taco shells",
      ingr3: "1 onion, diced",
      ingr4: "2 tablespoons taco seasoning",
      ingr5: "Shredded lettuce",
      ingr6: "Diced tomatoes",
      ingr7: "Shredded cheddar cheese",
      ingr8: "Sour cream",
      ingr9: "Salsa"
    },
    Instruction: {
      instr1: "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      instr2: "Add diced onion and cook until softened, about 5 minutes.",
      instr3: "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      instr4: "Warm taco shells according to package directions.",
      instr5: "Fill each shell with seasoned beef.",
      instr6: "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    },
    Nutrtion: {
      Calories: "420",
      Carbohydrates: "32",
      Fiber: "4",
      Protein: "4",
      Fat: "20",
      Sodium: "780",
    },
    ChefsTips: {
      Chef1: "Drain excess fat from beef for healthier tacos",
      Chef2: "Warm shells in oven for better texture",
      Chef3: "Prepare all toppings before cooking beef",
      Chef4: "Use ground turkey for a lighter option",
    }
  },
 
  {
    id: 7,
    img:"./img/Lasagna.avif",
    name:"Lasagna Bolognese",
    title:"Layered Italian pasta with rich meat sauce and béchamel",
    details: {
      reviews: "478",
      rating: "4.9"
    },
    maker: {
      PrepTime: "30",
      CookTime: "90",
      Servings: "4"
    },
    area: {
      HoW: "Intermediate",
      Location: "Italian",
    },
    Ingredients: {
      ingr1: "12 lasagna sheets",
      ingr2: "500g ground beef",
      ingr3: "400g canned tomatoes",
      ingr4: "1 onion, diced",
      ingr5: "2 carrots, diced",
      ingr6: "500ml béchamel sauce",
      ingr7: "200g mozzarella, grated",
      ingr8: "100g parmesan cheese",
      ingr9: "Fresh basil"
    },
    Instruction: {
      instr1: "Cook lasagna sheets according to package directions. Drain and set aside.",
      instr2: "Cook lasagna sheets according to package directions. Drain and set aside.",
      instr3: "Preheat oven to 180°C (350°F).",
      instr4: "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      instr5: "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      instr6: "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
    },
    Nutrtion: {
      Calories: "680",
      Carbohydrates: "58",
      Fiber: "6",
      Protein: "42",
      Fat: "28",
      Sodium: "920",
    },
    ChefsTips: {
      Chef1: "Make bolognese sauce a day ahead for better flavor",
      Chef2: "Don't skip the resting time after baking",
      Chef3: "Use fresh pasta sheets for best texture",
      Chef4: "Freeze leftovers in individual portions",
    }
  },
  {
    id: 9,
    img:"./img/Shrimp.avif",
    name:"Shrimp Scampi",
    title:"Garlicky shrimp in white wine butter sauce",
    details: {
      reviews: "356",
      rating: "4.8"
    },
    maker: {
      PrepTime: "10",
      CookTime: "15",
      Servings: "2"
    },
    area: {
      HoW: "Easy",
      Location: "Seafood",
    },
    Ingredients: {
      ingr1: "400g large shrimp, peeled",
      ingr2: "300g linguine pasta",
      ingr3: "6 cloves garlic, minced",
      ingr4: "1/2 cup white wine",
      ingr5: "2 carrots, diced",
      ingr6: "4 tablespoons butter",
      ingr7: "2 tablespoons olive oil",
      ingr8: "Lemon juice and zest",
      ingr9: "Red pepper flakes"
    },
    Instruction: {
      instr1: "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      instr2: "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      instr3: "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      instr4: "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      instr5: "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      instr6: "Garnish with parsley, lemon zest, and serve immediately.",
    },
    Nutrtion: {
      Calories: "520",
      Carbohydrates: "54",
      Fiber: "3",
      Protein: "36",
      Fat: "18",
      Sodium: "620",
    },
    ChefsTips: {
      Chef1: "Don't overcook shrimp - they cook very quickly",
      Chef2: "Use good quality white wine for best flavor",
      Chef3: "Toss pasta in sauce for maximum flavor absorption",
      Chef4: "Add extra lemon for bright, fresh taste",
    }
  },
  {
    id: 10,
    img:"./img/Chicken.avif",
    name:"Chicken Stir-Fry",
    title:"Quick and healthy stir-fry with colorful vegetables",
    details: {
      reviews: "324",
      rating: "4.5"
    },
    maker: {
      PrepTime: "15",
      CookTime: "15",
      Servings: "4"
    },
    area: {
      HoW: "Easy",
      Location: "Asian",
    },
    Ingredients: {
      ingr1: "500g chicken breast, sliced",
      ingr2: "2 bell peppers, sliced",
      ingr3: "1 broccoli head, florets",
      ingr4: "2 carrots, julienned",
      ingr5: "3 tablespoons soy sauce",
      ingr6: "4 tablespoons butter",
      ingr7: "2 tablespoons olive oil",
      ingr8: "2 cloves garlic, minced",
      ingr9: "Fresh ginger, grated"
    },
    Instruction: {
      instr1: "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      instr2: "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      instr3: "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      instr4: "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      instr5: "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      instr6: "Serve immediately over steamed rice or noodles.",
    },
    Nutrtion: {
      Calories: "320",
      Carbohydrates: "18",
      Fiber: "5",
      Protein: "34",
      Fat: "12",
      Sodium: "840",
    },
    ChefsTips: {
      Chef1: "Cut all ingredients before starting to cook",
      Chef2: "Keep heat high for authentic stir-fry texture",
      Chef3: "Don't overcrowd the wok or vegetables will steam",
      Chef4: "Add cashews or peanuts for extra crunch",
    }
  },
];
updatecontent();
