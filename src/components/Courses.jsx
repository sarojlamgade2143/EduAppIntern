import React, { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { API_CONFIG } from "@/config/config";


function Courses({ fetchTrigger }) {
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
        `${API_CONFIG.BASE_URL}/api/Course/GetCourse?PageNumber=${page}&PageSize=${pageSize}`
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
    console.log("Deleting ID:", id);
    if (!window.confirm("Are you sure want to delete this course??")) return;

    axios.delete(`${API_CONFIG.BASE_URL}/api/Course/DeleteCourse?id=${id}`)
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
          <Table className="border border-gray-200">
            <TableHeader>
              <TableRow>
                <TableHead>SN</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>ProgramId</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Author Name</TableHead>
                <TableHead>Program Title</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map((course, index) => (
                <TableRow key={course.id}>
                  <TableCell>{index+1}</TableCell>
                  <TableCell>{course.title}</TableCell>
                  <TableCell>{course.courseCode}</TableCell>
                  <TableCell>{course.programId}</TableCell>
                  <TableCell>{course.price}</TableCell>
                  <TableCell>{course.authorName}</TableCell>
                  <TableCell>{course.programTitle}</TableCell>
                  <TableCell className="flex gap-2">
                    <Button
                      className="px-2 py-1 bg-blue-500 text-white rounded"
                      onClick={() => navigate(`/editCourse/${course.courseId}`)}
                    >
                      Edit
                    </Button>
                    <Button
                      className="px-2 py-1 bg-red-500 text-white rounded"
                      onClick={() => handleDelete(course.courseId)}
                    >
                      Delete
                    </Button>
                    <Button
                      className="px-2 py-1 bg-green-500 text-white rounded"
                      onClick={() => navigate(`/viewCourseDetail/${course.id}`)}
                    >
                      View Detail
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination Controls */}
          <div style={{ marginTop: "10px" }}>
            <Button
              disabled={pageNumber === 1}
              onClick={() => fetchCourses(pageNumber - 1)}
            >
              Previous
            </Button>

            <span style={{ margin: "0 10px" }}>
              Page {pageNumber} of {totalPages} ({totalCourses} records)
            </span>

            <Button
              disabled={pageNumber === totalPages || totalPages === 0}
              onClick={() => fetchCourses(pageNumber + 1)}
            >
              Next
            </Button>
          </div>
        </>
      ) : (
        !loading && <p>No courses available.</p>
      )}

      <div style={{ marginTop: "20px" }}>
        <Button onClick={() => navigate("/AddCourse")}>Add Course</Button>
      </div>
    </div>
  );
}

export default Courses;