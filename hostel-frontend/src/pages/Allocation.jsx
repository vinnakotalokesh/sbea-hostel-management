import { useEffect, useState } from "react";
import api from "../services/api";

function Allocation() {

    const [students, setStudents] = useState([]);
    const [blocks, setBlocks] = useState([]);
    const [floors, setFloors] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [beds, setBeds] = useState([]);
    const [occupants, setOccupants] = useState([]);

    const [studentId, setStudentId] = useState("");
    const [blockId, setBlockId] = useState("");
    const [floorId, setFloorId] = useState("");
    const [roomId, setRoomId] = useState("");
    const [bedId, setBedId] = useState("");

    useEffect(() => {

        loadStudents();
        loadBlocks();
        loadFloors();

    }, []);

    const loadStudents = async () => {

        const response =
            await api.get("/students");

        setStudents(response.data);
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

    const loadRooms = async (floorId) => {

        const response =
            await api.get(
                `/rooms/by-floor/${floorId}`
            );

        setRooms(response.data);
    };

    const loadBeds = async (roomId) => {

        const response =
            await api.get(
                `/beds/by-room/${roomId}`
            );

        const availableBeds =
            response.data.filter(
                bed =>
                    bed.status ===
                    "AVAILABLE"
            );

        setBeds(availableBeds);
    };

    const loadOccupants = async (roomId) => {

        const response =
            await api.get(
                `/allocation/room/${roomId}`
            );

        setOccupants(response.data);
    };

    const handleFloorChange =
        async (id) => {

        setFloorId(id);

        await loadRooms(id);

        setRoomId("");
        setBedId("");

        setBeds([]);
        setOccupants([]);
    };

    const handleRoomChange =
        async (id) => {

        setRoomId(id);

        await loadBeds(id);

        await loadOccupants(id);
    };

    const allocateBed =
        async () => {

        if (
            !studentId ||
            !bedId
        ) {

            alert(
                "Select Student and Bed"
            );

            return;
        }

        await api.post(
            `/allocation?studentId=${studentId}&bedId=${bedId}`
        );

        alert(
            "Allocation Successful"
        );

        loadBeds(roomId);
        loadOccupants(roomId);
    };

    return (

        <div>

            <h1
                className="page-title"
            >
                Student Allocation
            </h1>

            {/* Allocation Form */}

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
                    Allocate Student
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
                        value={studentId}
                        onChange={(e) =>
                            setStudentId(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    >
                        <option value="">
                            Select Student
                        </option>

                        {
                            students.map(
                                student => (

                                <option
                                    key={student.id}
                                    value={student.id}
                                >
                                    {
                                        student.name
                                    }
                                </option>

                            ))
                        }
                    </select>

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
                            blocks.map(
                                block => (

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
                            handleFloorChange(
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
                                .map(
                                    floor => (

                                    <option
                                        key={floor.id}
                                        value={floor.id}
                                    >
                                        Floor
                                        {" "}
                                        {
                                            floor.floorNumber
                                        }
                                    </option>

                                ))
                        }
                    </select>

                    <select
                        value={roomId}
                        onChange={(e) =>
                            handleRoomChange(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    >
                        <option value="">
                            Select Room
                        </option>

                        {
                            rooms.map(
                                room => (

                                <option
                                    key={room.id}
                                    value={room.id}
                                >
                                    Room
                                    {" "}
                                    {
                                        room.roomNumber
                                    }
                                </option>

                            ))
                        }
                    </select>

                    <select
                        value={bedId}
                        onChange={(e) =>
                            setBedId(
                                e.target.value
                            )
                        }
                        style={inputStyle}
                    >
                        <option value="">
                            Select Bed
                        </option>

                        {
                            beds.map(
                                bed => (

                                <option
                                    key={bed.id}
                                    value={bed.id}
                                >
                                    {
                                        bed.bedNumber
                                    }
                                </option>

                            ))
                        }
                    </select>

                </div>

                <button
                    className="primary-btn"
                    onClick={allocateBed}
                    style={{
                        marginTop: "20px"
                    }}
                >
                    Allocate Bed
                </button>

            </div>

            {/* Occupants */}

            <div className="card">

                <h2
                    style={{
                        marginBottom: "20px"
                    }}
                >
                    Current Occupants
                </h2>

                {
                    occupants.length === 0
                    ? (
                        <p
                            style={{
                                color: "#64748b"
                            }}
                        >
                            No students allocated.
                        </p>
                    )
                    : (

                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "10px"
                            }}
                        >

                            {
                                occupants.map(
                                    occupant => (

                                    <span
                                        key={
                                            occupant.id
                                        }
                                        style={{
                                            background:
                                                "#2563eb",
                                            color:
                                                "white",
                                            padding:
                                                "10px 14px",
                                            borderRadius:
                                                "20px"
                                        }}
                                    >
                                        {
                                            occupant
                                                .student
                                                ?.name
                                        }
                                    </span>

                                ))
                            }

                        </div>
                    )
                }

            </div>

        </div>
    );
}

const inputStyle = {
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "10px",
    width: "100%"
};

export default Allocation;