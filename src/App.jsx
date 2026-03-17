import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import AllCourse from "./components/AllCourse";
import Programs from "./components/AllPrograms";
import EditProgram from "./components/EditProgram";
import Edit from "./components/EditCourse";
// import Delete from "./components/DeleteCourse";
import AddCourse from "./components/AddCourse";
import DeleteProgram from "./components/DeleteProgram";
import AddProgram from "./components/AddProgram";
import ViewCourseDetail from "./components/ViewCourseDetail";
import ViewProgramDetail from "./components/ViewProgramDetail";
// import ProgramDropDowm from "./components/ProgramDropDowm";
import SelectProgram from "./components/SelectProgram";
import EditCourse from "./components/EditCourse";
import Search from "./components/Search";

function App() {
  return (
    <Router>
      <div className="bg-blue-500 text-white p-4 rounded mb-4">
        Tailwind is working!
      </div>
      <nav className="bg-gray-800 text-white p-4 rounded mb-4">
        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/programs">Programs</Link>
        <Link to="/search">Search</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<AllCourse fetchTrigger={true} />} />
        <Route path="/programs" element={<Programs fetchTrigger={true} />} />
        <Route path="/editCourse/:id" element={<EditCourse />} />
        {/* <Route path="/DeleteCourse/:id" element={<Delete />} /> */}
        <Route path="/AddCourse" element={<AddCourse />} />
        <Route path="/editProgram/:id" element={<EditProgram />} />
        <Route path="/deleteProgram/:id" element={<DeleteProgram />} />
        <Route path="/AddProgram" element={<AddProgram />} />
        <Route path="/viewCourseDetail/:id" element={<ViewCourseDetail />} />
        <Route path="/viewProgramDetail/:id" element={<ViewProgramDetail />} />
        <Route path="/SelectProgram" element={<SelectProgram fetchTrigger={true} />} />
        <Route path="/Search" element= {<Search/>}/>
        {/* <Route path="/ProgramDropDown" element = {<ProgramDropDowm/>}/>   */}
      </Routes>
    </Router>
    
  );
}

export default App;