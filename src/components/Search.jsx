import axios from 'axios';
import { useState } from 'react';

function Search() {
    const [courses, setCourses] = useState([]);
    const [query, setKeyword] = useState('');
    const [error, setError] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();

        if(!query.trim()){
            setError("Please enter a letter to search");
            setCourses([]);
            return;
        }

        setError("");
        axios.get(`https://localhost:7089/api/Course/SearchCourse?keyword=${query}`)
            .then(response => setCourses(response.data))
            .catch(error => console.error('Error data not found:', error));
            setError('An error occurred while fetching data.');
    };

    return (
        <div>
            <h1>Search</h1>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="search Course...."
                    onChange={(e) => setKeyword(e.target.value)} />
                <button type="submit">Search</button>
            </form>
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