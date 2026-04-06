import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { API_CONFIG } from "@/config/config";
import { Button } from "@/components/ui/button";

function ViewProgramDetail({ fetchTrigger }) {
    const { id } = useParams(); // Get course ID from route
    const navigate = useNavigate();

    const [program, setProgram] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
    axios
      .get(`${API_CONFIG.BASE_URL}/api/AcademicProgram/GetAcademicProgramById?id=${id}`)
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

      <Button  className="px-2 py-1 bg-blue-500 text-white rounded"
       onClick={() => navigate("/programs")}>Back to program</Button>
      <Button  className="px-2 py-1 bg-blue-500 text-white rounded"
       onClick={() => navigate("/addProgram")}>Add program</Button>
    </div>

    );
}
export default ViewProgramDetail;