function Navbar() {

    const logout = () => {

        localStorage.clear();

        window.location.href = "/";
    };

    return (

        <div
            style={{
                background: "white",
                padding: "20px 30px",
                display: "flex",
                justifyContent:
                    "space-between",
                alignItems: "center",
                boxShadow:
                    "0 4px 15px rgba(0,0,0,0.08)"
            }}
        >

            <div>

                <h2>
                    Hostel Management System
                </h2>

                <p
                    style={{
                        color: "#64748b"
                    }}
                >
                    Manage hostel operations efficiently
                </p>

            </div>

            <button
                onClick={logout}
                className="primary-btn"
            >
                Logout
            </button>

        </div>

    );
}

export default Navbar;