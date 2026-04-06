import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Courses from "./components/Courses";
import Programs from "./components/AllPrograms";
import EditProgram from "./components/EditProgram";
import AddCourse from "./components/AddCourse";
import DeleteProgram from "./components/DeleteProgram";
import AddProgram from "./components/AddProgram";
import ViewCourseDetail from "./components/ViewCourseDetail";
import ViewProgramDetail from "./components/ViewProgramDetail";
import SelectProgram from "./components/SelectProgram";
import EditCourse from "./components/EditCourse";
import Search from "./components/Search";
import HomePage from "@/components/HomePage";
import { Button } from "./components/ui/button";
import UserList from "@/components/UserList";
import RegisterUser from "@/components/RegisterUser";
import Admin from "./components/Admin";
import Admin1 from "./components/Admin1";
import Allcourses from "./components/Allcourses";
import SearchResult from "./components/SearchResult";
import Login from "@/components/Login";
// import Logout from "@/components/logout";

function App() {
  return (
    <Router>
      {/* <Admin /> */}
      <Home />
      <Routes>
        <Route path="/HomePage" element={<HomePage />} />
        <Route path="/Admin" element={<Admin />} />
        <Route path="/Admin1" element={<Admin1 />} />
        <Route path="/Courses" element={<Courses fetchTrigger={true} />} />
        {/* <Route path="/" element={<HomePage />} /> */}
        <Route path="/register" element={<RegisterUser />} />
        <Route path="/courses" element={<Courses fetchTrigger={true} />} />
        <Route path="/programs" element={<Programs fetchTrigger={true} />} />
        <Route path="/editCourse/:id" element={<EditCourse />} />
        <Route path="/AddCourse" element={<AddCourse />} />
        <Route path="/editProgram/:id" element={<EditProgram />} />
        <Route path="/deleteProgram/:id" element={<DeleteProgram />} />
        <Route path="/AddProgram" element={<AddProgram />} />
        <Route path="/viewCourseDetail/:id" element={<ViewCourseDetail />} />
        <Route path="/viewProgramDetail/:id" element={<ViewProgramDetail />} />
        <Route path="/SelectProgram" element={<SelectProgram fetchTrigger={true} />} />
        <Route path="/earchResult" element={<SearchResult />} />
        <Route path="/Search" element={<Search />} />
        <Route path="/UserList" element={<UserList />} />
        <Route path="allCourses" element={<Allcourses />} />
        <Route path="/" element={<Login />} />
        <Route path="/Login" element={<Login />} />
        {/* <Route path="/Logout" element={<Logout />} /> */}
      </Routes>
    </Router>
  );
}
export default App;