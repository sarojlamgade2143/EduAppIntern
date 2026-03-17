import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function ViewProgramDetail({ fetchTrigger }) {
    const { id } = useParams(); // Get course ID from route
    const navigate = useNavigate();

    const [program, setProgram] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
    axios
      .get(`https://localhost:7089/api/AcademicProgram/GetAcademicProgramById?id=${id}`)
      .then((res) => {
        setProgram({
          title: res.data.title,
          description: res.data.description,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load program data");
        setLoading(false);
      });
  }, [id]);

    return (
       <div>
      <h2>program Details</h2>
      <p><strong>program Id:</strong> {id}</p>
      <p><strong>program Title:</strong> {program.title}</p>
      <p><strong>program Description:</strong> {program.description}</p>

      <button onClick={() => navigate("/programs")}>Back to program</button>
      <button onClick={() => navigate("/addProgram")}>Add program</button>
    </div>

    );
}
export default ViewProgramDetail;