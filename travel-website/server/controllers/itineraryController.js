// Import the Itinerary model
const Itinerary = require('../models/Itinerary');
const { mockPlaces } = require('./placeController');

// In-memory storage for itineraries when DB is unavailable
let mockItineraries = {};

// Controller to add places to an itinerary
const addToItinerary = async (req, res) => {
  try {
    const { userId, places } = req.body; // Extract user ID and places from request body

    try {
      // Check if an itinerary already exists for the user
      let itinerary = await Itinerary.findOne({ userId });

      if (!itinerary) {
        // Create a new itinerary if it doesn't exist
        itinerary = new Itinerary({ userId, places });
      } else {
        // Add new places to the existing itinerary
        itinerary.places.push(...places);
      }

      // Save the itinerary
      await itinerary.save();
      res.status(200).json(itinerary);
    } catch (dbError) {
      console.log('MongoDB unavailable, using in-memory itinerary');

      if (!mockItineraries[userId]) {
        mockItineraries[userId] = { userId, places: [] };
      }

      // Add new places, avoiding duplicates
      const existingPlaces = new Set(mockItineraries[userId].places);
      places.forEach(placeId => existingPlaces.add(placeId));
      mockItineraries[userId].places = Array.from(existingPlaces);

      res.status(200).json(mockItineraries[userId]);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error adding to itinerary', error });
  }
};

// Controller to get an itinerary by user ID
const getItinerary = async (req, res) => {
  try {
    const { userId } = req.params; // Extract user ID from route params

    try {
      // Fetch the itinerary from the database
      const itinerary = await Itinerary.findOne({ userId }).populate('places');

      if (!itinerary) {
        return res.status(404).json({ message: 'Itinerary not found' });
      }

      res.status(200).json(itinerary);
    } catch (dbError) {
      console.log('MongoDB unavailable, using in-memory itinerary');

      const itinerary = mockItineraries[userId];
      if (!itinerary) {
        return res.status(404).json({ message: 'Itinerary not found' });
      }

      // Manually populate places using mockPlaces
      const populatedPlaces = itinerary.places.map(placeId => {
        return mockPlaces.find(p => p._id === placeId);
      }).filter(p => p); // Filter out any nulls if place not found

      const populatedItinerary = {
        ...itinerary,
        places: populatedPlaces
      };

      res.status(200).json(populatedItinerary);
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching itinerary', error });
  }
};

// Export the controllers
module.exports = {
  addToItinerary,
  getItinerary,
};