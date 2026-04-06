import React from "react";
import Admin1 from "./Admin1";
import { useNavigate } from "react-router-dom";
import {Button} from "@/components/ui/button";

function Admin() {

    const navigate = useNavigate();
    return (
        <div>
            <Button onClick={() => navigate("/Admin1")}>Admin11</Button>
            {/* <Button onClick={() => navigate("/Courses")}>Courses</Button>
                        <Button onClick={() => navigate("/programs")}>Programs</Button>
                        <Button onClick={() => navigate("/UserList")}>Users</Button> */}
        </div>
    );
}
export default Admin;