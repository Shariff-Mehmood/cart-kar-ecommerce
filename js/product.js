// product.js — Cart Kar
// This file runs ONLY on product.html
// It reads the watch ID from the URL and fills in the page

// STEP 1: READ THE WATCH ID FROM THE URL
// When a card is clicked, the URL looks like: product.html?id=3
// We grab that number so we know which watch to show

var params = new URLSearchParams(window.location.search);

// Get the "id" from the URL and convert it from text to a number
var watchId = Number(params.get("id"));

// STEP 2: WATCH DATA LIST
// All 6 watches with their features for the detail page

var products = [
  {
    id: 1,
    name: "Chrono Stealth",
    desc: "Premium Grade Titanium Case",
    price: 3500,
    img: "images/card1.jpg",
    features: ["Titanium Case", "Premium Movement", "Scratch Resistant Glass"],
  },
  {
    id: 2,
    name: "Ocean Mariner",
    desc: "Waterproof Stainless Steel Body",
    price: 3200,
    img: "images/card2.jpg",
    features: ["Waterproof Design", "Stainless Steel Body", "Durable Strap"],
  },
  {
    id: 3,
    name: "Aura Minimalist",
    desc: "Genuine Italian Leather Strap",
    price: 4999,
    img: "images/card3.jpg",
    features: ["Leather Strap", "Elegant Dial", "Luxury Finish"],
  },
  {
    id: 4,
    name: "Apex Sport",
    desc: "Shock-Resistant Carbon Fiber Frame",
    price: 4500,
    img: "images/card4.jpg",
    features: ["Carbon Fiber Body", "Sport Design", "Shock Resistant"],
  },
  {
    id: 5,
    name: "Heritage Classic",
    desc: "Handcrafted Dial with leather strap",
    price: 2999,
    img: "images/card5.jpg",
    features: ["Classic Dial", "Leather Strap", "Handcrafted"],
  },
  {
    id: 6,
    name: "Neo Smart",
    desc: "Aerospace-Grade Aluminum Shell",
    price: 3999,
    img: "images/card6.jpg",
    features: ["Aluminum Shell", "Smart Technology", "Lightweight"],
  },
];

// STEP 3: FIND THE WATCH THAT MATCHES THE URL ID
// Loop through the list and find the one with the same id

// Declare as a global variable so the Add to Cart button
// in product.html can access product.id, product.name etc.
var product = null;

for (var i = 0; i < products.length; i++) {
  if (products[i].id === watchId) {
    product = products[i]; // Found the matching watch — save it
    break; // Stop looping, no need to continue
  }
}

// STEP 4: FILL IN THE PAGE OR SHOW "NOT FOUND"

if (product !== null) {
  // Add the "loaded" class so the CSS fade-in works
  // Without this, #product-content stays invisible (opacity: 0)
  document.getElementById("product-content").classList.add("loaded");

  // Fill in the watch image
  document.getElementById("prod-img").src = product.img;
  document.getElementById("prod-img").alt = product.name;

  // Fill in the watch name
  document.getElementById("prod-name").textContent = product.name;

  // Fill in the short description under the name
  document.getElementById("prod-tagline").textContent = product.desc;

  // Fill in the price (toLocaleString adds commas like 3,500)
  document.getElementById("prod-price").textContent =
    "Rs " + product.price.toLocaleString();

  // Fill in the breadcrumb trail at the top (Home > Watches > Watch Name)
  document.getElementById("prod-breadcrumb").textContent = product.name;

  // Fill in the features list — add one bullet per feature
  var featureBox = document.getElementById("prod-features");

  for (var j = 0; j < product.features.length; j++) {
    var li = document.createElement("li"); // Create a <li> element
    li.innerHTML = "✓ " + product.features[j]; // Add the checkmark + text
    featureBox.appendChild(li); // Add it to the list on the page
  }
} else {
  // No watch found for this ID — hide the product section and show error
  document.getElementById("product-content").style.display = "none";
  document.getElementById("not-found").style.display = "block";
}
