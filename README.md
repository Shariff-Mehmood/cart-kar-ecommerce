# Cart Kar — Premium Watch E-Commerce Website

A full-stack watch e-commerce website built with HTML, CSS, Bootstrap, JavaScript, Node.js, Express, and MongoDB Atlas.

## Features

- Browse premium watches
- Search watches by name
- Add to cart and manage quantity
- Contact form with MongoDB storage
- Responsive design for mobile and desktop
- Backend API with Node.js and Express
- Cloud database with MongoDB Atlas

## Tech Stack

- **Frontend:** HTML, CSS, Bootstrap 5, Vanilla JavaScript
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas
- **Tools:** Nodemon, Mongoose, Dotenv

## Project Structure
Ecommerce/
├── models/
│   ├── Contact.js
│   └── Product.js
├── routes/
│   ├── contact.js
│   └── products.js
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── images/
├── index.html
├── product.html
├── cart.html
├── search.html
├── about.html
├── contact.html
└── server.js

## Pages

- **Home** — Carousel hero, watch listings, Watch & Shop section
- **Product** — Individual watch detail page
- **Cart** — Add, remove, update quantities
- **Search** — Search watches by name or description
- **About** — Brand story
- **Contact** — Contact form saved to MongoDB

## Setup Instructions

1. Clone the repo
2. Run `npm install`
3. Create `.env` file with your MongoDB Atlas connection string
4. Run `nodemon server.js`
5. Open `http://localhost:3000`

## Environment Variables

Create a `.env` file with:
MONGO_URI=your_mongodb_atlas_connection_string
PORT=3000

## Admin

View all contact messages at:
http://localhost:3000/admin/messages

## Developer

Built by Shariff
