import { Link } from "react-router-dom";

function Sidebar() {

    const role =
        localStorage.getItem("role");

    return (

        <div
            style={{
                width: "260px",
                minHeight: "100vh",
                background:
                    "linear-gradient(180deg,#2563eb,#7c3aed)",
                color: "white",
                padding: "25px"
            }}
        >

            <h1
                style={{
                    marginBottom: "40px"
                }}
            >
                🏨 Hostel
            </h1>

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px"
                }}
            >

                {/* DASHBOARD */}

                <Link
                    to="/dashboard"
                    style={{
                        color: "white"
                    }}
                >
                    📊 Dashboard
                </Link>

                {/* HEAD OF CAMPUS */}

                {
                    role ===
                    "HEAD_OF_CAMPUS" && (

                    <>
                        <Link
                            to="/principals"
                            style={{
                                color:"white"
                            }}
                        >
                            👨‍💼 Principals
                        </Link>
                    </>

                    )
                }

                {/* PRINCIPAL */}

                {
                    role ===
                    "PRINCIPAL" && (

                    <>

                        <Link
                            to="/blocks"
                            style={{
                                color:"white"
                            }}
                        >
                            🏢 Blocks
                        </Link>

                        <Link
                            to="/floors"
                            style={{
                                color:"white"
                            }}
                        >
                            🏬 Floors
                        </Link>

                        <Link
                            to="/rooms"
                            style={{
                                color:"white"
                            }}
                        >
                            🚪 Rooms
                        </Link>

                        <Link
                            to="/beds"
                            style={{
                                color:"white"
                            }}
                        >
                            🛏 Beds
                        </Link>

                        <Link
                            to="/students"
                            style={{
                                color:"white"
                            }}
                        >
                            🎓 Students
                        </Link>
                        <Link
    to="/wardens"
    style={{
        color:"white"
    }}
>
    👮 Wardens
</Link>

                    </>

                    )
                }

                {/* WARDEN */}

                {
                    role ===
                    "WARDEN" && (

                    <>

                        <Link
                            to="/students"
                            style={{
                                color:"white"
                            }}
                        >
                            🎓 Students
                        </Link>

                        <Link
                            to="/allocation"
                            style={{
                                color:"white"
                            }}
                        >
                            📋 Allocation
                        </Link>

                    </>

                    )
                }

            </div>

        </div>
    );
}

export default Sidebar;