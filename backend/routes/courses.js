const express = require('express');
const {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse
} = require('../controllers/courses');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(getCourses)
  // TEMPORARY BYPASS for demo mode: removed protect, authorize('admin')
  .post(createCourse);

router
  .route('/:id')
  .get(getCourse)
  // TEMPORARY BYPASS for demo mode: removed protect, authorize('admin')
  .put(updateCourse)
  .delete(deleteCourse);

module.exports = router;
