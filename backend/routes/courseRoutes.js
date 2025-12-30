const express = require("express");
const router = express.Router();
const controller = require("../controllers/courseController");

router.post("/courses", controller.createCourse);
router.get("/courses", controller.getCourses);
router.get("/courses/:id", controller.getCourseById);
router.put("/courses/:id", controller.updateCourse);
router.delete("/courses/:id", controller.deleteCourse);

module.exports = router;

