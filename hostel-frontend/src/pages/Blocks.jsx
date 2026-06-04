import { useEffect, useState } from "react";
import api from "../services/api";

function Blocks() {

    const [blocks, setBlocks] =
        useState([]);

    const [blockName,
        setBlockName] =
        useState("");

    const [search,
        setSearch] =
        useState("");

    useEffect(() => {

        loadBlocks();

    }, []);

    const loadBlocks =
        async () => {

            const response =
                await api.get("/blocks");

            setBlocks(
                response.data
            );
        };

    const addBlock =
        async () => {

            if (!blockName.trim()) {
                alert("Enter block name");
                return;
            }

            await api.post(
                "/blocks",
                {
                    blockName
                }
            );

            setBlockName("");

            loadBlocks();
        };

    const deleteBlock =
        async (id) => {

            if (
                !window.confirm(
                    "Delete this block?"
                )
            ) return;

            await api.delete(
                `/blocks/${id}`
            );

            loadBlocks();
        };

    const filteredBlocks =
        blocks.filter(block =>
            block.blockName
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
                Block Management
            </h1>

            {/* ADD BLOCK CARD */}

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
                    Add New Block
                </h2>

                <div
                    style={{
                        display: "flex",
                        gap: "15px",
                        flexWrap: "wrap"
                    }}
                >

                    <input
                        value={blockName}
                        placeholder="Block Name"
                        onChange={(e) =>
                            setBlockName(
                                e.target.value
                            )
                        }
                        style={{
                            flex: 1,
                            minWidth: "250px",
                            padding: "12px",
                            border:
                                "1px solid #d1d5db",
                            borderRadius:
                                "10px"
                        }}
                    />

                    <button
                        className="primary-btn"
                        onClick={addBlock}
                    >
                        Add Block
                    </button>

                </div>

            </div>

            {/* BLOCKS TABLE */}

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
                        Blocks List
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
                            padding: "10px",
                            border:
                                "1px solid #d1d5db",
                            borderRadius:
                                "10px",
                            width: "250px"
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
                                Block Name
                            </th>

                            <th style={thStyle}>
                                Action
                            </th>

                        </tr>

                        </thead>

                        <tbody>

                        {
                            filteredBlocks.map(
                                block => (

                                <tr
                                    key={block.id}
                                >

                                    <td style={tdStyle}>
                                        {block.id}
                                    </td>

                                    <td style={tdStyle}>
                                        {
                                            block.blockName
                                        }
                                    </td>

                                    <td style={tdStyle}>

                                        <button
                                            onClick={() =>
                                                deleteBlock(
                                                    block.id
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

export default Blocks;