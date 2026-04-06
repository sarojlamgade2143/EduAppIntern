import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button";
import { API_CONFIG } from "@/config/config";

function RegisterUser() {
    const navigate = useNavigate();

    // State for form fields
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Optional: loading and error states
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // useEffect(() => {
    //     if (fetchTrigger) fetchCourses(1);
    //   }, [fetchTrigger]);

    const handleRegister = (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        axios.post(`${API_CONFIG.BASE_URL}/api/auth/userregisterupdate`, {
            UserName: username,
            Email: email,
            Password: password
        }).then((response) => {
            alert("User registered successfully!");
            navigate("/Login");
        })
            .catch((err) => {
                if (err.response && err.response.data) {
                    setError(err.response.data);
                } else {
                    setError("Registration failed. Please try again.");
                }
            })
            .finally(() => {
                setLoading(false);
            });
    }

    return (
        <div className="items-center flex justify-center bg-[#8B9DC3] w-full h-[573px]">
            <div className="flex flex-row w-[611px] h-[473px] ">
                <div className="bg-[#2E3E77] w-[220px] h-[474px] flex flex-col justify-between p-4 rounded-l-2xl">
                    <h1 className="text-[24px] text-[white] font-bold flex justify-center">EduApp</h1>
                    <h2 className="text-[white] text-[12px] text-center">Join thousands of students achieving their goals</h2>
                    <h3 className="text-white text-[10px] text-center justify-end">© 2026 EduApp. All rights reserved</h3>
                </div>
                <div className="  bg-[#ECECEC] h-[474px] w-[420px] rounded-r-2xl">
                    <h1 className=" flex items-center justify-center text-[#2E5077] text-[32px] font-bold font-[Poppins] items-center justify-center">Create Account</h1>
                    <form onSubmit={handleRegister}
                        className="flex-col gap-4 flex items-center justify-center  ml-[20px]">
                        <Field>
                            <FieldLabel htmlFor="username" className="text-[26px] text-[#484848] font-[Poppins]">Name</FieldLabel>
                            <Input
                                id="username"
                                type="text"
                                placeholder="Full Name"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className=" h-[49px] border-2 border-gray-400 rounded-md px-4 py-2 text-[26px] focus:outline-none focus:border-blue-500"
                            />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="email" className="text-[26px] text-[#484848] font-[Poppins]">Email</FieldLabel>
                            <Input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-[226px] h-[49px] border-2 border-gray-400 rounded-md px-4 py-2 text-[26px] focus:outline-none focus:border-blue-500"
                            />
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="password" className="text-[26px] text-[#484848] font-[Poppins]">Password</FieldLabel>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-[226px] h-[49px] border-2 border-gray-400 rounded-md px-4 py-2 text-[26px] focus:outline-none focus:border-blue-500"
                            />

                        </Field>

                        {error && <p className="text-red-600 text-sm">{error}</p>}
                        <Button type="submit" variant="default" className="w-[226px] h-[49px] bg-[#2E5077] text-white hover:bg-[#2E3E77]">Sign Up</Button>
                    </form>
                    <div className="text-sm mt-2">
                            Already have an account?{" "}
                            <span
                                className="text-blue-500 cursor-pointer"
                                onClick={() => navigate("/login")}
                            >
                                Login
                            </span>
                        </div>
                </div>
            </div>
        </div>
    );
}

export default RegisterUser;