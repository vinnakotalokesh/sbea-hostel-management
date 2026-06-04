import { useEffect, useState } from "react";
import api from "../services/api";

function Floors() {

    const [floors, setFloors] = useState([]);
    const [blocks, setBlocks] = useState([]);

    const [floorNumber, setFloorNumber] =
        useState("");

    const [blockId, setBlockId] =
        useState("");

    const [search, setSearch] =
        useState("");

    useEffect(() => {

        loadFloors();
        loadBlocks();

    }, []);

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

    const addFloor = async () => {

        if (!blockId || !floorNumber) {

            alert(
                "Please select block and floor number"
            );

            return;
        }

        await api.post("/floors", {

            floorNumber,

            block: {
                id: blockId
            }

        });

        setFloorNumber("");
        setBlockId("");

        loadFloors();
    };

    const deleteFloor = async (id) => {

        if (
            !window.confirm(
                "Delete this floor?"
            )
        ) return;

        await api.delete(
            `/floors/${id}`
        );

        loadFloors();
    };

    const filteredFloors =
        floors.filter(floor =>
            floor.block?.blockName
                ?.toLowerCase()
                .includes(
                    search.toLowerCase()
                )
        );

    return (

        <div>

            <h1
                className="page-title"
            >
                Floor Management
            </h1>

            {/* ADD FLOOR CARD */}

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
                    Add New Floor
                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(250px,1fr))",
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
                        style={{
                            padding: "12px",
                            border:
                                "1px solid #d1d5db",
                            borderRadius:
                                "10px"
                        }}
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

                    <input
                        type="number"
                        placeholder="Floor Number"
                        value={floorNumber}
                        onChange={(e) =>
                            setFloorNumber(
                                e.target.value
                            )
                        }
                        style={{
                            padding: "12px",
                            border:
                                "1px solid #d1d5db",
                            borderRadius:
                                "10px"
                        }}
                    />

                </div>

                <button
                    className="primary-btn"
                    onClick={addFloor}
                    style={{
                        marginTop: "20px"
                    }}
                >
                    Add Floor
                </button>

            </div>

            {/* TABLE */}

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
                        Floors List
                    </h2>

                    <input
                        placeholder="Search block..."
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
                                Floor Number
                            </th>

                            <th style={thStyle}>
                                Block
                            </th>

                            <th style={thStyle}>
                                Action
                            </th>

                        </tr>

                        </thead>

                        <tbody>

                        {
                            filteredFloors.map(
                                floor => (

                                <tr
                                    key={floor.id}
                                >

                                    <td style={tdStyle}>
                                        {floor.id}
                                    </td>

                                    <td style={tdStyle}>
                                        {
                                            floor.floorNumber
                                        }
                                    </td>

                                    <td style={tdStyle}>
                                        {
                                            floor.block
                                                ?.blockName
                                        }
                                    </td>

                                    <td style={tdStyle}>

                                        <button
                                            onClick={() =>
                                                deleteFloor(
                                                    floor.id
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

export default Floors;