const mongoose = require('mongoose');

const teamMemberSchema = mongoose.Schema({
  name: { type: String, required: true },
  position: { type: String, required: true },
  bio: { type: String, required: true },
  image: { type: String, default: '' }
});

const aboutSchema = mongoose.Schema({
  title: { type: String, required: true },
  mission: { type: String, required: true },
  vision: { type: String, required: true },
  history: { type: String, required: true },
  team: [teamMemberSchema]
}, {
  timestamps: true
});

module.exports = mongoose.model('About', aboutSchema);