import React, { useEffect, useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";


const GetAllUsers = () => {
  const [users, setUsers] = useState([]);
  const [editUserId, setEditUserId] = useState(null);
  const [editForm, setEditForm] = useState({ firstname: "", lastname: "", userType: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await server_request(REQUEST_TYPE.GET, "/user");
      setUsers(Array.isArray(response.data) ? response.data : []);
      setError("");
    } catch {
      setError("Error fetching users.");
    }
    setLoading(false);
  };

  const handleEditClick = (user) => {
    setEditUserId(user.userId);
    setEditForm({
      firstname: user.firstname,
      lastname: user.lastname,
      userType: user.userType,
    });
  };

  const handleChange = e => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (userId) => {
    try {
      await server_request(REQUEST_TYPE.PUT, `/user/${userId}`, editForm);
      setEditUserId(null);
      await fetchUsers();
    } catch {
      setError("Update failed");
    }
  };

  const handleDelete = async (userId) => {
    try {
      await server_request(REQUEST_TYPE.DELETE, `/user/${userId}`);
      if (editUserId === userId) setEditUserId(null);
      await fetchUsers();
    } catch {
      setError("Delete failed");
    }
  };

  const thStyle = {
    border: "1px solid #ddd",
    padding: "10px",
    backgroundColor: "#1976d2", // blue header
    color: "white",
    textAlign: "center"
  };

  const tdStyle = {
    border: "1px solid #ddd",
    padding: "8px"
  };

  const btnUpdate = {
    backgroundColor: "#4caf50", // green
    color: "white",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px"
  };

  const btnSave = {
    backgroundColor: "#2196f3", // blue
    color: "white",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px",
    marginRight: "8px"
  };

  const btnCancel = {
    backgroundColor: "#9e9e9e", // grey
    color: "white",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px"
  };

  const btnDelete = {
    backgroundColor: "#f44336", // red
    color: "white",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px"
  };

  if (loading) return <div>Loading users...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  return (
    <div style={{ maxWidth: 700, margin: "40px auto" }}>
      <h2>All Users</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={thStyle}>User ID</th>
            <th style={thStyle}>First Name</th>
            <th style={thStyle}>Last Name</th>
            <th style={thStyle}>User Type</th>
            <th style={thStyle}>Update</th>
            <th style={thStyle}>Delete</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 && (
            <tr><td colSpan={6} style={{ textAlign: "center" }}>No users found.</td></tr>
          )}
          {users.map(user => (
            <tr key={user.userId}>
              <td style={tdStyle}>{user.userId}</td>
              <td style={tdStyle}>
                {editUserId === user.userId ? (
                  <input
                    name="firstname"
                    value={editForm.firstname}
                    onChange={handleChange}
                    style={{ width: "100%" }}
                  />
                ) : (
                  user.firstname
                )}
              </td>
              <td style={tdStyle}>
                {editUserId === user.userId ? (
                  <input
                    name="lastname"
                    value={editForm.lastname}
                    onChange={handleChange}
                    style={{ width: "100%" }}
                  />
                ) : (
                  user.lastname
                )}
              </td>
              <td style={tdStyle}>
                {editUserId === user.userId ? (
                  <input
                    name="userType"
                    value={editForm.userType}
                    onChange={handleChange}
                    style={{ width: "100%" }}
                  />
                ) : (
                  user.userType
                )}
              </td>
              <td style={{ ...tdStyle, textAlign: "center" }}>
                {editUserId === user.userId ? (
                  <>
                    <button onClick={() => handleUpdate(user.userId)} style={btnSave}>Save</button>
                    <button onClick={() => setEditUserId(null)} style={btnCancel}>Cancel</button>
                  </>
                ) : (
                  <button onClick={() => handleEditClick(user)} style={btnUpdate}>Update</button>
                )}
              </td>
              <td style={{ ...tdStyle, textAlign: "center" }}>
                <button onClick={() => handleDelete(user.userId)} style={btnDelete}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GetAllUsers;
