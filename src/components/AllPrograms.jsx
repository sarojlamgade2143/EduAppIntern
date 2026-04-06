import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_CONFIG } from "@/config/config";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Button } from "./ui/button";

function AllPrograms({ fetchTrigger }) {
  const [program, setPrograms] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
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
    if (fetchTrigger) {
      fetchPrograms(); // must CALL the function
    }
  }, [fetchTrigger]);

  return (
    <div>
      {loading && <p>Loading programs...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {program.length > 0 && (
        <Table border="1" cellPadding="5" cellSpacing="0">
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {program.map((program) => (
              <TableRow key={program.ProgramId || program.id}>
                <TableCell>{program.programId}</TableCell>
                <TableCell>{program.title}</TableCell>
                <TableCell>
                  <Button
                  className="px-2 py-1 bg-blue-500 text-white rounded"
                   onClick={() => navigate(`/editProgram/${program.programId}`)}>Edit</Button>
                  <Button className="px-2 py-1 bg-red-500 text-white rounded" 
                  onClick={() => navigate(`/DeleteProgram/${program.programId}`)}>Delete</Button>
                  <Button className="px-2 py-1 bg-green-500 text-white rounded" 
                  onClick={() => navigate(`/viewProgramDetail/${program.programId}`)}>View Detail</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      <Button onClick={() => navigate(`/AddProgram/`)}>Add Program</Button>
    </div>

  );
}
export default AllPrograms;