import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        if(!email || !password){
            setError("All fields required");
            return;
        }

        if (email === "admin@gmail.com" && password === "123456") {
            localStorage.setItem("token", "1234567890")
            navigate("/dashboard");
        } else {
            setError("Invalid Credentials");
        }
    }

    return (
        <div className="container mt-5">
            <h2>Login</h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleLogin} >
                <input type="email" className="form-control mb-3" placeholder="email" onChange={(e) => setEmail(e.target.value)} />
                <input type="password" className="form-control mb-3" placeholder="password" onChange={(e) => setPassword(e.target.value)} />
                <button className="btn btn-primary">Login</button>
            </form>
        </div>
    )
}

export default Login;