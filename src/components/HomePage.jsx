import {
  Menubar,
} from "@/components/ui/menubar"
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import "@fontsource/poppins";
import { Card } from "@/components/ui/card"
import { Navigate, useNavigate } from "react-router-dom";
import { API_CONFIG } from "../config/config";
import SearchIcon from "@/image/Search.png";


export default function NavBar() {
  const navigate = useNavigate();
  const [program, setPrograms] = useState([]);
  const [query, setKeyword] = useState("");
  useEffect(() => {
    setLoading(true);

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
  }, []);

  const [courses, setCourses] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const pageSize = 6;
  const [totalCourses, setTotalCourses] = useState(0);
  const totalPages = Math.ceil(totalCourses / pageSize);
  const [pageNumber, setPageNumber] = useState(1);
  //const [images, setImages] = useState([]);

  const getImageUrl = (imageUrl) => {
    if (!imageUrl) return "/default-course.jpg";

    if (imageUrl.startsWith("http")) {
      return imageUrl;
    }

    if (imageUrl.startsWith("/uploads")) {
      return `${API_CONFIG.BASE_URL}${imageUrl}`;
    }

    return `${API_CONFIG.BASE_URL}/uploads/${imageUrl}`;
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!query.trim()) {
      return;
    }

    navigate("/SearchResult", { state: { query } });
  };

  const fetchCourses = (page = 1) => {
    if (page < 1 || (totalPages && page > totalPages)) return;
    axios
      .get(
        `${API_CONFIG.BASE_URL}/api/Course/GetCourse?PageNumber=${page}&PageSize=${pageSize}`
      )
      .then((response) => {
        //console.log("API Response:", response.data); // Debug
        setCourses(response.data.courses || []);
        setTotalCourses(response.data.totalCount || 0);
        setPageNumber(page);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load courses.");
        setLoading(false);
      });

  };
  useEffect(() => {
    fetchCourses(1);
  }, []);
  return (
    <div >
      <Menubar className="h-[55px]  w-full flex justify-between items-center px-6 py-3 border-b">
        <div className="text-xl font-bold text-[#2E3E77]" >EduApp</div>
        <div className="flex items-center gap-4 " >
          {/* onClick={() => navigate("/")} */}
          <Button variant="outline" size="sm" className="text-[#2E3E77]">
            Profile
          </Button>
          <Button variant="default" onClick={() => {
            if (window.confirm("Do you want to logout?")) {
              localStorage.removeItem("token");
              navigate("/Login");
            }
          }}>
            Logout
          </Button>
        </div>
      </Menubar>
      <div className="bg-[#2E3E77] w-full h-[266px] flex flex-col items-center justify-center text-white">
        <h1 className=" text-4xl font-bold mb-6 text-white">Start Learning Today</h1>
        <h2 className="text-lg text-4xl text-white">Many courses to choose from</h2>
        <form className="mt-6">
          <div className="relative">
            <img
              src={SearchIcon}
              alt="Search"
              className="w-[20px] h-[20px] absolute left-3 top-1/2 -translate-y-1/2"
            />
            <Input
              className="w-[635px] mx-auto pl-10 text-black bg-white"
              // type="text"
              placeholder="Search for courses..."
              // value={query}
              onClick={() => navigate("/Search")}
              // onChange={(e) => setKeyword(e.target.value)}
            />
            <Button onClick={() => navigate("/Search")}>Search</Button>
          </div>
        </form>
      </div>
      <div className="w-full h-[1144px] bg-[#ECECEC]">
        <div className="py-[50px] mx-auto bg-[#ECECEC] h-[994px] w-[1200px]   text-white">
          <div className="flex flex-row">
            <div className="flex flex-row">
              <div className="w-[888px] ">
                <h1 className=" font-[poppins]  text-2xl text-[#1A2332]">Education Level</h1>
                <div className=" pt-10 flex gap-[40px] ">
                  {program.map((p) => (
                    <div
                      key={p.programId}
                      className="h-[60px] w-[270px] bg-[#2E5077] text-[#ECECEC] rounded-[32px] flex justify-center items-center"
                    >
                      {p.title}
                    </div>
                  ))}
                </div >
                <div>
                  <div>
                    <h1 className=" pt-5 font-[poppins]  text-2xl text-[#1A2332]">Features Courses </h1>
                    <div
                      className="flex justify-end pb-6 text-[#2E5077] px-6 py-2 rounded-xl cursor-pointer"
                      onClick={() => navigate("/AllCourses")}
                    >
                      ViewAll
                    </div>
                  </div>
                </div>
                <div className="w-[888px]  bg-white  rounded-3xl  ">

                  <div className="bg-white flex justify-evenly p-6">
                    <Card className="grid grid-cols-3 p-4 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-auto">
                      {courses.map((course, index) => (
                        <div
                          key={course.courseId}
                          className="h-[330px] w-[236px] rounded-lg bg-slate-100 flex flex-col overflow-hidden "
                        >
                          <img
                            src={getImageUrl(course.imageUrl)}
                            alt={course.title}
                            className="w-full h-[220px] object-cover rounded-lg"
                          />
                          <div className="mt-3 flex flex-col flex-grow">
                            <h2 className="text-lg font-semibold text-[#484848]">
                              {course.title}
                            </h2>
                            <p className="text-sm text-gray-600 mb-4">
                              {course.authorName}
                            </p>

                            <Button
                              className="mt-auto bg-[#2E5077] text-[#ECECEC] rounded-[10px]"
                              onClick={() => navigate(`/viewCourseDetail/${course.courseId}`)}
                            >
                              View Details
                            </Button>
                          </div>
                        </div>
                      ))}
                    </Card>
                  </div>
                </div>
              </div>

              <div className="h-[994px] w-[240px] flex justify-end ml-[110px]">
                <div className="bg-[#8B9DC3] rounded-3xl items-center justify-center w-full">
                  <div className=" text-[#ECECEC] font-[poppins] text-[20px] text-center mt-[20px]">
                    Features That <br />
                    We Provide
                  </div>
                  <div className="flex flex-col gap-[30px] flex mt-[100px]">
                    <div className="ml-[34px] w-[180px] h-[165px] bg-[#ECECEC] flex flex-col items-center justify-center rounded-[8px] text-[#1A2332] p-4">
                      <h1 className=" font-[poppins] text-[20px] font-bold text-center">
                        Progress Tracking
                      </h1>
                      <h2 className=" font-[poppins] text-[12px] leading-tight">
                        monitor your learnings
                      </h2>
                      <h2 className=" font-[poppins] text-[12px] text-center leading-tight">
                        journey
                      </h2>
                      <h2 className=" font-[poppins] text-[12px] text-center leading-tight">
                        with detailed analytics
                      </h2>
                    </div>

                    <div className="ml-[34px] w-[180px] h-[162px] bg-[#ECECEC] flex flex-col items-center justify-center rounded-[8px] text-[#1A2332] p-4">
                      <h1 className=" font-[poppins] text-[20px] font-bold text-center">
                        Daily Quiz
                      </h1>
                      <h2 className="font-[poppins] text-[12px] leading-tight">
                        Test your knowledge with daily challenges
                      </h2>

                    </div>
                    <div className="ml-[34px] w-[180px] h-[165px] bg-[#ECECEC] flex flex-col items-center justify-center rounded-[8px] text-[#1A2332] p-4">
                      <h1 className="mt-1 font-[poppins] text-[20px] font-bold text-center">
                        Exam Preparation
                      </h1>
                      <h2 className=" font-[poppins] text-[12px] leading-tight"> </h2>
                      Get ready for your exams with cpractice
                      <h2 className=" font-[poppins] text-[12px] text-center leading-tight">
                        tests
                      </h2>

                    </div>
                    <div className="ml-[34px] w-[180px] h-[165px] bg-[#ECECEC] flex flex-col items-center justify-center rounded-[8px] text-[#1A2332] p-4">
                      <h1 className="font-[poppins] text-[20px] font-bold text-center">
                        Notifications
                      </h1>
                      <h2 className="font-[poppins] text-[12px] leading-tight">
                        Stay update with
                      </h2>
                      <h2 className="font-[poppins] text-[12px] text-center leading-tight">
                        course remainders and updates
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[230px] bg-[#2E3E77]">
        footer
      </div>
    </div>
  );
}