import React, { useEffect, useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const AllClassesWithUsers = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
   setLoading(true);
    try {
      const response = await server_request(REQUEST_TYPE.GET, "/userClasses/get-all");
      setData(Array.isArray(response.data) ? response.data : []);
      setError("");
    } catch {
      setError("Failed to load classes with users");
    }
    setLoading(false);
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
    <div style={{ maxWidth: 1000, margin: "40px auto" }}>
      <h2>All Classes with Users</h2>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}
      {!loading && !error && (
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={thStyle}>Assignment ID</th>
              <th style={thStyle}>Class ID</th>
              <th style={thStyle}>Class Name</th>
              <th style={thStyle}>Class Description</th>
              <th style={thStyle}>User ID</th>
              <th style={thStyle}>First Name</th>
              <th style={thStyle}>Last Name</th>
              <th style={thStyle}>User Type</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={8} style={{ textAlign: "center" }}>
                  No data found.
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.id}>
                  <td style={tdStyle}>{item.id}</td>
                  <td style={tdStyle}>{item.clazz.classId}</td>
                  <td style={tdStyle}>{item.clazz.name}</td>
                  <td style={tdStyle}>{item.clazz.description}</td>
                  <td style={tdStyle}>{item.user.userId}</td>
                  <td style={tdStyle}>{item.user.firstname}</td>
                  <td style={tdStyle}>{item.user.lastname}</td>
                  <td style={tdStyle}>{item.user.userType}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AllClassesWithUsers;
