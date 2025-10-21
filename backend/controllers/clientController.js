const asyncHandler = require('express-async-handler');
const Client = require('../models/clientModel');

// GET /api/clients
const getClients = asyncHandler(async (req, res) => {
  const clients = await Client.find({}).sort({ createdAt: -1 });
  res.json(clients);
});

// POST /api/clients
const createClient = asyncHandler(async (req, res) => {
  const { name, location, image, quote } = req.body;
  if (!name || !quote) {
    res.status(400);
    throw new Error('Name and quote are required');
  }
  const client = await Client.create({ name, location, image, quote });
  res.status(201).json(client);
});

// PUT /api/clients/:id
const updateClient = asyncHandler(async (req, res) => {
  const { name, location, image, quote } = req.body;
  const client = await Client.findById(req.params.id);
  if (!client) {
    res.status(404);
    throw new Error('Client not found');
  }
  client.name = name || client.name;
  client.location = location ?? client.location;
  client.image = image ?? client.image;
  client.quote = quote || client.quote;
  const updated = await client.save();
  res.json(updated);
});

// DELETE /api/clients/:id
const deleteClient = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id);
  if (!client) {
    res.status(404);
    throw new Error('Client not found');
  }
  await client.deleteOne();
  res.json({ message: 'Client removed' });
});

module.exports = { getClients, createClient, updateClient, deleteClient };

