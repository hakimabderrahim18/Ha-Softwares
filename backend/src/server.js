import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import {
  Service,
  Project,
  Course,
  Product,
  ContactRequest,
  Enrollment,
  StoreOrder
} from './models.js';
import { seedDatabase } from './seed.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5007;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ha_softwares_db';
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

app.use(helmet());
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB:', MONGO_URI);
    await seedDatabase();
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });

// Health check
app.get('/api/health', (req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.json({
    status: 'ok',
    service: 'ha-softwares-backend',
    dbState: states[mongoose.connection.readyState] || 'unknown',
    timestamp: new Date().toISOString()
  });
});

// Unified catalog
app.get('/api/catalog', async (req, res) => {
  try {
    const [services, projects, courses, products] = await Promise.all([
      Service.find().sort({ id: 1 }),
      Project.find().sort({ id: 1 }),
      Course.find().sort({ id: 1 }),
      Product.find({ active: true }).sort({ id: 1 })
    ]);
    res.json({ services, projects, courses, products });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Catalog individual routes
app.get('/api/services', async (req, res) => {
  try {
    res.json(await Service.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/projects', async (req, res) => {
  try {
    res.json(await Project.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/courses', async (req, res) => {
  try {
    res.json(await Course.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/products', async (req, res) => {
  try {
    const filter = req.query.category ? { active: true, category: req.query.category } : { active: true };
    res.json(await Product.find(filter).sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Software Contact / Project Inquiries
app.get('/api/contacts', async (req, res) => {
  try {
    const contacts = await ContactRequest.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/contacts', async (req, res) => {
  try {
    const { name, email, description } = req.body;
    if (!name || !email || !description) {
      return res.status(400).json({ error: 'name, email, and description are required' });
    }
    const created = await ContactRequest.create({ name, email, description });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.patch('/api/contacts/:id', async (req, res) => {
  try {
    const updated = await ContactRequest.findByIdAndUpdate(
      req.params.id,
      { $set: { status: req.body.status } },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Contact request not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Academy Course Enrollments
app.get('/api/enrollments', async (req, res) => {
  try {
    const enrollments = await Enrollment.find().sort({ createdAt: -1 });
    res.json(enrollments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/enrollments', async (req, res) => {
  try {
    const { name, email, course, message } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'name and email are required' });
    }
    const created = await Enrollment.create({
      name,
      email,
      course: course || 'Not specified',
      message: message || ''
    });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.patch('/api/enrollments/:id', async (req, res) => {
  try {
    const updated = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { $set: { status: req.body.status } },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Enrollment not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Store Orders
app.get('/api/orders', async (req, res) => {
  try {
    const orders = await StoreOrder.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const { productId, productTitle, priceDzd, priceUsd, customerName, customerPhone, customerEmail, notes, source } = req.body;
    if (!productTitle) {
      return res.status(400).json({ error: 'productTitle is required' });
    }
    const order = await StoreOrder.create({
      productId: productId ?? null,
      productTitle,
      priceDzd: priceDzd || '',
      priceUsd: priceUsd || '',
      customerName: customerName || 'WhatsApp Visitor',
      customerPhone: customerPhone || '',
      customerEmail: customerEmail || '',
      notes: notes || '',
      source: source || 'web'
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.patch('/api/orders/:id', async (req, res) => {
  try {
    const updated = await StoreOrder.findByIdAndUpdate(
      req.params.id,
      { $set: { status: req.body.status } },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Order not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Summary stats
app.get('/api/stats', async (req, res) => {
  try {
    const [contacts, enrollments, orders, products, courses, projects, services] = await Promise.all([
      ContactRequest.countDocuments(),
      Enrollment.countDocuments(),
      StoreOrder.countDocuments(),
      Product.countDocuments({ active: true }),
      Course.countDocuments(),
      Project.countDocuments(),
      Service.countDocuments()
    ]);
    res.json({ contacts, enrollments, orders, products, courses, projects, services });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`HA Softwares Backend running on port ${PORT}`);
});
