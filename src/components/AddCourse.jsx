import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { API_CONFIG } from "@/config/config";

function AddCourse() {
  const [file, setFile] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const programId = location.state?.programId;
  const programTitle = location.state?.programTitle;

  // Form state (camelCase is standard)
  const [title, setTitle] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [programName, setProgramName] = useState(programTitle || "");
  const [price, setPrice] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [selectedProgramId, setSelectedProgramId] = useState(programId || "");
  const [programs, setPrograms] = useState([]);
  const [isPhotoUploaded, setisPhotoUploaded] = useState(false)
  const [photoUrl, setphotoUrl] = useState();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    if (selectedFile) {
      const uploadedUrl = await uploadPhoto(selectedFile);
      console.log("Final uploaded URL:", uploadedUrl);
    }
  };

  // Load all programs for dropdown
  useEffect(() => {
    axios
      .get(`${API_CONFIG.BASE_URL}/api/AcademicProgram/AllAcademicProgram`)
      .then((res) => {
        setPrograms(res.data.programs || res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  const uploadPhoto = async (File1) => {
    if (!File1) return "";
    console.log("Uploading file:", File1.name);
    const formData = new FormData();
    formData.append("file", File1);

    const res = await axios.post(
      `${API_CONFIG.BASE_URL}/api/photo/UploadPhoto`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    setisPhotoUploaded(true);
    console.log("Upload response:", res.data);
    const uploadedUrl =
      res.data.url ||
      res.data.photoUrl ||
      res.data.path ||
      res.data.fileName ||
      "";

    setisPhotoUploaded(true);
    setphotoUrl(uploadedUrl);

    console.log("Saved photoUrl:", uploadedUrl);

    return uploadedUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!title) {
      setError("Title is required");
      setLoading(false);
      return;
    }
    if (!authorName) {
      setError("Author Name is required");
      setLoading(false);
      return;
    }
    if (!selectedProgramId) {
      setError("Please select a program");
      setLoading(false);
      return;
    }

    const priceNumber = parseFloat(price);
    if (isNaN(priceNumber)) {
      setError("Price must be a number");
      setLoading(false);
      return;
    }


    // POST payload matches backend model
    const payload = {
      Id: 0,
      Title: title,
      CourseCode: courseCode || "",
      Price: priceNumber,
      AuthorName: authorName,
      ProgramId: parseInt(selectedProgramId),
      ImageUrl: photoUrl || "",
      ProgramTitle: programName || "" // important: send ProgramTitle
    };


    axios
      .post(`${API_CONFIG.BASE_URL}/api/Course/CreateUpdateCourse`, payload)
      .then(() => {
        alert("Course added successfully");
        navigate("/courses");
      })
      .catch((err) => {
        console.error(err);
        setError(
          err.response?.data?.message || "Failed to add course. Check console."
        );
      })
      .finally(() => setLoading(false));


  }

  return (
    <div>
      <h2>Add Course</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <Field>
          <FieldLabel htmlFor="title" className="flex items-center text-center gap-2">Course Name:
            <Input className="w-[230px] border-2"
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </FieldLabel>
        </Field>

        <Field>
          <FieldLabel htmlFor="courseCode" className="flex items-center text-center gap-2">Course Code:
            <Input className="w-[230px] border-2"
              type="text"
              id="courseCode"
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
            />
          </FieldLabel>
        </Field>

        <Field>
          <FieldLabel htmlFor="price" className="flex items-center text-center gap-2">Price:
            <Input className="w-[230px] border-2"
              type="number"
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </FieldLabel>
        </Field>

        <Field className="flex items-center text-center gap-2">
          <FieldLabel htmlFor="authorName" >
            AuthorName:
            <Input className="w-[230px] border-2"
              type="text"
              id="authorName"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              required
            />
          </FieldLabel>
        </Field>
        <Field className="flex items-center text-center gap-2">
          <FieldLabel htmlFor="AddPhoto">
            Choose Photo:
          </FieldLabel>
          {isPhotoUploaded ? <>
            <img src={photoUrl} />

          </> :
            <Input
              className="w-[230px] border-2"
              type="file"
              id="AddPhoto"
              onChange={handleFileChange}
              accept="image/*"
            />}
        </Field>

        <Field>
          <FieldLabel className="flex items-center gap-2 w-[190px]">
            Select Program
            <Select
              value={selectedProgramId}
              onValueChange={(value) => {
                setSelectedProgramId(value);

                const selectedProgram = programs.find(
                  (p) => p.programId.toString() === value
                );

                setProgramName(selectedProgram?.title || "");
              }}
            >
              <SelectTrigger className=" border-2">
                <SelectValue placeholder="-- Select Program --" />
              </SelectTrigger>

              <SelectContent>
                {programs.map((p) => (
                  <SelectItem key={p.programId} value={p.programId.toString()}>
                    {p.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FieldLabel>
        </Field>

        <Button type="submit">Submit</Button>
      </form>
    </div>
  );
}

export default AddCourse;