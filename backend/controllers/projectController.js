const asyncHandler = require('express-async-handler');
const Project = require('../models/projectModel');
// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({});
  res.json(projects);
});
// @desc    Get project by ID
// @route   GET /api/projects/:id
// @access  Public
const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (project) {
    res.json(project);
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});
// @desc    Create a project
// @route   POST /api/projects
// @access  Private
const createProject = asyncHandler(async (req, res) => {
  const { title, description, image, location, daily_avg,capacity,pannels,features} = req.body;
  if (!title || !description || !image) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }
  const project = await Project.create({ title, description,capacity,pannels, image, location,daily_avg,features});
  res.status(201).json(project);
});
// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Private
const updateProject = asyncHandler(async (req, res) => {
  const { title, description, image, location,daily_avg, features ,capacity,pannels} = req.body;
  const project = await Project.findById(req.params.id);
  if (project) {
    project.title = title || project.title;
    project.description = description || project.description;
    project.image = image || project.image;
    project.location = location ?? project.location;
    project.daily_avg = daily_avg ?? project.daily_avg;
    project.capacity = capacity ?? project.capacity;
    project.pannels = pannels ?? project.pannels;
     project.features = features ?? project.features;
    const updatedProject = await project.save();
    res.json(updatedProject);
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});
// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private
const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (project) {
    await project.deleteOne();
    res.json({
      message: 'Project removed'
    });
  } else {
    res.status(404);
    throw new Error('Project not found');
  }
});
module.exports = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject
};