const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, '商品名称不能为空'],
    trim: true
  },
  description: {
    type: String,
    required: [true, '商品描述不能为空']
  },
  price: {
    type: Number,
    required: [true, '价格不能为空'],
    min: 0
  },
  category: {
    type: String,
    required: [true, '分类不能为空']
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/300'
  },
  images: [String],
  stock: {
    type: Number,
    required: [true, '库存不能为空'],
    min: 0
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviews: {
    type: Number,
    default: 0
  },
  seller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);
