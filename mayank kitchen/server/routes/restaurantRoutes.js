import express from 'express';
import jwt from 'jsonwebtoken';
import Restaurant from '../models/restaurant.js';
import { verifyTokenEnhanced, verifyAdmin } from '../middleware/security.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const restaurants = await Restaurant.find().sort({ id: 1 });
    res.json(restaurants);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to fetch restaurants' });
  }
});

router.post('/', verifyTokenEnhanced, verifyAdmin, async (req, res) => {
  try {
    const { id, name, image, rating, deliveryTime, deliveryFee, description, cuisine, status } = req.body;
    const nextId = id || (await Restaurant.countDocuments()) + 1;
    const restaurant = new Restaurant({ id: nextId, name, image, rating, deliveryTime, deliveryFee, description, cuisine, status });
    await restaurant.save();
    res.status(201).json(restaurant);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to create restaurant' });
  }
});

router.delete('/:id', verifyTokenEnhanced, verifyAdmin, async (req, res) => {
  try {
    const restaurant = await Restaurant.findOneAndDelete({ id: parseInt(req.params.id, 10) });
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }
    res.json({ message: 'Restaurant deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to delete restaurant' });
  }
});

export default router;
