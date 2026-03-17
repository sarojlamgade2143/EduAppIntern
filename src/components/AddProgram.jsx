// AddCourse.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddProgram() {
    const navigate = useNavigate();

    // State to store course data
    const [program, setProgram] = useState({
        title: "",
        Description: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setProgram((prev) => ({ ...prev, [name]: value }));
    };

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        axios
            .post("https://localhost:7089/api/AcademicProgram/CreateUpdateAcademicProgram", {
                Name: program.title,
                Description: program.Description,
            })
            .then(() => {
                alert("Program added successfully");
                navigate("/programs"); // Go back to courses list
            })
            .catch((err) => {
                console.error(err);
                setError("Failed to add program");
            })
            .finally(() => setLoading(false));
    };

    return (
        <div>
            <h2>Add Program</h2>
            {loading && <p>Loading...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title">Course Name</label>
                    <input
                        type="text"
                        name="title"
                        id="title"
                        value={program.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="Description">Description</label>
                    <textarea
                    rows={3}
                        type="text"
                        name="Description"
                        id="Description"
                        value={program.Description}
                        onChange={handleChange}
                        required
                    />
                </div>
                <button type="submit">Add Program</button>
            </form>
        </div>
    );
}

export default AddProgram;