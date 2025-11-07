import React, { useState, useEffect } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const RemoveUserFromClass = () => {
  const [users, setUsers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [userIdRemove, setUserIdRemove] = useState("");
  const [classIdRemove, setClassIdRemove] = useState("");
  const [message, setMessage] = useState("");
  const [loadingRemove, setLoadingRemove] = useState(false);

  useEffect(() => {
    fetchAllData();
  }, []);

  // Fetch users, classes, and assignments
  const fetchAllData = async () => {
    try {
      const [userRes, classRes, ucRes] = await Promise.all([
        server_request(REQUEST_TYPE.GET, "/user"),
        server_request(REQUEST_TYPE.GET, "/class"),
        server_request(REQUEST_TYPE.GET, "/userClasses/get-all"),
      ]);

      const usersData = Array.isArray(userRes.data) ? userRes.data : [];
      const classesData = Array.isArray(classRes.data) ? classRes.data : [];
      const userClassesData = Array.isArray(ucRes.data) ? ucRes.data : [];

      // Map assignments: userId → classId
      const userIdClassIdMap = {};
      userClassesData.forEach(({ user, clazz }) => {
        userIdClassIdMap[user.userId] = clazz.classId;
      });

      // Map classes by ID for class name lookup
      const classIdNameMap = {};
      classesData.forEach((cls) => {
        classIdNameMap[cls.classId] = cls.name;
      });

      // Add assigned class info into users
      const usersWithClass = usersData.map((user) => ({
        ...user,
        classId: userIdClassIdMap[user.userId] || null,
        className: userIdClassIdMap[user.userId] ? classIdNameMap[userIdClassIdMap[user.userId]] : null,
      }));

      setUsers(usersWithClass);
      setClasses(classesData);
      setMessage("");
    } catch {
      setMessage("Failed to load data");
    }
  };

  const handleRemove = async () => {
    if (!userIdRemove.trim() || !classIdRemove.trim()) {
      setMessage("Please enter both User ID and Class ID");
      return;
    }

    const userId = userIdRemove.trim();
    const classId = classIdRemove.trim();

    setLoadingRemove(true);
    setMessage("");

    try {
      await server_request(
        REQUEST_TYPE.DELETE,
        `/userClasses/remove?userId=${encodeURIComponent(userId)}&classId=${encodeURIComponent(classId)}`,
        null
      );
      setMessage("User removed from class successfully");
      setUserIdRemove("");
      setClassIdRemove("");
      fetchAllData();
    } catch (error) {
      console.error("Remove failed:", error);
      setMessage("Failed to remove user from class");
    }

    setLoadingRemove(false);
  };

  return (
    <div style={{ padding: 20, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      
      {/* Remove User from Class Form */}
      <div
        style={{
          maxWidth: 400,
          marginLeft: "auto",
          marginRight: "auto",
          padding: 20,
          borderRadius: 8,
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          backgroundColor: "#ffe0e0",
        }}
      >
        <h3 style={{ color: "#a94442", marginBottom: 20, textAlign: "center" }}>Remove User from Class by ID</h3>

        <div style={{ marginBottom: 15 }}>
          <label
            htmlFor="removeUserIdInput"
            style={{ display: "block", marginBottom: 6, fontWeight: 600, color: "#a94442" }}
          >
            User ID
          </label>
          <input
            id="removeUserIdInput"
            type="text"
            value={userIdRemove}
            onChange={(e) => setUserIdRemove(e.target.value)}
            placeholder="Enter User ID"
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 5,
              border: "1px solid #ccc",
              fontSize: "1rem",
              outline: "none",
            }}
          />
        </div>

        <div style={{ marginBottom: 25 }}>
          <label
            htmlFor="removeClassIdInput"
            style={{ display: "block", marginBottom: 6, fontWeight: 600, color: "#a94442" }}
          >
            Class ID
          </label>
          <input
            id="removeClassIdInput"
            type="text"
            value={classIdRemove}
            onChange={(e) => setClassIdRemove(e.target.value)}
            placeholder="Enter Class ID"
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 5,
              border: "1px solid #ccc",
              fontSize: "1rem",
              outline: "none",
            }}
          />
        </div>

        <button
          onClick={handleRemove}
          disabled={loadingRemove}
          style={{
            width: "100%",
            backgroundColor: "#a94442",
            color: "white",
            border: "none",
            padding: 12,
            fontSize: "1.1rem",
            borderRadius: 5,
            cursor: loadingRemove ? "not-allowed" : "pointer",
            fontWeight: 700,
            transition: "background-color 0.3s",
          }}
          onMouseOver={(e) => !loadingRemove && (e.currentTarget.style.backgroundColor = "#922b21")}
          onMouseOut={(e) => !loadingRemove && (e.currentTarget.style.backgroundColor = "#a94442")}
        >
          {loadingRemove ? "Removing..." : "Remove User from Class"}
        </button>
      </div>
      {message && (
        <p
          style={{
            textAlign: "center",
            fontWeight: 600,
            color: message.includes("Failed") || message.includes("not found") ? "red" : "green",
            marginBottom: 20,
          }}
        >
          {message}
        </p>
      )}
<h2 style={{ textAlign: "center", color: "#2a3f54", marginBottom: 20 }}>Users and Their Assigned Classes</h2>

      {/* Combined Users Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 40 }}>
        <thead>
          <tr style={{ backgroundColor: "#4096ff", color: "white" }}>
            <th style={{ padding: 8, border: "1px solid #ddd" }}>User ID</th>
            <th style={{ padding: 8, border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: 8, border: "1px solid #ddd" }}>User Type</th>
            <th style={{ padding: 8, border: "1px solid #ddd" }}>Assigned Class ID</th>
            <th style={{ padding: 8, border: "1px solid #ddd" }}>Assigned Class Name</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.userId} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: 8 }}>{user.userId}</td>
              <td style={{ padding: 8 }}>
                {user.firstname} {user.lastname}
              </td>
              <td style={{ padding: 8 }}>{user.userType}</td>
              <td style={{ padding: 8 }}>{user.classId || <em>None</em>}</td>
              <td style={{ padding: 8 }}>{user.className || <em>None</em>}</td>
            </tr>
          ))}
        </tbody>
      </table>

      
    </div>
  );
};

export default RemoveUserFromClass;
