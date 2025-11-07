import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUsersByType } from "../../redux/actions/userActions";

const GetUserByType = () => {
  const dispatch = useDispatch();
  const { usersByType, loading, error } = useSelector((state) => state.users);

  const userTypes = ["Student", "Admin", "Teacher"];
  const [selectedType, setSelectedType] = useState("");

  const handleChange = (e) => {
    const type = e.target.value;
    setSelectedType(type);
    if (type) {
      dispatch(getUsersByType(type));
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", padding: 24 }}>
      <h2>Select User Type</h2>
      <select
        style={{ padding: 8, fontSize: 16, width: "100%", marginBottom: 20 }}
        value={selectedType}
        onChange={handleChange}
      >
        <option value="">-- Select User Type --</option>
        {userTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      {loading && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {usersByType.length > 0 && (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#4096ff", color: "white" }}>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>User ID</th>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>First Name</th>
              <th style={{ padding: 8, border: "1px solid #ddd" }}>Last Name</th>
            </tr>
          </thead>
          <tbody>
            {usersByType.map((user) => (
              <tr key={user.userId} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: 8 }}>{user.userId}</td>
                <td style={{ padding: 8 }}>{user.firstname}</td>
                <td style={{ padding: 8 }}>{user.lastname}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {!loading && selectedType && usersByType.length === 0 && (
        <p>No users found for type "{selectedType}".</p>
      )}
    </div>
  );
};

export default GetUserByType;
