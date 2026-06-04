import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [role, setRole] =
        useState("PRINCIPAL");

    const [username, setUsername] =
        useState("");

    const [password, setPassword] =
        useState("");

    const login = async () => {

        try {

            const response =
                await api.post(
                    "/auth/login",
                    {
                        username,
                        password
                    }
                );

            console.log(
                "Login Response:",
                response.data
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "role",
                response.data.role
            );

            navigate("/dashboard");

        } catch (error) {

            alert(
                "Invalid Username or Password"
            );

            console.log(error);
        }
    };

    return (

        <div className="login-page">

            <h1 className="login-title">
                Hostel Management System
            </h1>

            <div className="login-container">

                {/* HEAD OF CAMPUS */}

                <div
                    className="login-card"
                    onClick={() =>
                        setRole("HEAD")
                    }
                    style={{
                        border:
                            role === "HEAD"
                                ? "3px solid #2563eb"
                                : "3px solid transparent"
                    }}
                >

                    <h2
                        style={{
                            color:"#2563eb"
                        }}
                    >
                        🏢 Head Of Campus
                    </h2>

                    <p>
                        Manage Campus Operations
                    </p>

                </div>

                {/* PRINCIPAL */}

                <div
                    className="login-card"
                    onClick={() =>
                        setRole(
                            "PRINCIPAL"
                        )
                    }
                    style={{
                        border:
                            role ===
                            "PRINCIPAL"
                                ? "3px solid #10b981"
                                : "3px solid transparent"
                    }}
                >

                    <h2
                        style={{
                            color:"#10b981"
                        }}
                    >
                        🎓 Principal
                    </h2>

                    <p>
                        Manage Blocks,
                        Floors,
                        Rooms &
                        Students
                    </p>

                </div>

                {/* WARDEN */}

                <div
                    className="login-card"
                    onClick={() =>
                        setRole("WARDEN")
                    }
                    style={{
                        border:
                            role ===
                            "WARDEN"
                                ? "3px solid #7c3aed"
                                : "3px solid transparent"
                    }}
                >

                    <h2
                        style={{
                            color:"#7c3aed"
                        }}
                    >
                        🛡️ Warden
                    </h2>

                    <p>
                        Manage Student
                        Allocation &
                        Occupancy
                    </p>

                </div>

            </div>

            {/* LOGIN FORM */}

            <div
                style={{
                    display:"flex",
                    justifyContent:
                        "center",
                    marginTop:"40px"
                }}
            >

                <div
                    className="login-card"
                    style={{
                        width:"450px"
                    }}
                >

                    <h2
                        style={{
                            textAlign:"center",
                            marginBottom:"20px"
                        }}
                    >
                        Login As {role}
                    </h2>

                    <input
                        className="login-input"
                        placeholder="Username"
                        value={username}
                        onChange={(e)=>
                            setUsername(
                                e.target.value
                            )
                        }
                    />

                    <input
                        type="password"
                        className="login-input"
                        placeholder="Password"
                        value={password}
                        onChange={(e)=>
                            setPassword(
                                e.target.value
                            )
                        }
                    />

                    <button
                        className="primary-btn"
                        style={{
                            width:"100%"
                        }}
                        onClick={login}
                    >
                        Login
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Login;