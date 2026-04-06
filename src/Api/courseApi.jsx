// src/api/courseApi.js
import axios from "axios";

export const fetchCourses = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.get("https://localhost:7089/api/Course/GetCourse", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data; // return data instead of console.log
  } catch (err) {
    console.error(err.response?.status, err.response?.data);
    throw err; // throw error to handle it in component
  }
};