import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { API_CONFIG } from "@/config/config";

function ViewCourseDetail({ fetchTrigger }) {
    const { id } = useParams(); // Get course ID from route
    const navigate = useNavigate();

    const [course, setCourse] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
    axios
      .get(`${API_CONFIG.BASE_URL}/api/Course/GetCourseById?Id=${id}`)
      .then((res) => {
        setCourse({
          title: res.data.title,
          courseCode: res.data.courseCode,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load course data");
        setLoading(false);
      });
  }, [id]);

    return (
       <div>
      <h2>Course Details</h2>
      <p><strong>Course Id:</strong> {id}</p>
      <p><strong>Course Title:</strong> {course.title}</p>
      <p><strong>Course Code:</strong> {course.courseCode}</p>

      <button onClick={() => navigate("/courses")}>Back to Courses</button>
      <button onClick={() => navigate("/addCourse")}>Add Course</button>
    </div>

    );
}
export default ViewCourseDetail;