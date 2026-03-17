// // Delete.jsx
// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// function Delete() {
//   const { id } = useParams(); // Get course ID from route
//   const navigate = useNavigate();

//   const [course, setCourse] = useState({
//     title: "",
//     courseCode: "",
//   });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Fetch course details to show before deleting
//   // useEffect(() => {
//   //   const fetchCourse = async () => {
//   //     try {
//   //       const res = await axios.get(
//   //         `https://localhost:7089/api/Course/GetCourseById?Id=${id}`
//   //       );
//   //       setCourse({
//   //         title: res.data.title,
//   //         courseCode: res.data.courseCode,
//   //       });
//   //       setLoading(false);
//   //     } catch (err) {
//   //       console.error(err);
//   //       setError("Failed to load course data.");
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchCourse();
//   // }, [id]);

//   // Handle delete
//   const handleDelete = async (e) => {
//     e.preventDefault();
//     if (!window.confirm("Are you sure you want to delete this course?")) return;

//     try {
//       await axios.delete(`https://localhost:7089/api/Course/DeleteCourse?id=${id}`);
//       alert("Course deleted successfully");
//       navigate("/courses"); // Go back to courses list
//     } catch (err) {
//       console.error(err);
//       setError("Failed to delete course.");
//     }
//   };

//   if (loading) return <p>Loading course...</p>;
//   if (error) return <p style={{ color: "red" }}>{error}</p>;

//   return (
//     <div>
//       <h2>Delete Course</h2>
//       <p>
//         Are you sure you want to delete the following course?
//       </p>
//       <p><strong>Name:</strong> {course.title}</p>
//       <p><strong>Code:</strong> {course.courseCode}</p>
//       <button onClick={handleDelete} style={{ backgroundColor: "red", color: "white" }}>
//         Delete Course
//       </button>
//     </div>
//   );
// }

// export default Delete;