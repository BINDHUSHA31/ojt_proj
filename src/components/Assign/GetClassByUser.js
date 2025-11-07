import React, { useState, useEffect } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const GetClassByUser = () => {
  const [userId, setUserId] = useState("");
  const [classes, setClasses] = useState([]);
  const [users, setUsers] = useState([]);
  const [loadingClasses, setLoadingClasses] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const response = await server_request(REQUEST_TYPE.GET, "/user");
      setUsers(Array.isArray(response.data) ? response.data : []);
      setError("");
    } catch {
      setError("Failed to fetch users");
    }
    setLoadingUsers(false);
  };

  const fetchClasses = async () => {
    if (!userId.trim()) {
      setError("Enter User ID");
      setClasses([]);
      return;
    }
    setLoadingClasses(true);
    setError("");
    setClasses([]);
    try {
      const response = await server_request(REQUEST_TYPE.GET, `/userClasses/user/${userId}/classes`);
      const fetchedClasses = Array.isArray(response.data) ? response.data : [];
      if (fetchedClasses.length === 0) {
        setError("No classes assigned to this user.");
      }
      setClasses(fetchedClasses);
    } catch {
      setError("Failed to fetch classes");
    }
    setLoadingClasses(false);
  };

  const thStyle = {
    border: "1px solid #ddd",
    padding: "10px",
    backgroundColor: "#1976d2",
    color: "white",
    textAlign: "center",
  };

  const tdStyle = {
    border: "1px solid #ddd",
    padding: "8px",
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto" }}>
      <h2>Get Classes By User</h2>
      <input
        type="text"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        placeholder="Enter User ID"
        style={{ padding: "8px", width: "200px", marginRight: "8px" }}
      />
      <button onClick={fetchClasses} style={{ padding: "8px 16px" }}>
        Get Classes
      </button>

      {loadingClasses && <p>Loading classes...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {classes.length > 0 && (
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "24px" }}>
          <thead>
            <tr>
              <th style={thStyle}>Class ID</th>
              <th style={thStyle}>Class Name</th>
              <th style={thStyle}>Description</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((cls) => (
              <tr key={cls.classId}>
                <td style={tdStyle}>{cls.classId}</td>
                <td style={tdStyle}>{cls.name}</td>
                <td style={tdStyle}>{cls.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h3 style={{ marginTop: "40px" }}>{loadingUsers ? "Loading users..." : "Available Users"}</h3>
      {!loadingUsers && users.length > 0 && (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={thStyle}>User ID</th>
              <th style={thStyle}>First Name</th>
              <th style={thStyle}>Last Name</th>
              {/* <th style={thStyle}>User Type</th> */}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.userId}>
                <td style={tdStyle}>{user.userId}</td>
                <td style={tdStyle}>{user.firstname}</td>
                <td style={tdStyle}>{user.lastname}</td>
                {/* <td style={tdStyle}>{user.userType}</td> */}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default GetClassByUser;
