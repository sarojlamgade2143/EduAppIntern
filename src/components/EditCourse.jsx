// Edit.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input"
import{API_CONFIG} from "../config/config";

function EditCourse() {
  const { id } = useParams(); // Get course ID from route
  const navigate = useNavigate();
  const [Title, setTitle] = useState("");
  const [CourseCode, setCourseCode] = useState("");
  const [price, setPrice] = useState("");
  const [AuthorName, setAuthorName] = useState("");
  const [selectedProgramId, setSelectedProgramId] = useState("");
  const [selectedProgramTitle, setSelectedProgramTitle] = useState("");
  const [programs, setPrograms] = useState([]);
  const [photoUrl, setphotoUrl] = useState();
  const [isPhotoUploaded, setIsPhotoUploaded] = useState(false);
  const[ImageUrl, setImageUrl] = useState("")
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

   const handleFileChange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await axios.post(
      `${API_CONFIG.BASE_URL}/api/photo/UploadPhoto`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    // Backend might return url, path, fileName, etc.
    const uploadedUrl =
      res.data.url || res.data.ImageUrl || res.data.path || res.data.fileName || "";
      console.log("Saved photoUrl:", uploadedUrl);

    setphotoUrl(uploadedUrl);       // Save uploaded URL
    setIsPhotoUploaded(true);       // Mark as uploaded
  } catch (err) {
    console.error("Image upload failed:", err);
    alert("Failed to upload image");
  }
};

  // Fetch course data for editing
  useEffect(() => {
    axios
      .get(`${API_CONFIG.BASE_URL}/api/Course/GetCourseById?id=${id}`)
      .then((res) => {
        setTitle(res.data.title)
        setCourseCode(res.data.courseCode)
        setSelectedProgramId(res.data.programId.toString())
        setPrice(res.data.price)
        setAuthorName(res.data.authorName)
        setSelectedProgramTitle(res.data.programTitle)
        setphotoUrl(res.data.ImageUrl)
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load course data");
        setLoading(false);
      });
  }, [id]);
  useEffect(() => {
    axios
      .get(`${API_CONFIG.BASE_URL}/api/AcademicProgram/AllAcademicProgram`)
      .then((res) => {
        setPrograms(res.data.programs || res.data);
      })
      .catch((err) => console.error(err));
  }, []);
  // Handle update
  const handleUpdate = (e) => {
    e.preventDefault();
    const payload = {
      Id: parseInt(id),
      Title: Title,
      CourseCode: CourseCode,
      Price: parseFloat(price),
      AuthorName: AuthorName,
      ProgramTitle: selectedProgramTitle,
      ImageUrl: photoUrl,
      ProgramId: parseInt(selectedProgramId)
    };
    //console.log("Sending:", payload);
    axios
      .post(`${API_CONFIG.BASE_URL}/api/Course/CreateUpdateCourse`, payload)
      .then(() => {
        alert("Course updated successfully");
        navigate("/courses"); // Go back to courses list
      })
      .catch((err) => {
        console.error(err);
        alert("Update failed");
      });
  };

  if (loading) return <p>Loading course...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>Edit Course</h2>
      <form onSubmit={handleUpdate}>
        <div>
          <label>Course Name:</label>
          <input
            type="text"
            name="Name"
            value={Title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Course Code:</label>
          <input
            type="text"
            name="courseCode"
            value={CourseCode}
            onChange={(e) => setCourseCode(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Price:</label>
          <input
            type="Number"
            name="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <div>
          <label>AuthorName:</label>
          <input
            type="text"
            name="authorName"
            value={AuthorName}
            onChange={(e) => setAuthorName(e.target.value)}
            required
          />
        </div>
        <Field className="flex items-center text-center gap-2">
          <FieldLabel htmlFor="AddPhoto">
            Choose Photo:
          </FieldLabel>
          {isPhotoUploaded ? <>
            <img src={photoUrl} 
            className="w-40 h-40 object-cover rounded-md border"/>

          </> :
            <Input
              className="w-[230px] border-2"
              type="file"
              id="AddPhoto"
              // onChange={handleFileChange}
              onChange={handleFileChange}
              accept="image/*"
            />}
        </Field>

        <div>
          <label htmlFor="selectProgram">Select Program</label>

          <select
            id="selectProgram"
            value={selectedProgramId}
            onChange={(e) => {
              const selectedIndex = e.target.selectedIndex;

              setSelectedProgramId(String(e.target.value));
              setSelectedProgramTitle(
                e.target.options[selectedIndex]?.text || ""
              );
            }}
            required
          >
            <option value="">-- Select Program --</option>

            {programs.map((p) => (
              <option key={p.programId} value={p.programId}>
                {p.title}
              </option>
            ))}
          </select>
        </div>
        <Button type="submit">Update Course</Button>
      </form>
    </div>
  );
}

export default EditCourse;