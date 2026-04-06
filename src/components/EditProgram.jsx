// Edit.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_CONFIG } from "@/config/config";

function EditProgram() {
  const { id } = useParams(); // Get course ID from route
  const navigate = useNavigate();

  const [Title, setTitle] = useState("");
  const [Description, setDescription] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch course data for editing
  useEffect(() => {
    axios
      .get(`${API_CONFIG.BASE_URL}/api/AcademicProgram/GetAcademicProgramById?id=${id}`)
      .then((res) => {
        setTitle(res.data.title);
        setDescription(res.data.description);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load course data");
        setLoading(false);
      });
  }, [id]);
  const handleUpdate = (e) => {
    e.preventDefault();

    axios
      .post(`${API_CONFIG.BASE_URL}/api/AcademicProgram/CreateUpdateAcademicProgram`, {
        Id: parseInt(id),
        Name: Title,
        Description: Description,
      })
      .then(() => {
        alert("Course updated successfully");
        navigate("/programs"); // Go back to courses list
      })
      .catch((err) => {
        console.error(err);
        alert("Update failed");
      });
  };

  if (loading) return <p>Loading Program...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>Edit Program</h2>
      <form onSubmit={handleUpdate}>
        <div>
          <label>Program Name:</label>
          <input
            type="text"
            name="Title"
            value={Title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Program Description:</label>
          <input
            type="text"
            name="Description"
            value={Description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <button type="submit">Update Program</button>
      </form>
    </div>
  );
}

export default EditProgram;