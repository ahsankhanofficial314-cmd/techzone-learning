const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a title'],
    unique: true,
  },
  category: {
    type: String,
    default: 'General'
  },
  duration: {
    type: String,
    required: [true, 'Please add duration'],
  },
  fees: {
    type: Number,
    required: [true, 'Please add fees'],
  },
  schedule: {
    time: { type: String, required: true },
    days: { type: [String], required: true },
  },
  instructor: {
    type: String,
    required: [true, 'Please add instructor name'],
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
  },
  ramadanOffer: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
