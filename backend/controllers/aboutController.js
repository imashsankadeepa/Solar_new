const asyncHandler = require('express-async-handler');
const About = require('../models/aboutModel');

// @desc    Get about content
// @route   GET /api/about
// @access  Public
const getAboutContent = asyncHandler(async (req, res) => {
  let about = await About.findOne();
  // If no about content exists yet, create default content
  if (!about) {
    about = await About.create({
      title: 'About Vista Solar',
      mission: 'Our mission is to accelerate the world\'s transition to sustainable energy through affordable solar power systems.',
      vision: 'We envision a world where renewable energy is the primary source of power, creating a cleaner and more sustainable future for all.',
      history: 'Founded in 2010, Vista Solar began with a small team of renewable energy enthusiasts. Over the years, we\'ve grown to become a leading provider of solar solutions in the region, having completed over 500 installations for both residential and commercial clients.',
      team: [{
        name: 'Jane Smith',
        position: 'CEO & Founder',
        bio: 'With over 20 years of experience in renewable energy, Jane has led Vista Solar from a startup to an industry leader.'
      }, {
        name: 'John Davis',
        position: 'Technical Director',
        bio: 'John oversees all technical aspects of our installations, ensuring the highest quality and efficiency for every project.'
      }, {
        name: 'Sarah Johnson',
        position: 'Customer Relations Manager',
        bio: 'Sarah ensures that every client receives personalized service and support throughout their solar journey.'
      }]
    });
  }
  res.json(about);
});

// @desc    Update about content
// @route   PUT /api/about
// @access  Private
const updateAboutContent = asyncHandler(async (req, res) => {
  const { title, mission, vision, history, team } = req.body;
  let about = await About.findOne();
  if (about) {
    about.title = title || about.title;
    about.mission = mission || about.mission;
    about.vision = vision || about.vision;
    about.history = history || about.history;
    about.team = team || about.team;
    const updatedAbout = await about.save();
    res.json(updatedAbout);
  } else {
    // Create if not exists
    about = await About.create({ title, mission, vision, history, team });
    res.status(201).json(about);
  }
});

module.exports = {
  getAboutContent,
  updateAboutContent
};