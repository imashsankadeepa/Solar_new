



const mongoose = require('mongoose');
const projectSchema = mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  location: {
    type: String,
    default: ''
  },
  daily_avg: {
    type: String,
    default: ''
  },
    capacity: {
    type: String,
    default: ''
  },
  pannels: {
    type: String,
    default: ''
  },
  features: {
    type: String,
    default: ''
  },
 
}, {
  timestamps: true
});
module.exports = mongoose.model('Project', projectSchema);