import { useEffect, useState } from "react";
import api from "../services/api";

function Principals() {

    const [principals,
        setPrincipals] =
        useState([]);

    const [username,
        setUsername] =
        useState("");

    const [password,
        setPassword] =
        useState("");

    useEffect(() => {

        loadPrincipals();

    }, []);

    const loadPrincipals =
        async () => {

        const response =
            await api.get(
                "/principals"
            );

        setPrincipals(
            response.data
        );
    };

    const addPrincipal =
        async () => {

        await api.post(
            "/principals",
            {
                username,
                password
            }
        );

        setUsername("");
        setPassword("");

        loadPrincipals();
    };

    const deletePrincipal =
        async (id) => {

        await api.delete(
            `/principals/${id}`
        );

        loadPrincipals();
    };

    return (

        <div>

            <h1
                className="page-title"
            >
                Principal Management
            </h1>

            <div
                className="card"
                style={{
                    marginBottom:"30px"
                }}
            >

                <h2>
                    Add Principal
                </h2>

                <br/>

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
                    className="login-input"
                    type="password"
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
                    onClick={
                        addPrincipal
                    }
                >
                    Add Principal
                </button>

            </div>

            <div
                className="card"
            >

                <h2>
                    Principals List
                </h2>

                <br/>

                <table>

                    <thead>

                    <tr>

                        <th>ID</th>

                        <th>Username</th>

                        <th>Action</th>

                    </tr>

                    </thead>

                    <tbody>

                    {
                        principals.map(
                            principal => (

                            <tr
                                key={
                                    principal.id
                                }
                            >

                                <td>
                                    {
                                        principal.id
                                    }
                                </td>

                                <td>
                                    {
                                        principal.username
                                    }
                                </td>

                                <td>

                                    <button
                                        style={{
                                            background:"#ef4444",
                                            color:"white",
                                            border:"none",
                                            padding:"8px 12px",
                                            borderRadius:"8px"
                                        }}
                                        onClick={() =>
                                            deletePrincipal(
                                                principal.id
                                            )
                                        }
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))
                    }

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Principals;