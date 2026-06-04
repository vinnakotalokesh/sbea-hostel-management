import { useEffect, useState } from "react";
import api from "../services/api";

function Beds() {

    const [beds, setBeds] = useState([]);

    const [blocks, setBlocks] = useState([]);
    const [floors, setFloors] = useState([]);
    const [rooms, setRooms] = useState([]);

    const [blockId, setBlockId] = useState("");
    const [floorId, setFloorId] = useState("");
    const [roomId, setRoomId] = useState("");

    const [bedNumber, setBedNumber] = useState("");
    const [bedType, setBedType] = useState("");

    const [search, setSearch] = useState("");

    useEffect(() => {

        loadBeds();
        loadBlocks();
        loadFloors();
        loadRooms();

    }, []);

    const loadBeds = async () => {

        const response =
            await api.get("/beds");

        setBeds(response.data);
    };

    const loadBlocks = async () => {

        const response =
            await api.get("/blocks");

        setBlocks(response.data);
    };

    const loadFloors = async () => {

        const response =
            await api.get("/floors");

        setFloors(response.data);
    };

    const loadRooms = async () => {

        const response =
            await api.get("/rooms");

        setRooms(response.data);
    };

    const addBed = async () => {

        if (
            !blockId ||
            !floorId ||
            !roomId ||
            !bedNumber ||
            !bedType
        ) {

            alert("Fill all fields");
            return;
        }

        await api.post("/beds", {

            bedNumber,
            bedType,
            status: "AVAILABLE",

            room: {
                id: roomId
            }

        });

        setBlockId("");
        setFloorId("");
        setRoomId("");
        setBedNumber("");
        setBedType("");

        loadBeds();
    };

    const deleteBed = async (id) => {

        if (
            !window.confirm(
                "Delete this bed?"
            )
        ) return;

        await api.delete(`/beds/${id}`);

        loadBeds();
    };

    const filteredBeds =
        beds.filter(bed =>
            bed.bedNumber
                ?.toString()
                .toLowerCase()
                .includes(
                    search.toLowerCase()
                )
        );

    return (

        <div>

            <h1 className="page-title">
                Bed Management
            </h1>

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
                    Add New Bed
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
                                    {block.blockName}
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
                                        Floor {floor.floorNumber}
                                    </option>

                                ))
                        }

                    </select>

                    <select
                        value={roomId}
                        onChange={(e) =>
                            setRoomId(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    >
                        <option value="">
                            Select Room
                        </option>

                        {
                            rooms
                                .filter(
                                    room =>
                                        room.floor?.id ==
                                        floorId
                                )
                                .map(room => (

                                    <option
                                        key={room.id}
                                        value={room.id}
                                    >
                                        Room {room.roomNumber}
                                    </option>

                                ))
                        }

                    </select>

                    <input
                        placeholder="Bed Number"
                        value={bedNumber}
                        onChange={(e) =>
                            setBedNumber(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    />

                    {/* BED TYPE DROPDOWN */}

                    <select
                        value={bedType}
                        onChange={(e) =>
                            setBedType(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    >

                        <option value="">
                            Select Bed Type
                        </option>

                        <option value="SINGLE">
                            Single Bed
                        </option>

                        <option value="DOUBLE_DECKER">
                            Double Decker Bed
                        </option>

                    </select>

                </div>

                <button
                    className="primary-btn"
                    onClick={addBed}
                    style={{
                        marginTop: "20px"
                    }}
                >
                    Add Bed
                </button>

            </div>

            <div className="card">

                <div
                    style={{
                        display: "flex",
                        justifyContent:
                            "space-between",
                        marginBottom: "20px"
                    }}
                >

                    <h2>
                        Beds List
                    </h2>

                    <input
                        placeholder="Search bed..."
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

                            <th style={thStyle}>ID</th>
                            <th style={thStyle}>Bed</th>
                            <th style={thStyle}>Type</th>
                            <th style={thStyle}>Status</th>
                            <th style={thStyle}>Room</th>
                            <th style={thStyle}>Floor</th>
                            <th style={thStyle}>Block</th>
                            <th style={thStyle}>Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        {
                            filteredBeds.map(
                                bed => (

                                <tr key={bed.id}>

                                    <td style={tdStyle}>
                                        {bed.id}
                                    </td>

                                    <td style={tdStyle}>
                                        {bed.bedNumber}
                                    </td>

                                    <td style={tdStyle}>
                                        {
                                            bed.bedType === "DOUBLE_DECKER"
                                                ? "Double Decker Bed"
                                                : "Single Bed"
                                        }
                                    </td>

                                    <td style={tdStyle}>

                                        <span
                                            style={{
                                                background:
                                                    bed.status === "AVAILABLE"
                                                        ? "#22c55e"
                                                        : "#ef4444",
                                                color: "white",
                                                padding: "5px 10px",
                                                borderRadius: "20px",
                                                fontSize: "12px"
                                            }}
                                        >
                                            {bed.status}
                                        </span>

                                    </td>

                                    <td style={tdStyle}>
                                        {bed.room?.roomNumber}
                                    </td>

                                    <td style={tdStyle}>
                                        {bed.room?.floor?.floorNumber}
                                    </td>

                                    <td style={tdStyle}>
                                        {
                                            bed.room?.floor?.block?.blockName
                                        }
                                    </td>

                                    <td style={tdStyle}>

                                        <button
                                            onClick={() =>
                                                deleteBed(
                                                    bed.id
                                                )
                                            }
                                            style={{
                                                background: "#ef4444",
                                                color: "white",
                                                border: "none",
                                                padding: "8px 14px",
                                                borderRadius: "8px"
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
    borderBottom: "1px solid #e5e7eb"
};

const tdStyle = {
    padding: "12px",
    borderBottom: "1px solid #e5e7eb"
};

export default Beds;