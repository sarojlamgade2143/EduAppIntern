import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { API_CONFIG } from "@/config/config";

function DeleteProgram() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [program, setProgram] = useState({
        Title: "",
        Description: "",
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProgram = async () => {
            try {
                const res = await axios.get(
                    `${API_CONFIG.BASE_URL}/api/AcademicProgram/GetAcademicProgramById?id=${id}`

                );
                setProgram({
                    Title: res.data.Title || res.data.title || "",
                });
                setLoading(false);

            } catch (err) {
                console.error(err);
                setError("Fail to load course data.");
                setLoading(false);
            }
        };
        fetchProgram();
    }, [id]);

    const handleDeleteProgram = async (e) => {
        e.preventDefault();
        if (!window.confirm("Are you sure want to delete this program??")) return;

        try {
            await axios.delete(`${API_CONFIG.BASE_URL}/api/AcademicProgram/DeleteAcademicProgram?id=${id}`);
            alert("Program deleted Successfully");
            navigate("/programs");
        } catch (err) {
            console.error(err);
            setError("Failed to delete Program");
        }
    }
    if (loading) return <p>Loading Program...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    return (
        <div>
            <h2>Delete Program</h2>
            <p>
                Are you sure you want to delete the following Program?
            </p>
            <p><strong>Name:</strong> {program.Title}</p>
            <button onClick={handleDeleteProgram} style={{ backgroundColor: "red", color: "white" }}>
                Delete Program
            </button>
        </div>
    );
}

export default DeleteProgram;