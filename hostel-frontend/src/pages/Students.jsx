import { useEffect, useState } from "react";
import api from "../services/api";

function Students() {

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");

    const [name, setName] = useState("");
    const [course, setCourse] = useState("");
    const [year, setYear] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [gender, setGender] = useState("");
    const [parentPhone, setParentPhone] = useState("");

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = async () => {

        const response =
            await api.get("/students");

        setStudents(response.data);
    };

    const addStudent = async () => {

        await api.post("/students", {
            name,
            course,
            year,
            phone,
            email,
            gender,
            parentPhone,
            hostelRequired: true
        });

        setName("");
        setCourse("");
        setYear("");
        setPhone("");
        setEmail("");
        setGender("");
        setParentPhone("");

        loadStudents();
    };

    const deleteStudent = async (id) => {

        if (!window.confirm("Delete this student?"))
            return;

        await api.delete(`/students/${id}`);

        loadStudents();
    };

    const filteredStudents =
        students.filter(student =>
            student.name
                ?.toLowerCase()
                .includes(search.toLowerCase())
        );

    const inputStyle = {
        padding: "12px",
        border: "1px solid #d1d5db",
        borderRadius: "10px",
        fontSize: "14px",
        width: "100%"
    };

    return (

        <div>

            <h1
                className="page-title"
            >
                Student Management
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
                    Student Registration
                </h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit,minmax(250px,1fr))",
                        gap: "15px"
                    }}
                >

                    <input
                        style={inputStyle}
                        placeholder="Name"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                    />

                    <input
                        style={inputStyle}
                        placeholder="Course"
                        value={course}
                        onChange={(e) =>
                            setCourse(e.target.value)
                        }
                    />

                    <input
                        style={inputStyle}
                        placeholder="Year"
                        value={year}
                        onChange={(e) =>
                            setYear(e.target.value)
                        }
                    />

                    <input
                        style={inputStyle}
                        placeholder="Phone"
                        value={phone}
                        onChange={(e) =>
                            setPhone(e.target.value)
                        }
                    />

                    <input
                        style={inputStyle}
                        placeholder="Email"
                        value={email}
                        onChange={(e) =>
                            setEmail(e.target.value)
                        }
                    />

                    <input
                        style={inputStyle}
                        placeholder="Gender"
                        value={gender}
                        onChange={(e) =>
                            setGender(e.target.value)
                        }
                    />

                    <input
                        style={inputStyle}
                        placeholder="Parent Phone"
                        value={parentPhone}
                        onChange={(e) =>
                            setParentPhone(
                                e.target.value
                            )
                        }
                    />

                </div>

                <button
                    className="primary-btn"
                    onClick={addStudent}
                    style={{
                        marginTop: "20px"
                    }}
                >
                    Register Student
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
                        Students List
                    </h2>

                    <input
                        placeholder="Search student..."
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
                            borderRadius: "10px"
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
                            <th style={thStyle}>Name</th>
                            <th style={thStyle}>Course</th>
                            <th style={thStyle}>Year</th>
                            <th style={thStyle}>Phone</th>
                            <th style={thStyle}>Email</th>
                            <th style={thStyle}>Gender</th>
                            <th style={thStyle}>
                                Parent Phone
                            </th>
                            <th style={thStyle}>
                                Action
                            </th>
                        </tr>

                        </thead>

                        <tbody>

                        {
                            filteredStudents.map(
                                (student) => (

                                <tr
                                    key={student.id}
                                >

                                    <td style={tdStyle}>
                                        {student.id}
                                    </td>

                                    <td style={tdStyle}>
                                        {student.name}
                                    </td>

                                    <td style={tdStyle}>
                                        {student.course}
                                    </td>

                                    <td style={tdStyle}>
                                        {student.year}
                                    </td>

                                    <td style={tdStyle}>
                                        {student.phone}
                                    </td>

                                    <td style={tdStyle}>
                                        {student.email}
                                    </td>

                                    <td style={tdStyle}>
                                        {student.gender}
                                    </td>

                                    <td style={tdStyle}>
                                        {
                                            student.parentPhone
                                        }
                                    </td>

                                    <td style={tdStyle}>

                                        <button
                                            onClick={() =>
                                                deleteStudent(
                                                    student.id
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

export default Students;