```markdown
# Cart Kar — Watch Store Frontend

A lightweight, clean, and interactive frontend for **Cart Kar Watch Store**. This project uses modular vanilla JavaScript, Bootstrap, and LocalStorage to handle full e-commerce functionalities—including product routing, an interactive shopping cart, client-side search, and automated dual-email order confirmations via EmailJS—all without requiring a heavy backend framework.

---

## 🚀 Key Features

* **Global Cart Management:** Real-time synchronization of added products across pages using browser `localStorage`.
* **Persistent Navbar Badge:** Dynamic total quantity updates (`2 × Product A + 1 × Product B = 3 items`) across all directory routes.
* **Dynamic Product Routing:** A unified details template (`product.html?id=X`) that parses query strings and loads specific structural assets and custom spec arrays.
* **Local UI-Search Engine:** Instant cross-reference matching across title arrays and item descriptions with Bootstrap layout rendering.
* **Dual-Template EmailJS Checkout:** Fully verified client checkout form triggering multi-threaded notifications (one to the vendor desk, one confirmation receipt to the buyer).

---

## 📁 JavaScript Architecture & File Directory

The logic layer is split clean across three major components depending on page contexts:

### 1. `app.js` (The Engine)
The root script executing universally across the application lifecycle. It orchestrates storage tracking and search bindings.
* **Product Data Engine:** Houses the static inventory data dictionary (`allWatches`).
* **`updateCartBadge()`:** Runs globally on boot to calculate compound cart quantities and hook onto `#cart-count`.
* **`addToCart(...)`:** Handles conditional logic—injecting new model records or incrementing individual counts sequentially—before piping to `cart.html`.
* **Search Engine (`doSearch` / `setupSearch`):** Parses lowercase queries against key dictionaries on `search.html`, dynamically dropping structural Bootstrap grids on output nodes.
* **Cart Mutators (`loadCart`, `increaseQty`, `decreaseQty`, `removeItem`):** Reads serialized string entries, tracking subtotal mutations directly to active DOM tables.

### 2. `product.js` (Product Details Router)
Executes exclusively on `product.html` to generate individualized watch landing states.
* Uses `URLSearchParams` to extract context-specific query strings (`?id=X`).
* Matches item flags against a secondary deep feature specification array.
* Appends layout state triggers (such as `.loaded` transitions) to kick off smooth CSS fade-in actions.

### 3. `checkout.js` (EmailJS Billing Processing)
Executes exclusively on `checkout.html` to manage data entry rules and gateway actions.
* **`loadOrderSummary()`:** Compiles current local structures into a right-hand breakdown column before locking input fields.
* **`buildOrderText()`:** Deserializes product JSON rows into plain-text invoice layouts (`Name xQty = Price`) for email payloads.
* **`placeOrder()`:** Locks form elements to prevent double-submissions, running validation checks before chaining consecutive EmailJS client calls (`template_w9hfc8e` and `template_4egpf4c`).

---

## 🛠️ Data Scheme Blueprint

Cart records are stored inside local browser memory via the key `cartKarCart`. Objects maintain the following structural architecture:

```json
[
  {
    "id": 1,
    "name": "Chrono Stealth",
    "price": 3500,
    "img": "images/card1.jpg",
    "qty": 2
  }
]

```

---

## ⚙️ Configuration & Setup

### Prerequisites

To make the checkout system fully operational, you need a free account at [EmailJS](https://www.emailjs.com/).

### Deployment Steps

1. Clone this repository onto your local file system:
```bash
git clone [https://github.com/yourusername/cart-kar-watch-store.git](https://github.com/yourusername/cart-kar-watch-store.git)

```


2. Open `checkout.js` and locate **STEP 4 (`placeOrder`)**.
3. Replace the placeholder IDs with your active production variables:
* **Service ID:** `service_cz233dc`
* **Admin Template ID:** `template_w9hfc8e`
* **Customer Template ID:** `template_4egpf4c`


4. Launch `index.html` via a local server system (e.g., VS Code Live Server) to browse the catalog.

---

## 📝 Dependencies

* [Bootstrap 5](https://getbootstrap.com/) — Responsive grid rendering and layout mechanics.
* [Bootstrap Icons](https://icons.getbootstrap.com/) — User Interface UI graphic glyphs.
* [EmailJS SDK](https://www.emailjs.com/) — Clean API dispatch wrapper handling form email transmissions directly from client runtimes.

```

```
