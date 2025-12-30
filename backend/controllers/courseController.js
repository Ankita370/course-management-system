const Course = require("../models/course");

// CREATE
exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ ALL
exports.getCourses = async (req, res) => {
  const courses = await Course.find();
  res.status(200).json(courses);
};

// READ BY ID
exports.getCourseById = async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.status(200).json(course ? [course] : []);
};

// UPDATE
exports.updateCourse = async (req, res) => {
  const updated = await Course.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.status(200).json(updated);
};

// DELETE
exports.deleteCourse = async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.status(200).json({ message: "Course deleted" });
};

