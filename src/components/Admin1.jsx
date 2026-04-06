import React from "react";
import "./Courses"
import "./AllPrograms"
import "./AllPrograms"
import "./UserList"
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

function Admin1() {
    const navigate = useNavigate();
    return (
        <div>
            <Button onClick={() => navigate("/Courses")}>Courses</Button>
            <Button onClick={() => navigate("/programs")}>Programs</Button>
            <Button onClick={() => navigate("/UserList")}>Users</Button>
        </div>
    );
}
export default Admin1;