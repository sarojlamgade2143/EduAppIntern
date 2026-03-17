import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function AddCourse() {
  const navigate = useNavigate();
  const location = useLocation();

  const programId = location.state?.programId;
  const programTitle = location.state?.programTitle;

  // Form state (camelCase is standard)
  const [title, setTitle] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [programName, setProgramName] = useState(programTitle || "");
  const [price, setPrice] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [selectedProgramId, setSelectedProgramId] = useState(programId || "");
  const [programs, setPrograms] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load all programs for dropdown
  useEffect(() => {
    axios
      .get("https://localhost:7089/api/AcademicProgram/AllAcademicProgram")
      .then((res) => {
        setPrograms(res.data.programs || res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!title) {
      setError("Title is required");
      setLoading(false);
      return;
    }
    if (!authorName) {
      setError("Author Name is required");
      setLoading(false);
      return;
    }
    if (!selectedProgramId) {
      setError("Please select a program");
      setLoading(false);
      return;
    }

    const priceNumber = parseFloat(price);
    if (isNaN(priceNumber)) {
      setError("Price must be a number");
      setLoading(false);
      return;
    }

    // POST payload matches backend model
    const payload = {
      Id: 0,
      Title: title,
      CourseCode: courseCode || "",
      Price: priceNumber,
      AuthorName: authorName,
      ProgramId: parseInt(selectedProgramId),
      ProgramTitle: programName || "" // important: send ProgramTitle
    };

    axios
      .post("https://localhost:7089/api/Course/CreateUpdateCourse", payload)
      .then(() => {
        alert("Course added successfully");
        navigate("/courses");
      })
      .catch((err) => {
        console.error(err);
        setError(
          err.response?.data?.message || "Failed to add course. Check console."
        );
      })
      .finally(() => setLoading(false));
  };

  return (
    <div>
      <h2>Add Course</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Course Name</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="courseCode">Course Code</label>
          <input
            type="text"
            id="courseCode"
            value={courseCode}
            onChange={(e) => setCourseCode(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="price">Price</label>
          <input
            type="number"
            id="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="authorName">Author Name</label>
          <input
            type="text"
            id="authorName"
            value={authorName}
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
              setSelectedProgramId(e.target.value);
              setProgramName(
                e.target.options[selectedIndex]?.text || ""
              ); // set ProgramTitle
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

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default AddCourse;