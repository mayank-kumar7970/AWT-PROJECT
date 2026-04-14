import mongoose from 'mongoose';

const restaurantSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    image: { type: String, default: '🏪' },
    rating: { type: Number, default: 4.0 },
    deliveryTime: { type: String, default: '30-40 min' },
    deliveryFee: { type: String, default: '$2' },
    description: { type: String },
    cuisine: { type: String },
    status: { type: String, default: 'Open' },
  },
  { timestamps: true }
);

const Restaurant = mongoose.model('Restaurant', restaurantSchema);
export default Restaurant;
