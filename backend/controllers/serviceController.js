const asyncHandler = require('express-async-handler');
const Service = require('../models/serviceModel');

// @desc    Get all services
// @route   GET /api/services
// @access  Public
const getServices = asyncHandler(async (req, res) => {
  const services = await Service.find({});
  res.json(services);
});

// @desc    Get service by ID
// @route   GET /api/services/:id
// @access  Public
const getServiceById = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (service) {
    res.json(service);
  } else {
    res.status(404);
    throw new Error('Service not found');
  }
});

// @desc    Create a service
// @route   POST /api/services
// @access  Private
const createService = asyncHandler(async (req, res) => {
  const { title, description, image, features } = req.body;
  if (!title || !description || !image) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }
  const service = await Service.create({ title, description, image, features: Array.isArray(features) ? features : [] });
  res.status(201).json(service);
});

// @desc    Update a service
// @route   PUT /api/services/:id
// @access  Private
const updateService = asyncHandler(async (req, res) => {
  const { title, description, image, features } = req.body;
  const service = await Service.findById(req.params.id);
  if (service) {
    service.title = title || service.title;
    service.description = description || service.description;
    service.image = image || service.image;
    if (features) service.features = features;
    const updatedService = await service.save();
    res.json(updatedService);
  } else {
    res.status(404);
    throw new Error('Service not found');
  }
});

// @desc    Delete a service
// @route   DELETE /api/services/:id
// @access  Private
const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (service) {
    await service.deleteOne();
    res.json({ message: 'Service removed' });
  } else {
    res.status(404);
    throw new Error('Service not found');
  }
});

module.exports = {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService
};