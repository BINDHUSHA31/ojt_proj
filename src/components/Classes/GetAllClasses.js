import React, { useEffect, useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const GetAllClasses = () => {
  const [classes, setClasses] = useState([]);
  const [editClassId, setEditClassId] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", description: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    setLoading(true);
    try {
      const response = await server_request(REQUEST_TYPE.GET, "/class");
      setClasses(Array.isArray(response.data) ? response.data : []);
      setError("");
    } catch {
      setError("Error fetching classes.");
    }
    setLoading(false);
  };

  const handleEditClick = (cls) => {
    setEditClassId(cls.classId);
    setEditForm({
      name: cls.name,
      description: cls.description,
    });
  };

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (classId) => {
    try {
      await server_request(REQUEST_TYPE.PUT, `/class/${classId}`, editForm);
      setEditClassId(null);
      await fetchClasses();
    } catch {
      setError("Update failed");
    }
  };

  const handleDelete = async (classId) => {
    try {
      await server_request(REQUEST_TYPE.DELETE, `/class/${classId}`);
      if (editClassId === classId) setEditClassId(null);
      await fetchClasses();
    } catch {
      setError("Delete failed");
    }
  };

  const thStyle = {
    border: "1px solid #ddd",
    padding: "10px",
    backgroundColor: "#1976d2", // blue header
    color: "white",
    textAlign: "center",
  };

  const tdStyle = {
    border: "1px solid #ddd",
    padding: "8px",
  };

  const btnUpdate = {
    backgroundColor: "#4caf50", // green
    color: "white",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px",
  };

  const btnSave = {
    backgroundColor: "#2196f3", // blue
    color: "white",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px",
    marginRight: "8px",
  };

  const btnCancel = {
    backgroundColor: "#9e9e9e", // grey
    color: "white",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px",
  };

  const btnDelete = {
    backgroundColor: "#f44336", // red
    color: "white",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
    borderRadius: "4px",
  };

  if (loading) return <div>Loading classes...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  return (
    <div style={{ maxWidth: 700, margin: "40px auto" }}>
      <h2>All Classes</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={thStyle}>Class ID</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Description</th>
            <th style={thStyle}>Update</th>
            <th style={thStyle}>Delete</th>
          </tr>
        </thead>
        <tbody>
          {classes.length === 0 && (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>
                No classes found.
              </td>
            </tr>
          )}
          {classes.map((cls) => (
            <tr key={cls.classId}>
              <td style={tdStyle}>{cls.classId}</td>
              <td style={tdStyle}>
                {editClassId === cls.classId ? (
                  <input
                    name="name"
                    value={editForm.name}
                    onChange={handleChange}
                    style={{ width: "100%" }}
                  />
                ) : (
                  cls.name
                )}
              </td>
              <td style={tdStyle}>
                {editClassId === cls.classId ? (
                  <input
                    name="description"
                    value={editForm.description}
                    onChange={handleChange}
                    style={{ width: "100%" }}
                  />
                ) : (
                  cls.description
                )}
              </td>
              <td style={{ ...tdStyle, textAlign: "center" }}>
                {editClassId === cls.classId ? (
                  <>
                    <button onClick={() => handleUpdate(cls.classId)} style={btnSave}>
                      Save
                    </button>
                    <button
                      onClick={() => setEditClassId(null)}
                      style={btnCancel}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <button onClick={() => handleEditClick(cls)} style={btnUpdate}>
                    Update
                  </button>
                )}
              </td>
              <td style={{ ...tdStyle, textAlign: "center" }}>
                <button onClick={() => handleDelete(cls.classId)} style={btnDelete}>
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

export default GetAllClasses;
