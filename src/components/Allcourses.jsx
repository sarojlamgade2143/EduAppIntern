import React, { useState, useEffect } from "react";
import axios from "axios";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { API_CONFIG } from "@/config/config";


const Allcourses = () => {
  const [courses, setCourses] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [pageNumber, setPageNumber] = useState(1);
  const pageSize = 6;
  const [totalCourses, setTotalCourses] = useState(0);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const totalPages = Math.ceil(totalCourses / pageSize);

  const fetchCourses = async (page = 1) => {
    // Safety checks
    if (page < 1) return;                      // Prevent page < 1
    const totalPages = Math.ceil(totalCourses / pageSize);
    if (totalPages && page > totalPages) return; // Prevent page > last page

    setLoading(true);
    setError(null);

   

    try {
      const response = await axios.get(
        `${API_CONFIG.BASE_URL}/api/Course/GetCourse?PageNumber=${page}&PageSize=${pageSize}`
      );
      setCourses(response.data.courses || []);
      setTotalCourses(response.data.totalCount || 0);
      setPageNumber(page);
    } catch (err) {
      console.error(err);
      setError("Failed to load courses.");
    } finally {
      setLoading(false);
    }
  };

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

  // Initial fetch on mount
  useEffect(() => {
    fetchCourses(1);

  }, []);


  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">All Courses</h2>

      {loading && <p className="text-center">Loading courses...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-md p-6">
        <Card className="grid grid-cols-3 p-4 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-auto">
          {courses.map((course) => (

            <div
              key={course.courseId}
              className="h-[330px] w-[336px] rounded-lg bg-slate-100 flex flex-col overflow-hidden "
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

        {!loading && courses.length === 0 && (
          <p className="text-center text-gray-500 mt-6">No courses found.</p>
        )}

        {/* Pagination */}
        <div className="flex justify-center items-center mt-8 gap-4">
          <Button
            disabled={pageNumber === 1}
            onClick={() => fetchCourses(pageNumber - 1)}
          >
            Previous
          </Button>

          <span className="text-sm text-gray-700">
            Page {pageNumber} of {totalPages || 1} ({totalCourses} records)
          </span>

          <Button
            disabled={pageNumber === totalPages || totalPages === 0}
            onClick={() => fetchCourses(pageNumber + 1)}
          >
            Next
          </Button>
        </div>
      </div>

      <div className="mt-10 text-center text-gray-600">
        Footer section
      </div>
    </div>
  );
};

export default Allcourses;