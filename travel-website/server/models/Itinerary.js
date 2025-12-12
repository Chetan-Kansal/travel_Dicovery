// Import Mongoose
const mongoose = require('mongoose');

// Define the Itinerary schema
const itinerarySchema = new mongoose.Schema({
  userId: { type: String, required: true }, // ID of the user
  places: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Place' }], // Array of Place IDs
});

// Create the Itinerary model
const Itinerary = mongoose.model('Itinerary', itinerarySchema);

// Export the model
module.exports = Itinerary;