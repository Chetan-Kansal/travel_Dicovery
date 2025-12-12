// Import required modules
const express = require('express');
const { getPlaces, getPlaceById } = require('../controllers/placeController');

// Create a router
const router = express.Router();

// Define routes
// GET /api/places - Get all places
router.get('/', getPlaces);

// GET /api/places/:id - Get a place by ID
router.get('/:id', getPlaceById);

// Export the router
module.exports = router;