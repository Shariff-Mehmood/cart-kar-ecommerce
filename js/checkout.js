// checkout.js — Cart Kar
// Runs ONLY on checkout.html
// Shows order summary and sends order email via EmailJS

// STEP 1: SHOW THE ORDER SUMMARY ON THE RIGHT SIDE
// Reads the cart from localStorage and lists the items

function loadOrderSummary() {
  // Read the cart from browser storage
  var savedCart = localStorage.getItem("cartKarCart");
  var cart = [];

  if (savedCart !== null) {
    cart = JSON.parse(savedCart);
  }

  // If cart is empty, send user back to cart page
  if (cart.length === 0) {
    window.location.href = "cart.html";
    return;
  }

  // Get the container where items will be listed
  var itemsContainer = document.getElementById("checkout-items");
  itemsContainer.innerHTML = "";

  // Calculate total and build the items list
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var itemTotal = item.price * item.qty;
    total = total + itemTotal;

    // Build one row for each cart item
    var rowHTML =
      '<div class="d-flex justify-content-between align-items-center mb-3">' +
      "<div>" +
      '<p class="mb-0 fw-semibold">' +
      item.name +
      "</p>" +
      '<small class="text-muted">Qty: ' +
      item.qty +
      " &times; Rs " +
      item.price.toLocaleString() +
      "</small>" +
      "</div>" +
      '<span class="fw-bold">Rs ' +
      itemTotal.toLocaleString() +
      "</span>" +
      "</div>";

    itemsContainer.innerHTML = itemsContainer.innerHTML + rowHTML;
  }

  // Show the totals
  document.getElementById("checkout-subtotal").textContent =
    "Rs " + total.toLocaleString();
  document.getElementById("checkout-total").textContent =
    "Rs " + total.toLocaleString();
}

// STEP 2: BUILD THE ORDER TEXT
// Converts the cart into a readable text block for the email
// e.g. "Chrono Stealth x2 = Rs 7,000"

function buildOrderText() {
  var savedCart = localStorage.getItem("cartKarCart");
  var cart = JSON.parse(savedCart);

  var orderText = "";
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var itemTotal = item.price * item.qty;
    total = total + itemTotal;

    // Add one line per item
    orderText =
      orderText +
      item.name +
      " x" +
      item.qty +
      " = Rs " +
      itemTotal.toLocaleString() +
      "\n"; // new line after each item
  }

  // Add the total at the bottom
  orderText = orderText + "\nTotal: Rs " + total.toLocaleString();

  return orderText;
}

// STEP 3: VALIDATE THE FORM
// Makes sure none of the fields are left empty
// Returns true if all fields are filled, false if any are empty

function validateForm() {
  var name = document.getElementById("full-name").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var address = document.getElementById("address").value.trim();
  var city = document.getElementById("city").value.trim();

  // If ANY field is empty, return false (form is not valid)
  if (
    name === "" ||
    email === "" ||
    phone === "" ||
    address === "" ||
    city === ""
  ) {
    return false;
  }

  return true; // all fields are filled
}

// STEP 4: PLACE THE ORDER
// Called when the user clicks "Place Order"
// Validates -> sends TWO emails (one to you, one to customer) -> clears cart -> shows success

function placeOrder() {
  // Hide previous messages
  document.getElementById("form-error").style.display = "none";
  document.getElementById("form-success").style.display = "none";

  // Check if form is filled
  if (validateForm() === false) {
    // Show the error message and stop
    document.getElementById("form-error").style.display = "block";
    return;
  }

  // Read all the form values
  var customerName = document.getElementById("full-name").value.trim();
  var customerEmail = document.getElementById("email").value.trim();
  var customerPhone = document.getElementById("phone").value.trim();
  var customerAddress = document.getElementById("address").value.trim();
  var customerCity = document.getElementById("city").value.trim();
  var paymentMethod = document.getElementById("cash-on-delivery").value;

  // Build the order summary text for the email
  var orderSummary = buildOrderText();

  // Disable the button so user cannot click twice
  var btn = document.getElementById("place-order-btn");
  btn.disabled = true;
  btn.textContent = "Sending...";

  // EMAILJS — sends the email
  // This object holds all the values that get inserted into your email templates
  var emailData = {
    customer_name: customerName,
    customer_email: customerEmail,
    customer_phone: customerPhone,
    customer_address: customerAddress,
    customer_city: customerCity,
    payment_method: paymentMethod,
    order_summary: orderSummary,
  };

  // CHANGE STARTS HERE
  // We now send TWO emails instead of one:
  //   1) Owner email   -> goes to YOUR inbox (order notification)
  //   2) Customer email -> goes to the customer's inbox (confirmation)

  // First email — sends the order notification to YOU
  emailjs
    .send("service_cz233dc", "template_w9hfc8e", emailData)

    .then(function () {
      // Your email sent successfully — now send the second email to the customer
      // "return" here keeps the two emails chained one after another
      return emailjs.send(
        "service_cz233dc",
        "template_4egpf4c",
        emailData,
      );
    })

    .then(function () {
      // Both emails sent successfully!

      // Show the success message
      document.getElementById("form-success").style.display = "block";

      // Clear the cart from storage
      localStorage.removeItem("cartKarCart");

      // Update the cart badge to 0
      updateCartBadge();

      // Change button text
      btn.textContent = "Order Placed!";
    })

    .catch(function (error) {
      // Something went wrong with EITHER email

      // Re-enable the button so user can try again
      btn.disabled = false;
      btn.textContent = "Place Order";

      // Show a specific error message
      var errorBox = document.getElementById("form-error");
      errorBox.textContent =
        "Failed to send order. Please try again or contact us directly.";
      errorBox.style.display = "block";

      // Log the error to the console for debugging
      console.log("EmailJS error:", error);
    });

  // CHANGE ENDS HERE
}

// STEP 5: RUN ON PAGE LOAD
// When checkout.html opens, immediately show the order summary

loadOrderSummary();
