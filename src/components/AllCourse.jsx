import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AllCourse({ fetchTrigger }) {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const [pageNumber, setPageNumber] = useState(1);
  const pageSize = 5;
  const [totalCourses, setTotalCourses] = useState(0);
  const [loading, setLoading] = useState(false);

  const totalPages = Math.ceil(totalCourses / pageSize);

  // Fetch courses function
  const fetchCourses = (page = 1) => {
    if (page < 1 || (totalPages && page > totalPages)) return;

    setLoading(true);
    setError(null);

    axios
      .get(
        `https://localhost:7089/api/Course/GetCourse?PageNumber=${page}&PageSize=${pageSize}`
      )
      .then((response) => {
        //console.log("API Response:", response.data); // Debug
        setCourses(response.data.courses || []);
        setTotalCourses(response.data.totalCount || 0);
        setPageNumber(page);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load courses.");
        setLoading(false);
      });
  };

  // Initial fetch on mount
  useEffect(() => {
    fetchCourses(1);
  }, []);

  // Refetch when fetchTrigger changes
  useEffect(() => {
    if (fetchTrigger) fetchCourses(1);
  }, [fetchTrigger]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure want to delete this course??")) return;

    axios.delete(`https://localhost:7089/api/Course/DeleteCourse?id=${id}`)
      .then((res) => {
        alert("Course deleted Successfully");
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h2>All Courses</h2>

      {loading && <p>Loading courses...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {courses.length > 0 ? (
        <>
          <table border="1" cellPadding="5" cellSpacing="0">
            <thead>
              <tr>
                <th>SN</th>
                <th>Name</th>
                <th>Code</th>
                <th>ProgramId</th>
                <th>Price</th>
                <th>Author Name</th>
                <th>Program Title</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.courseId}>
                  <td>{course.sn}</td>
                  <td>{course.title}</td>
                  <td>{course.courseCode}</td>
                  <td>{course.programId}</td>
                  <td>{course.price}</td>
                  <td>{course.authorName}</td>
                  <td>{course.programTitle}</td>
                  <td>
                    <button onClick={() => navigate(`/editCourse/${course.courseId}`)}>Edit</button>
                    {/* <button onClick={() => navigate(`/deleteCourse/${course.courseId}`)}>Delete</button> */}
                    <button onClick={() => handleDelete(course.courseId)}>Delete</button>
                    <button onClick={() => navigate(`/viewCourseDetail/${course.courseId}`)}>View Detail</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination Controls */}
          <div style={{ marginTop: "10px" }}>
            <button
              disabled={pageNumber === 1}
              onClick={() => fetchCourses(pageNumber - 1)}
            >
              Previous
            </button>

            <span style={{ margin: "0 10px" }}>
              Page {pageNumber} of {totalPages} ({totalCourses} records)
            </span>

            <button
              disabled={pageNumber === totalPages || totalPages === 0}
              onClick={() => fetchCourses(pageNumber + 1)}
            >
              Next
            </button>
          </div>
        </>
      ) : (
        !loading && <p>No courses available.</p>
      )}

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate("/AddCourse")}>Add Course</button>
      </div>
    </div>
  );
}

export default AllCourse;