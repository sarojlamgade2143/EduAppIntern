import axios from 'axios';
import { useState } from 'react';
import { API_CONFIG } from '@/config/config';
import { useNavigate } from 'react-router-dom';
import { Menubar } from "@/components/ui/menubar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SearchIcon from "@/image/Search.png";

function Search() {
    const [courses, setCourses] = useState([]);
    const [query, setKeyword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();

        if (!query.trim()) {
            setError("Please enter a letter to search");
            setCourses([]);
            return;
        }

        setError("");
        axios.get(`${API_CONFIG.BASE_URL}/api/Course/SearchCourse?keyword=${query}`)
            .then(response => setCourses(response.data))
            .catch(error => console.error('Error data not found:', error));
        setError('An error occurred while fetching data.');
    };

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
                <form className="mt-6" onSubmit={handleSearch}>
                    <div className="relative">
                        <img
                            src={SearchIcon}
                            alt="Search"
                            className="w-[20px] h-[20px] absolute left-3 top-1/2 -translate-y-1/2"
                        />
                        {/* <Input
                            className="w-[635px] mx-auto pl-10 text-black bg-white"
                            type="text"
                            placeholder="Search for courses..."
                            value={query}
                            onChange={(e) => setKeyword(e.target.value)}
                        /> */}
                        <Input
                         className="w-[635px] mx-auto pl-10 text-black bg-white"
                    type="text"
                    placeholder="search Course...."
                    onChange={(e) => setKeyword(e.target.value)} />
                <Button type="submit">Search</Button>
                        {/* <Button onClick={() => navigate("/Search")}>Search</Button> */}
                    </div>
                </form>
            </div>
            {/* <h1>Search</h1> */}
            {/* <form onSubmit={handleSearch}>
                <Input
                    type="text"
                    placeholder="search Course...."
                    onChange={(e) => setKeyword(e.target.value)} />
                <Button type="submit">Search</Button>
            </form> */}
            <ul>
                {courses.map((course) => (
                    <li>
                        Name:{course.title} Code:{course.courseCode}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Search;