import React, { useState, useEffect } from "react";
import axios from "axios";
import { Table, TableCell, TableHead, TableRow } from "./ui/table";
import { API_CONFIG } from "@/config/config";

function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get(`${API_CONFIG.BASE_URL}/api/auth/getalluser`)
            .then((response) => {
                setUsers(response.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError("Failed to load users.");
                setLoading(false);
            });
    }, []);
    return (
        <Table>
            <TableRow>
                <TableHead>S.N</TableHead>
                <TableHead >Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>               
            </TableRow>
            {users.map((user, index) => (
                <TableRow key={user.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{user.userName}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.role}</TableCell>
                </TableRow>
            ))}
        </Table>
    );
}
export default UserList;