import { useEffect, useState } from "react";
import axios from "axios";


function CourseList({ courses, setEditCourse, setViewCourse }) {
  return (
    <div>
      <h3>Course List</h3>
      {courses.length === 0 ? (
        <p>No courses added yet.</p>
      ) : (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Category</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.courseCode}>
                <td>{course.courseCode}</td>
                <td>{course.courseName}</td>
                <td>{course.category}</td>
                <td>{course.duration} hrs</td>
                <td>
                  <button onClick={() => setEditCourse(course)}>Edit</button>
                  <button onClick={() => setViewCourse(course)}>View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CourseList;