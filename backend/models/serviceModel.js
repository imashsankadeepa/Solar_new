const mongoose = require('mongoose');

const serviceSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  features: { type: [String], default: [] }
}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);