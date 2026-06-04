import { useEffect, useState } from "react";
import api from "../services/api";

function Rooms() {

    const [rooms, setRooms] = useState([]);
    const [floors, setFloors] = useState([]);
    const [blocks, setBlocks] = useState([]);

    const [roomNumber, setRoomNumber] =
        useState("");

    const [roomType, setRoomType] =
        useState("");

    const [floorId, setFloorId] =
        useState("");

    const [blockId, setBlockId] =
        useState("");

    const [search, setSearch] =
        useState("");

    useEffect(() => {

        loadRooms();
        loadFloors();
        loadBlocks();

    }, []);

    const loadRooms = async () => {

        const response =
            await api.get("/rooms");

        setRooms(response.data);
    };

    const loadFloors = async () => {

        const response =
            await api.get("/floors");

        setFloors(response.data);
    };

    const loadBlocks = async () => {

        const response =
            await api.get("/blocks");

        setBlocks(response.data);
    };

    const addRoom = async () => {

        if (
            !blockId ||
            !floorId ||
            !roomNumber ||
            !roomType
        ) {

            alert(
                "Please fill all fields"
            );

            return;
        }

        await api.post("/rooms", {

            roomNumber,

            roomType,

            floor: {
                id: floorId
            }

        });

        setRoomNumber("");
        setRoomType("");
        setFloorId("");
        setBlockId("");

        loadRooms();
    };

    const deleteRoom = async (id) => {

        if (
            !window.confirm(
                "Delete this room?"
            )
        ) return;

        await api.delete(
            `/rooms/${id}`
        );

        loadRooms();
    };

    const filteredRooms =
        rooms.filter(room =>
            room.roomNumber
                ?.toString()
                .toLowerCase()
                .includes(
                    search.toLowerCase()
                )
        );

    return (

        <div>

            <h1
                className="page-title"
            >
                Room Management
            </h1>

            {/* FORM CARD */}

            <div
                className="card"
                style={{
                    marginBottom: "30px"
                }}
            >

                <h2
                    style={{
                        marginBottom: "20px"
                    }}
                >
                    Add New Room
                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(220px,1fr))",
                        gap: "15px"
                    }}
                >

                    <select
                        value={blockId}
                        onChange={(e) =>
                            setBlockId(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    >

                        <option value="">
                            Select Block
                        </option>

                        {
                            blocks.map(block => (

                                <option
                                    key={block.id}
                                    value={block.id}
                                >
                                    {
                                        block.blockName
                                    }
                                </option>

                            ))
                        }

                    </select>

                    <select
                        value={floorId}
                        onChange={(e) =>
                            setFloorId(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    >

                        <option value="">
                            Select Floor
                        </option>

                        {
                            floors
                                .filter(
                                    floor =>
                                        floor.block?.id ==
                                        blockId
                                )
                                .map(floor => (

                                    <option
                                        key={floor.id}
                                        value={floor.id}
                                    >
                                        {
                                            floor.block
                                                ?.blockName
                                        }
                                        {" - "}
                                        Floor
                                        {" "}
                                        {
                                            floor.floorNumber
                                        }
                                    </option>

                                ))
                        }

                    </select>

                    <input
                        placeholder="Room Number"
                        value={roomNumber}
                        onChange={(e) =>
                            setRoomNumber(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    />

                    {/* ROOM TYPE DROPDOWN */}

                    <select
                        value={roomType}
                        onChange={(e) =>
                            setRoomType(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    >

                        <option value="">
                            Select Room Type
                        </option>

                        <option value="AC">
                            AC
                        </option>

                        <option value="NON_AC">
                            Non AC
                        </option>

                    </select>

                </div>

                <button
                    className="primary-btn"
                    onClick={addRoom}
                    style={{
                        marginTop: "20px"
                    }}
                >
                    Add Room
                </button>

            </div>

            {/* TABLE CARD */}

            <div className="card">

                <div
                    style={{
                        display: "flex",
                        justifyContent:
                            "space-between",
                        alignItems: "center",
                        marginBottom: "20px"
                    }}
                >

                    <h2>
                        Rooms List
                    </h2>

                    <input
                        placeholder="Search room..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        style={{
                            width: "250px",
                            padding: "10px",
                            border:
                                "1px solid #d1d5db",
                            borderRadius:
                                "10px"
                        }}
                    />

                </div>

                <div
                    style={{
                        overflowX: "auto"
                    }}
                >

                    <table
                        style={{
                            width: "100%",
                            borderCollapse:
                                "collapse"
                        }}
                    >

                        <thead>

                        <tr
                            style={{
                                background:
                                    "#f1f5f9"
                            }}
                        >

                            <th style={thStyle}>
                                ID
                            </th>

                            <th style={thStyle}>
                                Room Number
                            </th>

                            <th style={thStyle}>
                                Room Type
                            </th>

                            <th style={thStyle}>
                                Block
                            </th>

                            <th style={thStyle}>
                                Floor
                            </th>

                            <th style={thStyle}>
                                Action
                            </th>

                        </tr>

                        </thead>

                        <tbody>

                        {
                            filteredRooms.map(
                                room => (

                                <tr
                                    key={room.id}
                                >

                                    <td style={tdStyle}>
                                        {room.id}
                                    </td>

                                    <td style={tdStyle}>
                                        {
                                            room.roomNumber
                                        }
                                    </td>

                                    <td style={tdStyle}>
                                        {
                                            room.roomType === "NON_AC"
                                                ? "Non AC"
                                                : room.roomType
                                        }
                                    </td>

                                    <td style={tdStyle}>
                                        {
                                            room.floor
                                                ?.block
                                                ?.blockName
                                        }
                                    </td>

                                    <td style={tdStyle}>
                                        {
                                            room.floor
                                                ?.floorNumber
                                        }
                                    </td>

                                    <td style={tdStyle}>

                                        <button
                                            onClick={() =>
                                                deleteRoom(
                                                    room.id
                                                )
                                            }
                                            style={{
                                                background:
                                                    "#ef4444",
                                                color:
                                                    "white",
                                                border:
                                                    "none",
                                                padding:
                                                    "8px 14px",
                                                borderRadius:
                                                    "8px"
                                            }}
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

        </div>
    );
}

const inputStyle = {
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "10px"
};

const thStyle = {
    padding: "12px",
    textAlign: "left",
    borderBottom:
        "1px solid #e5e7eb"
};

const tdStyle = {
    padding: "12px",
    borderBottom:
        "1px solid #e5e7eb"
};

export default Rooms;