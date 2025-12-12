// Import required modules
const express = require('express');
const { addToItinerary, getItinerary } = require('../controllers/itineraryController');

// Create a router
const router = express.Router();

// Define routes
// POST /api/itinerary - Add to itinerary
router.post('/', addToItinerary);

// GET /api/itinerary/:userId - Get itinerary by user ID
router.get('/:userId', getItinerary);

// Export the router
module.exports = router;