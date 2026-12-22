import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  icon: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  technologies: { type: [String], default: [] },
  color: { type: String, default: 'sky' }
}, { timestamps: true });

const ProjectSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  tags: { type: [String], default: [] },
  category: { type: String, required: true },
  url: { type: String, default: null }
}, { timestamps: true });

const CourseSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  duration: { type: String, required: true },
  level: { type: String, required: true },
  levelColor: { type: String, default: 'yellow' },
  description: { type: String, required: true },
  technologies: { type: [String], default: [] },
  image: { type: String, default: '' },
  students: { type: String, default: '0+' },
  rating: { type: Number, default: 5.0 }
}, { timestamps: true });

const ProductSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  priceDzd: { type: String, required: true },
  priceUsd: { type: String, required: true },
  badge: { type: String, default: '' },
  rating: { type: Number, default: 5.0 },
  reviews: { type: Number, default: 0 },
  description: { type: String, required: true },
  fullDescription: { type: String, default: '' },
  image: { type: String, required: true },
  images: { type: [String], default: [] },
  tags: { type: [String], default: [] },
  url: { type: String, default: null },
  downloadUrl: { type: String, default: null },
  downloadLabel: { type: String, default: null },
  active: { type: Boolean, default: true }
}, { timestamps: true });

const ContactRequestSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  description: { type: String, required: true, trim: true },
  status: { type: String, enum: ['new', 'reviewed', 'replied'], default: 'new' }
}, { timestamps: true });

const EnrollmentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  course: { type: String, default: 'Not specified', trim: true },
  message: { type: String, default: '', trim: true },
  status: { type: String, enum: ['pending', 'confirmed', 'completed'], default: 'pending' }
}, { timestamps: true });

const StoreOrderSchema = new mongoose.Schema({
  productId: { type: Number, default: null },
  productTitle: { type: String, required: true, trim: true },
  priceDzd: { type: String, default: '' },
  priceUsd: { type: String, default: '' },
  customerName: { type: String, default: 'WhatsApp Visitor', trim: true },
  customerPhone: { type: String, default: '', trim: true },
  customerEmail: { type: String, default: '', trim: true },
  notes: { type: String, default: '', trim: true },
  source: { type: String, enum: ['web', 'whatsapp'], default: 'web' },
  status: { type: String, enum: ['pending', 'confirmed', 'delivered', 'cancelled'], default: 'pending' }
}, { timestamps: true });

export const Service = mongoose.model('Service', ServiceSchema);
export const Project = mongoose.model('Project', ProjectSchema);
export const Course = mongoose.model('Course', CourseSchema);
export const Product = mongoose.model('Product', ProductSchema);
export const ContactRequest = mongoose.model('ContactRequest', ContactRequestSchema);
export const Enrollment = mongoose.model('Enrollment', EnrollmentSchema);
export const StoreOrder = mongoose.model('StoreOrder', StoreOrderSchema);
