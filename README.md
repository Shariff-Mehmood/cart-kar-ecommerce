# Cart Kar ⌚

Cart Kar is a sleek, responsive e-commerce web application designed for showcasing and browsing premium-grade watches. Built with a clean, modern user interface utilizing Bootstrap 5 and custom CSS.

## ✨ Features

- **Responsive Grid Layout:** A clean 6-watch product showcase that adjusts beautifully from mobile viewports to large desktop monitors.
- **Dynamic Card Formatting:** Perfectly balanced pricing rows with "Buy Now" buttons utilizing Bootstrap flexbox constraints.
- **Interactive Card Zoom:** Custom CSS transition properties that create a smooth, premium zoom effect on the watch images upon hover.
- **Multi-page Architecture:** Includes a seamlessly integrated independent `about.html` section featuring a side-by-side split layout grid.
- **One-Page Navigation Jumps:** Clean scroll jumps targeting dedicated sections like `#watches` and `#contact`.

## 🛠️ Built With

- **HTML5:** Core markup structure.
- **CSS3:** Custom styles, spacing corrections, and interactive transitions.
- **Bootstrap v5.3:** Responsive layout systems, utility classes, navigation engine, and structural components.

## 📂 Project Structure

```text
cart-kar/
│
├── index.html          # Main homepage (Hero, Watch Grid, Contact Form)
├── about.html          # About Us story page
├── LICENSE             # MIT License file
├── README.md           # Project documentation
│
├── css/
│   └── styles.css      # Custom design rules and card hover animations
│
└── images/
    ├── navbar.svg      # Vector website logo
    ├── watch.jpg       # Carousel/Hero graphic assets
    └── card1.jpg - card6.jpg # Watch display product pictures
```

## 🚀 Custom Hover Zoom Implementation

To achieve the premium interactive scaling look on our watch cards without breaking the layout containers, the following custom design parameters were introduced into `css/styles.css`:

```css
/* Smoothly transitions the scaling over 0.4 seconds */
.card .card-img {
  transition: transform 0.4s ease-in-out;
}

/* Zooms the watch image by 5% when the user hovers over the card */
.card:hover .card-img {
  transform: scale(1.05);
}

/* Keeps the expanding image perfectly contained within the card borders */
.card {
  overflow: hidden;
}
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
