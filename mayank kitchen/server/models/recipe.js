import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    image: { type: String },
    price: { type: Number, required: true },
    category: { type: String },
    restaurant: { type: String },
    cuisine: { type: String },
    status: { type: String, default: 'available' },
  },
  { timestamps: true }
);

const Recipe = mongoose.model('Recipe', recipeSchema);
export default Recipe;
