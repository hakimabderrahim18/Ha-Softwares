import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import mongoose from 'mongoose';
import crypto from 'crypto';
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
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'ha-admin-2026';
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'ha-softwares-secret-2026';

app.use(helmet());
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json({ limit: '2mb' }));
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

// --- Auth Helpers ---
function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', ADMIN_SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', ADMIN_SECRET).update(data).digest('base64url');
  if (sig !== expected) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : (req.headers['x-admin-token'] || '');
  const decoded = verifyToken(token);
  if (!decoded || decoded.role !== 'admin') {
    return res.status(401).json({ error: 'Unauthorized: Admin authentication required' });
  }
  req.admin = decoded;
  next();
}

async function getNextNumericId(Model) {
  const last = await Model.findOne().sort({ id: -1 }).select('id');
  return last && typeof last.id === 'number' ? last.id + 1 : 1;
}

function buildIdQuery(param) {
  if (mongoose.Types.ObjectId.isValid(param) && String(new mongoose.Types.ObjectId(param)) === param) {
    return { _id: param };
  }
  const num = Number(param);
  if (!Number.isNaN(num)) {
    return { id: num };
  }
  return { _id: param };
}

// --- Admin Login ---
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body || {};
  if (!password || password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Invalid admin password' });
  }
  const token = signToken({ role: 'admin', exp: Date.now() + 7 * 24 * 60 * 60 * 1000 });
  res.json({ token, role: 'admin' });
});

app.get('/api/admin/verify', requireAdmin, (req, res) => {
  res.json({ ok: true, role: req.admin.role });
});

// --- Health Check ---
app.get('/api/health', (req, res) => {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.json({
    status: 'ok',
    service: 'ha-softwares-backend',
    dbState: states[mongoose.connection.readyState] || 'unknown',
    timestamp: new Date().toISOString()
  });
});

// --- Unified Public Catalog ---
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

// --- Services CRUD ---
app.get('/api/services', async (req, res) => {
  try {
    res.json(await Service.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/services', requireAdmin, async (req, res) => {
  try {
    const nextId = req.body.id || (await getNextNumericId(Service));
    const created = await Service.create({ ...req.body, id: nextId });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/services/:id', requireAdmin, async (req, res) => {
  try {
    const updated = await Service.findOneAndUpdate(
      buildIdQuery(req.params.id),
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Service not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/services/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Service.findOneAndDelete(buildIdQuery(req.params.id));
    if (!deleted) return res.status(404).json({ error: 'Service not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Projects CRUD ---
app.get('/api/projects', async (req, res) => {
  try {
    res.json(await Project.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/projects', requireAdmin, async (req, res) => {
  try {
    const nextId = req.body.id || (await getNextNumericId(Project));
    const created = await Project.create({ ...req.body, id: nextId });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/projects/:id', requireAdmin, async (req, res) => {
  try {
    const updated = await Project.findOneAndUpdate(
      buildIdQuery(req.params.id),
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Project not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/projects/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Project.findOneAndDelete(buildIdQuery(req.params.id));
    if (!deleted) return res.status(404).json({ error: 'Project not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Courses CRUD ---
app.get('/api/courses', async (req, res) => {
  try {
    res.json(await Course.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/courses', requireAdmin, async (req, res) => {
  try {
    const nextId = req.body.id || (await getNextNumericId(Course));
    const created = await Course.create({ ...req.body, id: nextId });
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/courses/:id', requireAdmin, async (req, res) => {
  try {
    const updated = await Course.findOneAndUpdate(
      buildIdQuery(req.params.id),
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Course not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/courses/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Course.findOneAndDelete(buildIdQuery(req.params.id));
    if (!deleted) return res.status(404).json({ error: 'Course not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Products CRUD ---
app.get('/api/products', async (req, res) => {
  try {
    const filter = req.query.category ? { active: true, category: req.query.category } : { active: true };
    res.json(await Product.find(filter).sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/products/all', requireAdmin, async (req, res) => {
  try {
    res.json(await Product.find().sort({ id: 1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/products', requireAdmin, async (req, res) => {
  try {
    const nextId = req.body.id || (await getNextNumericId(Product));
    const product = await Product.create({ ...req.body, id: nextId });
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/products/:id', requireAdmin, async (req, res) => {
  try {
    const updated = await Product.findOneAndUpdate(
      buildIdQuery(req.params.id),
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Product not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/products/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Product.findOneAndDelete(buildIdQuery(req.params.id));
    if (!deleted) return res.status(404).json({ error: 'Product not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Contacts / Project Inquiries ---
app.get('/api/contacts', requireAdmin, async (req, res) => {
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

app.patch('/api/contacts/:id', requireAdmin, async (req, res) => {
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

app.delete('/api/contacts/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await ContactRequest.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Contact request not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Academy Enrollments ---
app.get('/api/enrollments', requireAdmin, async (req, res) => {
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

app.patch('/api/enrollments/:id', requireAdmin, async (req, res) => {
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

app.delete('/api/enrollments/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Enrollment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Enrollment not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Store Orders ---
app.get('/api/orders', requireAdmin, async (req, res) => {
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

app.patch('/api/orders/:id', requireAdmin, async (req, res) => {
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

app.delete('/api/orders/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await StoreOrder.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Order not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Summary Stats ---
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
