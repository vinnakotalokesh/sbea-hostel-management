import { useEffect, useState } from "react";
import api from "../services/api";

import {
    FaUserGraduate,
    FaBuilding,
    FaLayerGroup,
    FaDoorOpen,
    FaBed,
    FaClipboardCheck,
    FaUserTie
} from "react-icons/fa";

function Dashboard() {

    const [dashboard, setDashboard] =
        useState({});

    const role =
        localStorage.getItem("role");

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const response =
                await api.get("/dashboard");

            setDashboard(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    const cards = [

        {
            title: "Students",
            value: dashboard.totalStudents || 0,
            icon: <FaUserGraduate />
        },

        {
            title: "Blocks",
            value: dashboard.totalBlocks || 0,
            icon: <FaBuilding />
        },

        {
            title: "Floors",
            value: dashboard.totalFloors || 0,
            icon: <FaLayerGroup />
        },

        {
            title: "Rooms",
            value: dashboard.totalRooms || 0,
            icon: <FaDoorOpen />
        },

        {
            title: "Beds",
            value: dashboard.totalBeds || 0,
            icon: <FaBed />
        },

        {
            title: "Allocations",
            value: dashboard.activeAllocations || 0,
            icon: <FaClipboardCheck />
        }

    ];

    return (

        <div>

            <h1
                className="page-title"
            >
                Hostel Dashboard
            </h1>

            {/* HEAD OF CAMPUS PANEL */}

            {
                role ===
                "HEAD_OF_CAMPUS" && (

                <div
                    className="card"
                    style={{
                        marginBottom:"25px",
                        background:
                            "linear-gradient(135deg,#2563eb,#7c3aed)",
                        color:"white"
                    }}
                >

                    <div
                        style={{
                            display:"flex",
                            alignItems:"center",
                            gap:"15px"
                        }}
                    >

                        <FaUserTie
                            size={40}
                        />

                        <div>

                            <h2>
                                Head Of Campus
                            </h2>

                            <p>
                                Manage Principals and
                                monitor hostel operations
                            </p>

                        </div>

                    </div>

                </div>

                )
            }

            {/* STATISTICS */}

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit,minmax(250px,1fr))",
                    gap: "20px",
                    marginBottom: "30px"
                }}
            >

                {
                    cards.map(
                        (card, index) => (

                        <div
                            key={index}
                            className="stat-card"
                        >

                            <div
                                style={{
                                    display:"flex",
                                    justifyContent:
                                        "space-between",
                                    alignItems:
                                        "center"
                                }}
                            >

                                <div
                                    style={{
                                        fontSize:"30px",
                                        color:"#2563eb"
                                    }}
                                >
                                    {card.icon}
                                </div>

                                <h1>
                                    {card.value}
                                </h1>

                            </div>

                            <h3
                                style={{
                                    marginTop:"15px"
                                }}
                            >
                                {card.title}
                            </h3>

                        </div>

                    ))
                }

            </div>

            {/* OCCUPANCY SUMMARY */}

            <div
                className="card"
            >

                <h2
                    style={{
                        marginBottom:"20px"
                    }}
                >
                    Occupancy Summary
                </h2>

                <div
                    style={{
                        display:"grid",
                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(220px,1fr))",
                        gap:"20px"
                    }}
                >

                    <div>

                        <h3>
                            Available Beds
                        </h3>

                        <p
                            style={{
                                fontSize:"28px",
                                fontWeight:"600",
                                color:"#16a34a"
                            }}
                        >
                            {
                                dashboard.availableBeds || 0
                            }
                        </p>

                    </div>

                    <div>

                        <h3>
                            Allocated Beds
                        </h3>

                        <p
                            style={{
                                fontSize:"28px",
                                fontWeight:"600",
                                color:"#dc2626"
                            }}
                        >
                            {
                                dashboard.allocatedBeds || 0
                            }
                        </p>

                    </div>

                    <div>

                        <h3>
                            Occupancy %
                        </h3>

                        <p
                            style={{
                                fontSize:"28px",
                                fontWeight:"600",
                                color:"#2563eb"
                            }}
                        >
                            {
                                dashboard
                                    .occupancyPercentage
                                    ?.toFixed(2)
                            }
                            %
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;