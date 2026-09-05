3. Uber (Drivers & Trips)
The Concept: A "Trip" is an event that connects two people (a Rider and a Driver) at a specific time and price.

Step 1: The User Schema (Handles both Riders and Drivers)

JavaScript
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, enum: ['Rider', 'Driver'], required: true },
  location: { 
    lat: Number, 
    lng: Number 
  } // For GPS tracking
});