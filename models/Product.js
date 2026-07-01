const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:        { type: String },
  price:       { type: Number },
  category:    { type: String },
  image:       { type: String },
  description: { type: String },
  stock:       { type: Number, default: 10 }
});

module.exports = mongoose.model('Product', productSchema);
