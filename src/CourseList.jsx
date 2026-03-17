// import React, { useState, useEffect } from "react";
// import axios from "axios";

// function CourseList({ fetchTrigger }) {
//   const [courses, setCourses] = useState([]);
//   const [error, setError] = useState(null);

//   const [pageNumber, setPageNumber] = useState(1); // Current page
//   const pageSize = 5; // Items per page
//   const [totalCourses, setTotalCourses] = useState(0); // Total items

//   const [loading, setLoading] = useState(false);

//   // Fetch courses function
//   const fetchCourses = (page = 1) => {
//     setLoading(true);
//     setError(null);

//     axios
//       .get(`https://localhost:7089/api/Course/GetCourse?pageNumber=${page}&pageSize=${pageSize}`)
//       .then((response) => {
//         setCourses(response.data.courses);
//         setTotalCourses(response.data.totalCourses); // Get total courses from backend
//         setPageNumber(page); // Update current page
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error(err);
//         setError("Failed to load courses.");
//         setLoading(false);
//       });
//   };

//   // Trigger fetch when fetchTrigger changes
//   useEffect(() => {
//     if (fetchTrigger) {
//       fetchCourses(1); // Start from page 1
//     }
//   }, [fetchTrigger]);

//   const totalPages = Math.ceil(totalCourses / pageSize);

//   return (
//     <div>
//       {loading && <p>Loading courses...</p>}
//       {error && <p style={{ color: "red" }}>{error}</p>}


//       {courses.length > 0 && (
//         <>
//           <table border="1" cellPadding="5" cellSpacing="3">
//             <thead style={{ backgroundColor: "black", color: "white" }}>
//               <tr>
//                 <th>ID</th>
//                 <th>Name</th>
//                 <th>Code</th>
//               </tr>
//             </thead>
//             <tbody>
//               {courses.map((course) => (
//                 <tr key={course.courseId || course.id}>
//                   <td>{course.courseId || course.id}</td>
//                   <td>{course.title}</td>
//                   <td>{course.courseCode}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//           <div style={{ marginTop: "10px" }}>
//             <button
//               disabled={pageNumber === 1}
//               onClick={() => fetchCourses(pageNumber - 1)}
//             >
//               Previous
//             </button>

//             <span style={{ margin: "0 10px" }}>
//               {pageNumber}
//             </span>

//             <button
//               disabled={pageNumber === totalPages}
//               onClick={() => fetchCourses(pageNumber + 1)}
//             >
//               Next
//             </button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default CourseList;