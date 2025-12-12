// Import Mongoose
const mongoose = require('mongoose');

// Define the Place schema
const placeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String, required: true },
  state: { type: String, required: true },
  category: { type: String, required: true }, // e.g., Historical, Religious, etc.
  description: { type: String, required: true },
  image: { type: String, required: true }, // URL to the image
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  openingHours: { type: String, required: true },
});

// Create the Place model
const Place = mongoose.model('Place', placeSchema);

// Export the model
module.exports = Place;