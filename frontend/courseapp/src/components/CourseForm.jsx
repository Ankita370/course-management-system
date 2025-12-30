import { useState, useEffect } from "react";
import axios from "axios";

function CourseForm({ courses, setCourses, selectedCourse, setEditCourse }) {
  const [courseCode, setCourseCode] = useState("");
  const [courseName, setCourseName] = useState("");
  const [category, setCategory] = useState("");
  const [duration, setDuration] = useState("");

  // Fill the form when editing a course
  useEffect(() => {
    if (selectedCourse) {
      setCourseCode(selectedCourse.courseCode);
      setCourseName(selectedCourse.courseName);
      setCategory(selectedCourse.category);
      setDuration(selectedCourse.duration);
    } else {
      setCourseCode("");
      setCourseName("");
      setCategory("");
      setDuration("");
    }
  }, [selectedCourse]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!courseCode || !courseName || !category || !duration) {
      alert("Please fill all fields!");
      return;
    }

    const newCourse = { courseCode, courseName, category, duration };

    if (selectedCourse) {
      // Edit existing course
      const updatedCourses = courses.map((course) =>
        course.courseCode === selectedCourse.courseCode ? newCourse : course
      );
      setCourses(updatedCourses);
      setEditCourse(null);
    } else {
      // Add new course
      setCourses([...courses, newCourse]);
    }

    // Clear form
    setCourseCode("");
    setCourseName("");
    setCategory("");
    setDuration("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "20px 0",
      }}
    >
      <h3>{selectedCourse ? "Edit Course" : "Add Course"}</h3>
      <input
        type="text"
        placeholder="Course Code"
        value={courseCode}
        onChange={(e) => setCourseCode(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Course Name"
        value={courseName}
        onChange={(e) => setCourseName(e.target.value)}
      />
      <br />
      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <br />
      <input
        type="number"
        placeholder="Duration (hours)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />
      <br />
      <button type="submit">{selectedCourse ? "Update Course" : "Add Course"}</button>
      {selectedCourse && (
        <button type="button" onClick={() => setEditCourse(null)}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default CourseForm;