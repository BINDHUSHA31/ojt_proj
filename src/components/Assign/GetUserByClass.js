import React, { useState, useEffect } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const GetUserByClass = () => {
  const [classId, setClassId] = useState("");
  const [users, setUsers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingClasses, setLoadingClasses] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    setLoadingClasses(true);
    try {
      const response = await server_request(REQUEST_TYPE.GET, "/class");
      setClasses(Array.isArray(response.data) ? response.data : []);
      setError("");
    } catch {
      setError("Failed to fetch classes");
    }
    setLoadingClasses(false);
  };

  const fetchUsers = async () => {
    if (!classId.trim()) {
      setError("Enter Class ID");
      setUsers([]);
      return;
    }
    setLoadingUsers(true);
    setError("");
    setUsers([]);
    try {
      const response = await server_request(REQUEST_TYPE.GET, `/userClasses/class/${classId}/users`);
      const fetchedUsers = Array.isArray(response.data) ? response.data : [];
      if (fetchedUsers.length === 0) {
        setError("No users assigned to this class.");
      }
      setUsers(fetchedUsers);
    } catch {
      setError("Failed to fetch users");
    }
    setLoadingUsers(false);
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
      <h2>Get Users By Class</h2>
      <input
        type="text"
        value={classId}
        onChange={(e) => setClassId(e.target.value)}
        placeholder="Enter Class ID"
        style={{ padding: "8px", width: "200px", marginRight: "8px" }}
      />
      <button onClick={fetchUsers} style={{ padding: "8px 16px" }}>
        Get Users
      </button>

      {loadingUsers && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {users.length > 0 && (
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "24px" }}>
          <thead>
            <tr>
              <th style={thStyle}>User ID</th>
              <th style={thStyle}>First Name</th>
              <th style={thStyle}>Last Name</th>
              <th style={thStyle}>User Type</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.userId}>
                <td style={tdStyle}>{user.userId}</td>
                <td style={tdStyle}>{user.firstname}</td>
                <td style={tdStyle}>{user.lastname}</td>
                <td style={tdStyle}>{user.userType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h3 style={{ marginTop: "40px" }}>{loadingClasses ? "Loading classes..." : "Available Classes"}</h3>
      {!loadingClasses && classes.length > 0 && (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={thStyle}>Class ID</th>
              <th style={thStyle}>Class Name</th>
              {/* <th style={thStyle}>Description</th> */}
            </tr>
          </thead>
          <tbody>
            {classes.map((cls) => (
              <tr key={cls.classId}>
                <td style={tdStyle}>{cls.classId}</td>
                <td style={tdStyle}>{cls.name}</td>
                {/* <td style={tdStyle}>{cls.description}</td> */}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default GetUserByClass;
