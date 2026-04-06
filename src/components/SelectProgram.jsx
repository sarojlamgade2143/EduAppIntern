import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_CONFIG } from "@/config/config";

function SelectProgram({ fetchTrigger }) {
    const [program, setPrograms] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    //
    const [selectedProgramId, setSelectedProgramId] = useState(null);

    const navigate = useNavigate();

    //
    const handleSelect = (programId) => {
        setSelectedProgramId(programId);
    };


    const fetchPrograms = () => {
        setLoading(true);
        setError(null);

        axios
            .get(`${API_CONFIG.BASE_URL}/api/AcademicProgram/AllAcademicProgram`)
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
        fetchPrograms();
    }, []);
    return (
        <div>
            {loading && <p>Loading programs...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
            <div>
                {program.length > 0 && (
                    <table border="1" cellPadding="5" cellSpacing="0">
                        <thead>
                            <tr>
                                <th>Program Title</th>
                                <th> Select</th>
                            </tr>

                        </thead>
                        <tbody>
                            {program.map((item) => (
                                <tr key={item.programId}>
                                    <td>{item.title}</td>
                                    <td>
                                        <input
                                            type="checkbox"
                                            onChange={() => handleSelect(item.programId)}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
export default SelectProgram;