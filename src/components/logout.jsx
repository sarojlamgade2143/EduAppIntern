// import {
//     Menubar,
// } from "@/components/ui/menubar"
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { Button } from "@/components/ui/button"
// import "@fontsource/poppins";
// import { Card } from "@/components/ui/card"
// import { Navigate, useNavigate } from "react-router-dom";

// function Logout() {
//     const navigate = useNavigate();

//     const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/Login");
//   };
//     return (
//         <div >
//             <Menubar className="h-[55px]  w-full flex justify-between items-center px-6 py-3 border-b">
//                 <div className="text-xl font-bold text-[#2E3E77]" >EduApp</div>
//                     <Button variant="outline" size="sm" className="text-[#2E3E77]">
//                         User
//                     </Button>
//                     <Button variant="default" size="sm" className="bg-[#2E3E77] text-white " onClick={handleLogout}>
//                         Logout
//                     </Button>             
//             </Menubar>
//         </div>
//     )
// }

// export default Logout;