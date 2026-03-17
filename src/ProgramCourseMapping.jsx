// ProgramCourseMapping.js
import React, { useState, useEffect } from "react";
import Program from "./Program";
import axios from "axios";

function ProgramCourseMapping({ programId }) {
  const [mappingCourses, setMappingCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 🔹 If no program selected, reset everything
    if (!programId) {
      setMappingCourses([]);
      return;
    }

    const fetchCoursesByProgram = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(
          `https://localhost:7089/api/ProgramCourse/GetAllProgramCourse?id=${programId}`
        );

        const data = Array.isArray(response.data)
          ? response.data
          : [response.data];
        setMappingCourses(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load courses for the program.");
        setMappingCourses([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCoursesByProgram();
  }, [programId]);

  // 🔹 UI States
  if (!programId) return <p>Please select a program.</p>;
  if (loading) return <p>Loading courses for the program...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (mappingCourses.length === 0)
    return <p>No courses found for this program.</p>;

  return (
    <table border="1" cellPadding="5" cellSpacing="3">
      <thead style={{ backgroundColor: "black", color: "white" }}>
        <tr>
          <th>Course Name</th>
          <th>Course Code</th>
        </tr>
      </thead>
      <tbody>
        {mappingCourses.map((course, index) => (
          <tr key={course.CourseId || index}>
            <td>{course.name}</td>
            <td>{course.code}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProgramCourseMapping;