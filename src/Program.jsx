import React, { useState, useEffect } from "react";
import axios from "axios";

function Program({ fetchTrigger, onProgramSelect  }) {
  const [programs, setPrograms] = useState([]); // Always an array
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  const fetchProgram = () => {
    setLoading(true);
    setError(null);

    axios
      .get("https://localhost:7089/api/AcademicProgram/AllAcademicProgram")
      .then((response) => {
        console.log("API Response:", response.data);
        // Ensure response.data is an array
        const data = Array.isArray(response.data) ? response.data : [response.data];
        setPrograms(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load programs.");
        setLoading(false);
      });
  };

  useEffect(() => {
    if (fetchTrigger) fetchProgram();
  }, [fetchTrigger]);

  return (
    <div>
      {loading && <p>Loading programs...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {programs.length > 0 && (
        programs.map((prog, index) => (
          <div key={prog.programId || index}>
            <button
              onClick={() => {
                if (onProgramSelect) onProgramSelect(prog.programId);
              }}
            >
              {prog.title}
            </button>
            {/* { <p>{prog.programId}</p>} */}
          </div>
        ))
      )}
    </div>
  );
}

export default Program;