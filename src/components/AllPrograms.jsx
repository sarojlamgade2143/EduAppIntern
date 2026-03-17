import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AllPrograms({ fetchTrigger }) {
  const [program, setPrograms] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const fetchPrograms = () => {
    setLoading(true);
    setError(null);

    axios
      .get("https://localhost:7089/api/AcademicProgram/AllAcademicProgram")
      .then((response) => {
        setPrograms(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load programs.");
        setLoading(false);
      });
  };

  //  useEffect must be outside functions
  useEffect(() => {
    if (fetchTrigger) {
      fetchPrograms(); // must CALL the function
    }
  }, [fetchTrigger]);

  return (
    <div>
      {loading && <p>Loading programs...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {program.length > 0 && (
        <table border="1" cellPadding="5" cellSpacing="0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {program.map((program) => (
              <tr key={program.ProgramId || program.id}>

                <td>{program.programId}</td>
                <td>{program.title}</td>
                <td>
                  <button onClick={() => navigate(`/editProgram/${program.programId}`)}>Edit</button>
                  <button onClick={() => navigate(`/DeleteProgram/${program.programId}`)} >Delete </button>
                  <button onClick={() => navigate(`/viewProgramDetail/${program.programId}`)} >View Detail </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <button onClick={() => navigate(`/AddProgram/`)}>Add Program</button>
    </div>

  );
}
export default AllPrograms;