import React from 'react';
import UserTable from "./UserTable";
import FormValidation from "./FormValidation";
import LogicTest from "./LogicTest";

function Dashboard() {
    const logout = () => {
        localStorage.removeItem("token");
        window.location.href = "/";
    };

    return (
        <div className="container mt-4">
            <button className="btn btn-danger mb-3" onClick={logout}>Logout</button>

            <UserTable />
            <hr />
            <FormValidation />
            <hr />
            <LogicTest />
        </div>
    )
}

export default Dashboard;