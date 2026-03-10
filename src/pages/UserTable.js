import React, { useEffect, useState } from "react";
import axios from 'axios';
import { fetchUsers } from "../services/api";

function UserTable() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const usersPerPage = 5;

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
            .then((res) => {
                console.log(res.data)
                setUsers(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }, []);

    const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()));

    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;

    const currentUsers = filteredUsers.slice(
        indexOfFirstUser,
        indexOfLastUser
    )

    const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

    if (loading) return <h3>Loading...</h3>

    return (
        <div className="container">
            <h3>Users List</h3>

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search user by name.."
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1)
                }
                }
            />

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {currentUsers.length > 0 ? (
                        currentUsers.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                            </tr>
                        ))
                    ) : (
                        <tr colSpan="5" className="text--center">
                            <td>No Users Found..</td>
                        </tr>
                    )}
                </tbody>
            </table>

            <div className="d-flex gap-2">
                {[...Array(totalPages)].map((_, index) => (
                    <button key={index}
                        className={`btn ${currentPage === index + 1
                            ? "btn-primary"
                            : "btn-outline-primary"
                            }`}
                        onClick={() => setCurrentPage(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}
            </div>
        </div >
    )
}

export default UserTable;