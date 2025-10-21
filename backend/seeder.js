const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/userModel');
const Service = require('./models/serviceModel');
const Project = require('./models/projectModel');
const About = require('./models/aboutModel');
const connectDB = require('./config/db');
dotenv.config();
connectDB();
const services = [{
  title: 'Residential Solar Installation',
  description: 'Complete solar panel installation for homes of all sizes. Our expert team handles everything from initial assessment to final installation.',
  image: "/Screenshot_2025-09-23_125944.png"
}, {
  title: 'Commercial Solar Solutions',
  description: 'Comprehensive solar energy solutions for businesses, reducing operational costs and carbon footprint while providing energy independence.',
  image: "/Screenshot_2025-09-23_130004.png"
}, {
  title: 'Solar System Maintenance',
  description: 'Regular maintenance and repair services to ensure your solar system operates at peak efficiency for years to come.',
  image: "/Screenshot_2025-09-23_125929.png"
}, {
  title: 'Energy Consultation',
  description: 'Expert advice on energy consumption patterns and recommendations for optimizing your solar energy system.',
  image: "/Screenshot_2025-09-23_130012.png"
}, {
  title: 'Battery Storage Solutions',
  description: 'State-of-the-art battery storage systems to store excess energy produced by your solar panels for use during non-sunny periods.',
  image: "/Screenshot_2025-09-23_130026.png"
}];
const projects = [{
  title: 'Green Valley Community Solar Farm',
  description: 'A 5MW solar farm providing clean energy to over 1,000 homes in the Green Valley community. Completed in 2022.',
  image: "/Screenshot_2025-09-23_125944.png"
}, {
  title: 'Sunset Hills Residential Project',
  description: 'Installation of solar panels on 50 residential properties in the Sunset Hills neighborhood, reducing carbon emissions by an estimated 200 tons annually.',
  image: "/Screenshot_2025-09-23_130004.png"
}, {
  title: 'Oakridge Business Park',
  description: 'Comprehensive solar solution for a business park housing 15 companies, providing 40% of their total energy needs through renewable sources.',
  image: "/Screenshot_2025-09-23_125929.png"
}, {
  title: 'Riverside Hospital Solar Integration',
  description: 'Installation of a hybrid solar system at Riverside Hospital, reducing energy costs by 30% and ensuring critical systems have backup power.',
  image: "/Screenshot_2025-09-23_130012.png"
}, {
  title: 'Clearwater School District',
  description: 'Solar panel installation across 5 schools in the Clearwater district, combined with educational programs about renewable energy for students.',
  image: "/Screenshot_2025-09-23_130026.png"
}];
const aboutContent = {
  title: 'About Vista Solar',
  mission: "Our mission is to accelerate the world's transition to sustainable energy through affordable solar power systems.",
  vision: 'We envision a world where renewable energy is the primary source of power, creating a cleaner and more sustainable future for all.',
  history: "Founded in 2010, Vista Solar began with a small team of renewable energy enthusiasts. Over the years, we've grown to become a leading provider of solar solutions in the region, having completed over 500 installations for both residential and commercial clients.",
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
};
const importData = async () => {
  try {
    // Clear existing data
    await Service.deleteMany();
    await Project.deleteMany();
    await About.deleteMany();
    await User.deleteMany();
    // Insert new data
    await Service.insertMany(services);
    await Project.insertMany(projects);
    await About.create(aboutContent);
    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Admin User',
      email: 'admin@vistasolar.com',
      password: adminPassword,
      isAdmin: true
    });
    console.log('Data imported successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
const destroyData = async () => {
  try {
    // Clear existing data
    await Service.deleteMany();
    await Project.deleteMany();
    await About.deleteMany();
    await User.deleteMany();
    console.log('Data destroyed successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}