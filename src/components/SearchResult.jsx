import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { API_CONFIG } from "@/config/config";

function SearchResult() {
  const navigate = useNavigate();
  const location = useLocation();

  const [error, setError] = useState("");
  const [searchCourses, setSearchCourses] = useState([]);

  // get query sent from HomePage
  const query = location.state?.query || "";

  useEffect(() => {
    if (query) {
      fetchCourses();
    }
  }, [query]);

  const fetchCourses = async () => {
    try {
      setError("");

      const response = await axios.get(
        `${API_CONFIG.BASE_URL}/api/Course/SearchCourse?keyword=${query}`
      );

      setSearchCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
      setError("An error occurred while fetching data.");
      setSearchCourses([]);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#ECECEC] py-10">
      <div className="w-[1200px] mx-auto">
        <h1 className="text-3xl font-bold text-[#1A2332] text-center mb-8">
          Search Results
        </h1>

        <p className="text-center text-gray-600 mb-6">
          Showing results for: <span className="font-semibold">{query}</span>
        </p>

        {error && (
          <p className="text-red-500 text-center mt-4">{error}</p>
        )}

        {searchCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {searchCourses.map((course, index) => (
              <div
                key={course.courseId || index}
                className="h-[330px] w-[236px] rounded-lg bg-white flex flex-col overflow-hidden shadow-md p-4"
              >
                <img
                  src={`https://localhost:7089${course.imageUrl || ""}`}
                  alt={course.title}
                  className="w-full h-[180px] object-cover rounded-lg"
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
                    onClick={() =>
                      navigate(`/viewCourseDetail/${course.courseId}`)
                    }
                  >
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !error && (
            <p className="text-center mt-10 text-gray-500">
              No search results found.
            </p>
          )
        )}
      </div>
    </div>
  );
}

export default SearchResult;