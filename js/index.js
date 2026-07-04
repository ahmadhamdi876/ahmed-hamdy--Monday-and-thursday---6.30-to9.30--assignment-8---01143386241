//variabales to get my tags in html

var img = document.getElementById("img");
var h1 = document.getElementById("h1");
var ingredientsList = document.getElementById("ingredientsList");
var instructionsList = document.getElementById("instructionsList");
var nutritionList = document.getElementById("nutritionList");
var tipsList = document.getElementById("tipsList");
var btn = document.getElementById("btn");
var p = document.getElementById("p");
var prepTimeEl = document.getElementById("prepTime");
var cookTimeEl = document.getElementById("cookTime");
var servingsEl = document.getElementById("servings");
var ratingEl = document.getElementById("ratingValue");

var difficultyEl =document.getElementById("difficultyEl");



  // this is the array my favorite food data
var meals = [
  {
  
    name: "pizza",
    des: "Healthy salad bowl with fresh vegetables and a light tahini dressing",
    price: 120,
    rating: 4.6,
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    img: "imges/photo-1509722747041-616f39b57569.avif",
    ingredients: ["Lettuce", "Tomato", "Cucumber", "Olive oil", "Lemon"],
    instructions: ["Wash vegetables", "Chop vegetables", "Mix with dressing"],
    nutrition: [
      "Calories: 180 kcal",
      "Protein: 4g",
      "Fiber: 3g",
      "Healthy Fats: 3g",
      "Sodium: 180mg",
      "Carbohydrates: 58g",
    ],
    chefTips: ["Use fresh vegetables", "Add herbs for more flavor"],
  },
  {
    name: "Salat",
    des: "Classic oven-baked pizza with rich tomato sauce and melted cheese",
    price: 180,
    rating: 4.8,
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    img: "imges/photo-1546069901-ba9599a7e63c.avif",
    ingredients: ["Dough", "Tomato sauce", "Mozzarella", "Pepperoni"],
    instructions: ["Spread sauce", "Add cheese", "Bake until golden"],
    nutrition: [
      "Calories: 320 kcal",
      "Protein: 15g",
      "Carbs: 38g",
      "Healthy Fats: 7g",
      "Sodium: 620mg",
      "Fiber: 2g",
    ],
    chefTips: ["Preheat oven well", "Do not overload toppings"],
  },
  {
    name: "pasta",
    des: "Creamy pasta with garlic, spinach, and a rich parmesan finish",
    price: 150,
    rating: 4.7,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    img: "imges/photo-1546793665-c74683f339c1.avif",
    ingredients: ["Pasta", "Garlic", "Olive oil", "Parmesan", "Spinach"],
    instructions: ["Boil pasta", "Cook garlic", "Mix with spinach and cheese"],
    nutrition: [
      "Calories: 280 kcal",
      "Protein: 12g",
      "Carbs: 45g",
      "Healthy Fats: 5g",
      "Sodium: 410mg",
      "Fiber: 4g",
    ],
    chefTips: ["Save a little pasta water", "Add cheese at the end"],
  },
  {


    name: "pad Thai",
    des: "Popular Thai stir-fried noodles with a sweet and savory flavor",
    price: 220,
    rating: 4.9,
    prepTime: 12,
    cookTime: 18,
    servings: 2,
    img: "imges/photo-1559314809-0d155014e29e.avif",
    ingredients: ["Beef patty", "Bread bun", "Cheese", "Lettuce", "Tomato"],
    instructions: [
      "Grill the patty",
      "Toast the bun",
      "Assemble with toppings",
    ],
    nutrition: [
      "Calories: 410 kcal",
      "Protein: 25g",
      "Fat: 22g",
      "Healthy Fats: 9g",
      "Sodium: 790mg",
      "Fiber: 3g",
    ],
    chefTips: ["Do not press the patty", "Let it rest briefly"],
  },
  {
   
    name: "shawarma",
    des: "Spiced grilled chicken wrapped in pita with fresh vegetables and sauce",
    price: 190,
    rating: 4.7,
    prepTime: 15,
    cookTime: 12,
    servings: 2,
    img: "imges/photo-1565299585323-38d6b0865b47.avif",
    ingredients: ["Chicken", "Pita", "Garlic sauce", "Tomato", "Pickles"],
    instructions: [
      "Cook chicken",
      "Warm pita",
      "Fill with sauce and vegetables",
    ],
    nutrition: [
      "Calories: 350 kcal",
      "Protein: 24g",
      "Carbs: 32g",
      "Healthy Fats: 8g",
      "Sodium: 700mg",
      "Fiber: 4g",
    ],
    chefTips: ["Marinate chicken well", "Slice thinly for better texture"],
  },
  {
    name: "pasta",
    des: "Juicy grilled kebab with aromatic spices and a creamy yogurt touch",
    price: 210,
    rating: 4.6,
    prepTime: 20,
    cookTime: 25,
    servings: 2,
    img: "imges/photo-1585032226651-759b368d7246.avif",
    ingredients: ["Beef", "Onion", "Bell pepper", "Spices", "Yogurt"],
    instructions: [
      "Marinate meat",
      "Skewer with vegetables",
      "Grill until cooked",
    ],
    nutrition: [
      "Calories: 390 kcal",
      "Protein: 28g",
      "Fat: 20g",
      "Healthy Fats: 10g",
      "Sodium: 650mg",
      "Fiber: 2g",
    ],
    chefTips: ["Soak skewers before grilling", "Serve with yogurt sauce"],
  },
  {
    name: "sushi",
    des: "Fresh sushi rolls with rice, seaweed, and premium fish filling",
    price: 260,
    rating: 4.8,
    prepTime: 25,
    cookTime: 30,
    servings: 2,
    img: "imges/photo-1601050690597-df0568f70950.avif",
    ingredients: ["Rice", "Seaweed", "Salmon", "Cucumber", "Avocado"],
    instructions: [
      "Cook rice",
      "Prepare fillings",
      "Roll tightly with seaweed",
    ],
    nutrition: [
      "Calories: 300 kcal",
      "Protein: 16g",
      "Carbs: 40g",
      "Healthy Fats: 6g",
      "Sodium: 540mg",
      "Omega-3: 1.2g",
    ],
    chefTips: ["Keep hands wet while shaping", "Use fresh fish"],
  },
  {
 
    name: "tacos",
    des: "Crunchy tacos filled with seasoned meat and fresh toppings",
    price: 170,
    rating: 4.5,
    prepTime: 10,
    cookTime: 14,
    servings: 2,
    img: "imges/photo-1603133872878-684f208fb84b.avif",
    ingredients: ["Tortillas", "Beef", "Lettuce", "Cheese", "Salsa"],
    instructions: ["Cook meat", "Warm tortillas", "Fill and serve"],
    nutrition: [
      "Calories: 260 kcal",
      "Protein: 18g",
      "Carbs: 24g",
      "Healthy Fats: 8g",
      "Sodium: 590mg",
      "Fiber: 2g",
    ],
    chefTips: [
      "Warm tortillas before filling",
      "Add salsa just before serving",
    ],
  },
  {
    name: "falafel",
    des: "Crispy falafel made with chickpeas and spices, served with tahini",
    price: 140,
    rating: 4.4,
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    img: "imges/photo-1612874742237-6526221588e3.avif",
    ingredients: ["Chickpeas", "Parsley", "Garlic", "Cumin", "Tahini"],
    instructions: ["Mash chickpeas", "Mix with spices", "Fry until golden"],
    nutrition: [
      "Calories: 230 kcal",
      "Protein: 10g",
      "Carbs: 28g",
      "Healthy Fats: 7g",
      "Sodium: 520mg",
      "Fiber: 6g",
    ],
    chefTips: ["Do not overmix the batter", "Serve with tahini sauce"],
  },
  {
    name: "shrimp",
    des: "Fresh shrimp cooked with herbs and spices",
    price: 130,
    rating: 4.3,
    prepTime: 20,
    cookTime: 40,
    servings: 1,
    img: "imges/photo-1633504581786-316c8002b1b9.avif",
    ingredients: ["Bread", "Turkey", "Cheese", "Lettuce", "Mustard"],
    instructions: ["Toast bread", "Layer ingredients", "Serve fresh"],
    nutrition: [
      "Calories: 240 kcal",
      "Protein: 16g",
      "Carbs: 22g",
      "Healthy Fats: 6g",
      "Sodium: 560mg",
      "Fiber: 3g",
    ],
    chefTips: ["Use fresh bread", "Add sauce for extra flavor"],
  },
];
 //thisfunction is to get a meals
function getProduct() {
  var randomIndex = Math.floor(Math.random() * meals.length);
  var selected = meals[randomIndex];

  img.src = selected.img;
  h1.innerHTML = selected.name;
  p.innerHTML = selected.des;
  prepTimeEl.innerHTML = selected.prepTime + " min";
  cookTimeEl.innerHTML = selected.cookTime + " min";
  servingsEl.innerHTML = selected.servings + " people";
  if (ratingEl) {
    ratingEl.innerHTML = selected.rating;
  }

  ingredientsList.innerHTML = selected.ingredients
    .map(function (item, index) {
      return (
        '<div class="ingredient-item mb-2"><span class="rounded-5">' +
        (index + 1) +
        "</span><p>" +
        item +
        "</p></div>"
      );
    })
    .join("");

  instructionsList.innerHTML = selected.instructions
    .map(function (step, index) {
      return (
        '<div class="instruction-item"><span>' +
        (index + 1) +
        "</span><p>" +
        step +
        "</p></div>"
      );
    })
    .join("");

  nutritionList.innerHTML = selected.nutrition
    .map(function (item) {
      var parts = item.split(":");
      var label = parts[0];
      var value;
if (parts[1]) {
    value = parts[1].trim();
} else {
    value = item;
}
      var icon = "";
      var iconColor = "";

      if (label.toLowerCase().includes("calorie")) {
        icon = '<i class="fa-solid fa-fire"></i>';
        iconColor = "#ff5b35";
      } else if (label.toLowerCase().includes("protein")) {
        icon = '<i class="fa-solid fa-drumstick-bite"></i>';
        iconColor = "#2f9e44";
      } else if (label.toLowerCase().includes("carb")) {
        icon = '<i class="fa-solid fa-bread-slice"></i>';
        iconColor = "#f08c00";
      } else if (
        label.toLowerCase().includes("fat") ||
        label.toLowerCase().includes("healthy")
      ) {
        icon = '<i class="fa-solid fa-oil-can"></i>';
        iconColor = "#e03131";
      } else if (label.toLowerCase().includes("sodium")) {
        icon = '<i class="fa-solid fa-saltshaker"></i>';
        iconColor = "#1971c2";
      } else if (label.toLowerCase().includes("fiber")) {
        icon = '<i class="fa-solid fa-seedling"></i>';
        iconColor = "#2b8a3e";
      } else if (label.toLowerCase().includes("omega")) {
        icon = '<i class="fa-solid fa-fish"></i>';
        iconColor = "#0b7285";
      } else {
        icon = '<i class="fa-solid fa-circle-info"></i>';
        iconColor = "#868e96";
      }

      return (
        '<div class="col-md-6"><div class="nutrition-card"><div class="d-flex align-items-center gap-2"><span class="nutrition-icon" style="color:' +
        iconColor +
        '">' +
        icon +
        "</span><span>" +
        label +
        "</span></div><h3>" +
        value +
        "</h3></div></div>"
      );
    })
    .join("");

  tipsList.innerHTML = selected.chefTips
    .map(function (tip) {
      return (
        '<div class="tip-item"><i class="fa-solid fa-circle-check"></i>' +
        tip +
        "</div>"
      );
    })
    .join("");




}
/// call the function to display 
getProduct();

// var listMeal=[
// {
//     title:"burger",
//     img:"imges/photo-1546069901-ba9599a7e63c.avif",
//     reting: 4.7,
//     prep:15,
//     cookTime:240,
//     serving:4,

//   ingredients:["bread", "meat","chesse","tomato"],
// instructions:["cook meat","add chesse","add tomato"],
//   nutrition:["calories: 620 kcal","protein:48g","Carbohydrates:52g","Fat:22g", "Fiber:3g","Sodium:1180mg"],
//   chefsTips:["Make sure the meat is fully cooked","Don't overcook the vegetables"],
// },
// {
//   title:"pizza",
//     img:"imges/photo-1546069901-ba9599a7e63c.avif",
//     reting: 4.9,
//     prep:90,
//     cookTime:12,
//     serving:2,

//   ingredients:["dough", "sauce", "cheese", "toppings"],
// instructions:["prepare dough","add sauce","add cheese","add toppings"],
//   nutrition:["calories: 580 kcal","protein:24g","Carbohydrates:68g","Fat:22g", "Fiber:4g","Sodium:920mg"],
//   chefsTips:["Make sure the dough is properly risen","Don't overcook the vegetables"]
// }

// ];

//   var x= Math.floor( listMeal.length);
//  var dmeal= listMeal[x];
//  console.log(dmeal);
