const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Please add a name'],
  },
  image: {
    type: String,
    default: function() {
      // Use a varied set of professional avatars
      const id = Math.floor(Math.random() * 70);
      return `https://i.pravatar.cc/150?u=${this._id || id}`;
    }
  },
  position: {
    type: String,
    required: [true, 'Please add current position/job'],
  },
  completedCourse: {
    type: String,
    required: [true, 'Please add completed course title'],
  },
  testimonial: {
    type: String,
    required: [true, 'Please add a testimonial'],
  },
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
