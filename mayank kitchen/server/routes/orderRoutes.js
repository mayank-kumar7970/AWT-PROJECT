import express from 'express';
import jwt from 'jsonwebtoken';
import Order from '../models/order.js';
import { verifyTokenEnhanced, verifyAdmin } from '../middleware/security.js';

const router = express.Router();

router.get('/', verifyTokenEnhanced, async (req, res) => {
  try {
    const customerId = req.query.customerId ? parseInt(req.query.customerId, 10) : null;
    const filter = customerId ? { customerId } : {};
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to fetch orders' });
  }
});

router.post('/', verifyTokenEnhanced, async (req, res) => {
  try {
    const { customerName, customerId, restaurantId, restaurantName, items, total, address } = req.body;
    if (!customerName || !customerId || !restaurantId || !restaurantName || !items || !total || !address) {
      return res.status(400).json({ error: 'Missing order data' });
    }

    const nextId = (await Order.countDocuments()) + 1;
    const order = new Order({
      id: nextId,
      customerName,
      customerId,
      restaurantId,
      restaurantName,
      items,
      total,
      address,
      status: 'pending',
      createdAt: new Date(),
    });
    await order.save();
    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to create order' });
  }
});

router.put('/:id', verifyTokenEnhanced, verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['pending', 'preparing', 'completed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const order = await Order.findOneAndUpdate(
      { id: parseInt(req.params.id, 10) },
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to update order status' });
  }
});

export default router;
