// Edit.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditCourse() {
  const { id } = useParams(); // Get course ID from route
  const navigate = useNavigate();
  const [Title, setTitle] = useState("");
  const [CourseCode, setCourseCode] = useState("");
  const [price, setPrice] = useState("");
  const [AuthorName, setAuthorName] = useState("");
  const [selectedProgramId, setSelectedProgramId] = useState("");
  const [selectedProgramTitle, setSelectedProgramTitle] = useState("");
  const [programs, setPrograms] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch course data for editing
  useEffect(() => {
    axios
      .get(`https://localhost:7089/api/Course/GetCourseById?id=${id}`)
      .then((res) => {
        setTitle(res.data.title)
        setCourseCode(res.data.courseCode)
        setSelectedProgramId(res.data.programId.toString())
        setPrice(res.data.price)
        setAuthorName(res.data.authorName)
        setSelectedProgramTitle(res.data.programTitle)
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load course data");
        setLoading(false);
      });
  }, [id]);
  useEffect(() => {
    axios
      .get("https://localhost:7089/api/AcademicProgram/AllAcademicProgram")
      .then((res) => {
        setPrograms(res.data.programs || res.data);
      })
      .catch((err) => console.error(err));
  }, []);
  // Handle update
  const handleUpdate = (e) => {
    e.preventDefault();
    const payload = {
      Id: parseInt(id),
      Title: Title,
      CourseCode: CourseCode,
      Price: parseFloat(price),
      AuthorName: AuthorName,
      ProgramTitle: selectedProgramTitle,
      ProgramId: parseInt(selectedProgramId)
    };
    //console.log("Sending:", payload);
    axios
      .post(`https://localhost:7089/api/Course/CreateUpdateCourse`,payload)
      .then(() => {
        alert("Course updated successfully");
        navigate("/courses"); // Go back to courses list
      })
      .catch((err) => {
        console.error(err);
        alert("Update failed");
      });
  };

  if (loading) return <p>Loading course...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>Edit Course</h2>
      <form onSubmit={handleUpdate}>
        <div>
          <label>Course Name:</label>
          <input
            type="text"
            name="Name"
            value={Title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Course Code:</label>
          <input
            type="text"
            name="courseCode"
            value={CourseCode}
            onChange={(e) => setCourseCode(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Price:</label>
          <input
            type="Number"
            name="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <div>
          <label>AuthorName:</label>
          <input
            type="text"
            name="authorName"
            value={AuthorName}
            onChange={(e) => setAuthorName(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="selectProgram">Select Program</label>

          <select
            id="selectProgram"
            value={selectedProgramId}
            onChange={(e) => {
              const selectedIndex = e.target.selectedIndex;

              setSelectedProgramId(String(e.target.value));
              setSelectedProgramTitle(
                e.target.options[selectedIndex]?.text || ""
              );
            }}
            required
          >
            <option value="">-- Select Program --</option>

            {programs.map((p) => (
              <option key={p.programId} value={p.programId}>
                {p.title}
              </option>
            ))}
          </select>
        </div>
        <button type="submit">Update Course</button>
      </form>
    </div>
  );
}

export default EditCourse;