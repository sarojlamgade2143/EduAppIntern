import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage"
import { Button } from "@/components/ui/button"

function Home() {
    const navigate = useNavigate();
    return (
         <div>
            <h1>Home Page Working </h1>
       
                <Button onClick={() => navigate("/HomePage")}> Home</Button>
        </div>
    );
}
export default Home;