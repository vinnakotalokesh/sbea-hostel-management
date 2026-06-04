import { useEffect, useState } from "react";
import api from "../services/api";

function Wardens() {

    const [wardens, setWardens] =
        useState([]);

    const [username, setUsername] =
        useState("");

    const [password, setPassword] =
        useState("");

    useEffect(() => {

        loadWardens();

    }, []);

    const loadWardens =
        async () => {

        const response =
            await api.get("/wardens");

        setWardens(response.data);
    };

    const addWarden =
        async () => {

        await api.post(
            "/wardens",
            {
                username,
                password
            }
        );

        setUsername("");
        setPassword("");

        loadWardens();
    };

    const deleteWarden =
        async (id) => {

        await api.delete(
            `/wardens/${id}`
        );

        loadWardens();
    };

    return (

        <div>

            <h1 className="page-title">
                Warden Management
            </h1>

            <div
                className="card"
                style={{
                    marginBottom:"30px"
                }}
            >

                <h2>Add Warden</h2>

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
                    onClick={addWarden}
                >
                    Add Warden
                </button>

            </div>

            <div className="card">

                <h2>Wardens List</h2>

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
                        wardens.map(
                            warden => (

                            <tr
                                key={
                                    warden.id
                                }
                            >

                                <td>
                                    {
                                        warden.id
                                    }
                                </td>

                                <td>
                                    {
                                        warden.username
                                    }
                                </td>

                                <td>

                                    <button
                                        style={{
                                            background:"#ef4444",
                                            color:"white",
                                            border:"none",
                                            padding:"8px 14px",
                                            borderRadius:"8px"
                                        }}
                                        onClick={() =>
                                            deleteWarden(
                                                warden.id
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

export default Wardens;