const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.static('.'));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ Error:', err));

const contactRoute = require('./routes/contact');
const productRoute = require('./routes/products');

app.use('/api/contact',  contactRoute);
app.use('/api/products', productRoute);

app.get('/admin/messages', async (req, res) => {
  const Contact = require('./models/Contact');
  const messages = await Contact.find().sort({ date: -1 });

  let html = `
    <html>
    <head>
      <title>Admin Messages</title>
      <style>
        body { font-family: Arial; padding: 30px; background: #f5f5f5; }
        h2   { margin-bottom: 20px; }
        .card {
          background: #fff;
          border-radius: 10px;
          padding: 20px;
          margin-bottom: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        .card p { margin: 6px 0; font-size: 15px; }
        .card span { font-weight: bold; }
        .date { color: #999; font-size: 13px; margin-top: 10px; }
      </style>
    </head>
    <body>
      <h2>Customer Messages (${messages.length})</h2>
  `;

  messages.forEach(msg => {
    html += `
      <div class="card">
        <p><span>Name:</span> ${msg.name}</p>
        <p><span>Email:</span> ${msg.email}</p>
        <p><span>Phone:</span> ${msg.phone}</p>
        <p><span>Message:</span> ${msg.message}</p>
        <p class="date">${new Date(msg.date).toLocaleString()}</p>
      </div>
    `;
  });

  html += `</body></html>`;
  res.send(html);
});

app.listen(process.env.PORT, () => {
  console.log(`✅ Cart Kar running at http://localhost:${process.env.PORT}`);
});
