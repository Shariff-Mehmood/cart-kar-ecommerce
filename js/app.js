// app.js — Cart Kar Watch Store
// ONE file for ALL JavaScript on the website
// Handles: cart badge, search, cart page, add to cart

// SECTION 1: PRODUCT DATA
// This is the list of all watches in the store.
// If you add a new watch, add a new object here too.

var allWatches = [
  {
    id: 1,
    name: "Chrono Stealth",
    desc: "Premium Grade Titanium Case",
    price: 3500,
    img: "images/card1.jpg",
  },
  {
    id: 2,
    name: "Ocean Mariner",
    desc: "Waterproof Stainless Steel Body",
    price: 3200,
    img: "images/card2.jpg",
  },
  {
    id: 3,
    name: "Aura Minimalist",
    desc: "Genuine Italian Leather Strap",
    price: 4999,
    img: "images/card3.jpg",
  },
  {
    id: 4,
    name: "Apex Sport",
    desc: "Shock-Resistant Carbon Fiber Frame",
    price: 4500,
    img: "images/card4.jpg",
  },
  {
    id: 5,
    name: "Heritage Classic",
    desc: "Handcrafted Dial with leather strap",
    price: 2999,
    img: "images/card5.jpg",
  },
  {
    id: 6,
    name: "Neo Smart",
    desc: "Aerospace-Grade Aluminum Shell",
    price: 3999,
    img: "images/card6.jpg",
  },
];

// SECTION 2: CART BADGE
// Shows the number of items on the cart icon in the navbar.
// This runs on every page automatically.

function updateCartBadge() {
  // Read the saved cart from browser storage
  var savedCart = localStorage.getItem("cartKarCart");

  // Declare cart before if/else
  var cart = [];

  if (savedCart !== null) {
    cart = JSON.parse(savedCart);
  }

  // Count total items (e.g. 2 x Watch A + 1 x Watch B = 3 total)
  var totalItems = 0;

  for (var i = 0; i < cart.length; i++) {
    totalItems = totalItems + cart[i].qty;
  }

  // Find the badge on the page and update its number
  var badge = document.getElementById("cart-count");

  if (badge !== null) {
    badge.textContent = totalItems;
  }
}

// SECTION 3: ADD TO CART
// Called when the user clicks "Add to Cart" on product.html.
// Also saves the product image so it can be shown in cart.

function addToCart(productId, productName, price, img) {
  // Read the current cart (use empty array if nothing saved yet)
  var savedCart = localStorage.getItem("cartKarCart");

  // Declare cart before if/else
  var cart = [];

  if (savedCart !== null) {
    cart = JSON.parse(savedCart);
  }

  // Check if this product is already in the cart
  var alreadyInCart = false;

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      // Product found — just increase its quantity by 1
      cart[i].qty = cart[i].qty + 1;
      alreadyInCart = true;
      break;
    }
  }

  // If product was NOT already in the cart, add it as a new item
  if (alreadyInCart === false) {
    var newItem = {
      id: productId,
      name: productName,
      price: price,
      img: img, // Save the image path so cart page can show it
      qty: 1,
    };
    cart.push(newItem);
  }

  // Save the updated cart back to browser storage
  localStorage.setItem("cartKarCart", JSON.stringify(cart));

  // Update the badge number in the navbar
  updateCartBadge();

  // Send the user straight to the cart page so they can see what they added
  window.location.href = "cart.html";
}

// SECTION 4: SEARCH PAGE
// Only runs on search.html.
// Searches watches by name or description.

function doSearch() {
  // Get the search input box
  var searchBox = document.getElementById("search-input");

  // If the search box does not exist, we are not on search.html — stop here
  if (searchBox === null) {
    return;
  }

  // Get what the user typed, make it lowercase for easy comparison
  var userInput = searchBox.value.toLowerCase().trim();

  // Get the results area and the "no results" message element
  var resultsContainer = document.getElementById("search-results");
  var noResultsMessage = document.getElementById("no-results");

  // Clear any old results from a previous search
  resultsContainer.innerHTML = "";
  noResultsMessage.style.display = "none";

  // If user typed nothing, stop here — don't search for blank
  if (userInput === "") {
    return;
  }

  // Go through every watch and collect the ones that match
  var matchingWatches = [];

  for (var i = 0; i < allWatches.length; i++) {
    var watch = allWatches[i];

    var nameMatches = watch.name.toLowerCase().includes(userInput);
    var descMatches = watch.desc.toLowerCase().includes(userInput);

    if (nameMatches || descMatches) {
      matchingWatches.push(watch);
    }
  }

  // If no watches matched, show the "no results" message
  if (matchingWatches.length === 0) {
    noResultsMessage.style.display = "block";
    return;
  }

  // Build a Bootstrap card for each matching watch
  for (var j = 0; j < matchingWatches.length; j++) {
    var w = matchingWatches[j];

    var cardHTML =
      '<div class="col">' +
      '<div class="card h-100">' +
      '<a href="product.html?id=' +
      w.id +
      '">' +
      '<img src="' +
      w.img +
      '" class="card-img-top" alt="' +
      w.name +
      '" style="height: 180px; object-fit: cover;">' +
      "</a>" +
      '<div class="card-body text-center">' +
      '<h5 class="card-title">' +
      w.name +
      "</h5>" +
      '<p class="card-text text-muted small">' +
      w.desc +
      "</p>" +
      '<div class="d-flex justify-content-between align-items-center mt-2 px-2">' +
      '<span class="fw-bold">Rs ' +
      w.price.toLocaleString() +
      "</span>" +
      '<a href="product.html?id=' +
      w.id +
      '" class="btn btn-dark btn-sm">View</a>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>";

    resultsContainer.innerHTML = resultsContainer.innerHTML + cardHTML;
  }
}

// Set up the search button and Enter key — only runs on search.html
function setupSearch() {
  var searchButton = document.getElementById("search-btn");
  var searchInput = document.getElementById("search-input");

  // If these elements don't exist, we are not on search.html — stop
  if (searchButton === null || searchInput === null) {
    return;
  }

  // Search when the button is clicked
  searchButton.addEventListener("click", function () {
    doSearch();
  });

  // Also search when user presses Enter key
  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      doSearch();
    }
  });
}

// SECTION 5: CART PAGE
// Only runs on cart.html.
// Shows all cart items, handles +/- quantity, remove, checkout.

function loadCart() {
  // If the cart container doesn't exist, we are not on cart.html — stop
  var cartItemsContainer = document.getElementById("cart-items");

  if (cartItemsContainer === null) {
    return;
  }

  // Read the cart from storage
  var savedCart = localStorage.getItem("cartKarCart");

  // Declare cart before if/else
  var cart = [];

  if (savedCart !== null) {
    cart = JSON.parse(savedCart);
  }

  var emptyCartMessage = document.getElementById("empty-cart");
  var cartContent = document.getElementById("cart-content");

  // If cart is empty, show the empty message and hide the table
  if (cart.length === 0) {
    emptyCartMessage.style.display = "block";
    cartContent.style.display = "none";
    return;
  }

  // Cart has items — show the cart content and hide the empty message
  emptyCartMessage.style.display = "none";
  cartContent.style.display = "block";

  // Clear any old items already shown on the page
  cartItemsContainer.innerHTML = "";

  // Build a row card for each item in the cart
  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var itemTotal = item.price * item.qty;

    var rowHTML =
      '<div class="card mb-3 p-3">' +
      '<div class="row align-items-center">' +
      // Product name and price per item
      '<div class="col-md-5">' +
      '<h5 class="mb-1">' +
      item.name +
      "</h5>" +
      '<p class="text-muted small mb-0">Rs ' +
      item.price.toLocaleString() +
      " each</p>" +
      "</div>" +
      // Quantity: minus button, number, plus button
      '<div class="col-md-4 d-flex align-items-center gap-2 mt-2 mt-md-0">' +
      '<button class="btn btn-outline-dark btn-sm" onclick="decreaseQty(' +
      item.id +
      ')">-</button>' +
      '<span class="fw-bold px-2">' +
      item.qty +
      "</span>" +
      '<button class="btn btn-outline-dark btn-sm" onclick="increaseQty(' +
      item.id +
      ')">+</button>' +
      "</div>" +
      // Total price for this item and remove button
      '<div class="col-md-3 text-md-end mt-2 mt-md-0">' +
      '<span class="fw-bold">Rs ' +
      itemTotal.toLocaleString() +
      "</span><br>" +
      '<button class="btn btn-sm btn-outline-danger mt-1" onclick="removeItem(' +
      item.id +
      ')">' +
      '<i class="bi bi-trash"></i> Remove' +
      "</button>" +
      "</div>" +
      "</div>" +
      "</div>";

    cartItemsContainer.innerHTML = cartItemsContainer.innerHTML + rowHTML;
  }

  // Calculate the total price of everything in the cart
  var total = 0;

  for (var j = 0; j < cart.length; j++) {
    total = total + cart[j].price * cart[j].qty;
  }

  // Show the total in the summary section
  document.getElementById("subtotal").textContent =
    "Rs " + total.toLocaleString();
  document.getElementById("total-price").textContent =
    "Rs " + total.toLocaleString();
}

function increaseQty(productId) {
  // Read cart, increase qty by 1, save, then refresh the page display
  var cart = JSON.parse(localStorage.getItem("cartKarCart") || "[]");

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      cart[i].qty = cart[i].qty + 1;
      break;
    }
  }

  localStorage.setItem("cartKarCart", JSON.stringify(cart));
  loadCart();
  updateCartBadge();
}

function decreaseQty(productId) {
  // Read cart, decrease qty by 1, remove item if qty hits 0
  var cart = JSON.parse(localStorage.getItem("cartKarCart") || "[]");

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === productId) {
      cart[i].qty = cart[i].qty - 1;

      // If quantity hits 0, remove the item from the cart completely
      if (cart[i].qty === 0) {
        cart.splice(i, 1);
      }

      break;
    }
  }

  localStorage.setItem("cartKarCart", JSON.stringify(cart));
  loadCart();
  updateCartBadge();
}

function removeItem(productId) {
  // Build a new cart that skips the item we want to remove
  var cart = JSON.parse(localStorage.getItem("cartKarCart") || "[]");
  var newCart = [];

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== productId) {
      newCart.push(cart[i]);
    }
  }

  localStorage.setItem("cartKarCart", JSON.stringify(newCart));
  loadCart();
  updateCartBadge();
}

// SECTION 6: STARTUP
// This runs automatically when any page loads.
// Each function checks if it is on the right page before doing anything.

updateCartBadge(); // Always update the cart badge on every page
setupSearch(); // Only does something on search.html
loadCart(); // Only does something on cart.html