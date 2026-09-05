Step 2: The Trip Schema (Double Refs)
The trip acts as the glue between the rider and the driver.

JavaScript
const tripSchema = new mongoose.Schema({
  pickupLocation: { type: String, required: true },
  dropoffLocation: { type: String, required: true },
  price: { type: Number, required: true },
  status: { type: String, enum: ['Requested', 'Ongoing', 'Completed'] },

  // Reference BOTH the rider and the driver
  riderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});