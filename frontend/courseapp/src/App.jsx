import { useState } from "react";
import CourseForm from "./components/CourseForm";
import CourseList from "./components/CourseList";


function App() {
  const [courses, setCourses] = useState([]);
  const [editCourse, setEditCourse] = useState(null);
  const [viewCourse, setViewCourse] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Online Course Management System</h2>

      {/* Course Form for Adding / Editing */}
      <CourseForm
        courses={courses}
        setCourses={setCourses}
        selectedCourse={editCourse}
        setEditCourse={setEditCourse}
      />

      {/* Course List */}
      <CourseList
        courses={courses}
        setEditCourse={setEditCourse}
        setViewCourse={setViewCourse}
      />

      {/* Course Details Section */}
      {viewCourse && (
        <div
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginTop: "20px",
          }}
        >
          <h3>Course Details</h3>
          <p>
            <b>Course Code:</b> {viewCourse.courseCode}
          </p>
          <p>
            <b>Course Name:</b> {viewCourse.courseName}
          </p>
          <p>
            <b>Category:</b> {viewCourse.category}
          </p>
          <p>
            <b>Duration:</b> {viewCourse.duration} hours
          </p>
          <button onClick={() => setViewCourse(null)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default App;