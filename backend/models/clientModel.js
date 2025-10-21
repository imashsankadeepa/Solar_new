const mongoose = require('mongoose');

const clientSchema = mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, default: '' },
  image: { type: String, default: '' },
  quote: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Client', clientSchema);

