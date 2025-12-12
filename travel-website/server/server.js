// Import required modules
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const placeRoutes = require('./routes/placeRoutes');
const itineraryRoutes = require('./routes/itineraryRoutes');

// Initialize Express app
const app = express();

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON request bodies

// Connect to MongoDB
const mongoURI = 'mongodb://localhost:27017/travelDB'; // Replace with your MongoDB URI
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// API Routes
app.use('/api/places', placeRoutes);
app.use('/api/itinerary', itineraryRoutes);

// Serve static files from the React frontend build folder
const frontendPath = path.join(__dirname, '../client/dist');
app.use(express.static(frontendPath));

// Catch-all route to serve React's index.html for any route not starting with /api
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(frontendPath, 'index.html'));
  }
});

// Error handling middleware for API routes
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'An internal server error occurred.' });
});

// Start the server
const PORT = 5002; // Changed port to avoid conflict
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});