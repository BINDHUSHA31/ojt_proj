import React, { useState, useEffect } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const AssignUserToClass = () => {
  const [users, setUsers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [userIdInput, setUserIdInput] = useState("");
  const [classIdInput, setClassIdInput] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAllData();
  }, []);

  // Fetch users, classes, and userClass assignments; merge class info into users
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

      // Map userId to assigned classId
      const userIdClassIdMap = {};
      userClassesData.forEach(({ user, clazz }) => {
        userIdClassIdMap[user.userId] = clazz.classId;
      });

      // Map classId to class name for lookup
      const classIdNameMap = {};
      classesData.forEach((cls) => {
        classIdNameMap[cls.classId] = cls.name;
      });

      // Merge classId and className into users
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

  const handleAssign = async () => {
    if (!userIdInput.trim() || !classIdInput.trim()) {
      setMessage("Please enter both User ID and Class ID");
      return;
    }

    const userId = userIdInput.trim();
    const classId = classIdInput.trim();

    const userExists = users.some((u) => u.userId.toString() === userId);
    if (!userExists) {
      setMessage(`User ID ${userId} not found`);
      return;
    }

    const classExists = classes.some((c) => c.classId.toString() === classId);
    if (!classExists) {
      setMessage(`Class ID ${classId} not found`);
      return;
    }

    setLoading(true);
    setMessage("");
    try {
      await server_request(
        REQUEST_TYPE.POST,
        `/userClasses/assign?userId=${encodeURIComponent(userId)}&classId=${encodeURIComponent(classId)}`,
        null
      );
      setMessage("User assigned to class successfully");
      setUserIdInput("");
      setClassIdInput("");
      fetchAllData();
    } catch (error) {
      console.error("Assign failed:", error);
      setMessage("Failed to assign user to class");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 20, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      {/* Assignment Form */}
      <div
        style={{
          marginTop: 40,
          maxWidth: 400,
          marginLeft: "auto",
          marginRight: "auto",
          padding: 20,
          borderRadius: 8,
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          backgroundColor: "#f9faff",
        }}
      >
        <h3 style={{ color: "#2d445cff", marginBottom: 10, textAlign: "center" }}>Assign User to Class by ID</h3>

        <div style={{ marginBottom: 15 }}>
          <label
            htmlFor="userIdInput"
            style={{ display: "block", marginBottom: 6, fontWeight: 600, color: "#34495e" }}
          >
            User ID
          </label>
          <input
            id="userIdInput"
            type="text"
            value={userIdInput}
            onChange={(e) => setUserIdInput(e.target.value)}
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
            htmlFor="classIdInput"
            style={{ display: "block", marginBottom: 6, fontWeight: 600, color: "#34495e" }}
          >
            Class ID
          </label>
          <input
            id="classIdInput"
            type="text"
            value={classIdInput}
            onChange={(e) => setClassIdInput(e.target.value)}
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
          onClick={handleAssign}
          disabled={loading}
          style={{
            width: "100%",
            backgroundColor: "#4096ff",
            color: "white",
            border: "none",
            padding: 12,
            fontSize: "1.1rem",
            borderRadius: 5,
            cursor: loading ? "not-allowed" : "pointer",
            fontWeight: 700,
            transition: "background-color 0.3s",
          }}
          onMouseOver={(e) => !loading && (e.currentTarget.style.backgroundColor = "#357ae8")}
          onMouseOut={(e) => !loading && (e.currentTarget.style.backgroundColor = "#4096ff")}
        >
          {loading ? "Assigning..." : "Assign User to Class"}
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
<h2 style={{ textAlign: "center", color: "#2a3f54", marginBottom: 10 }}>Users and Their Assigned Classes</h2>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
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

export default AssignUserToClass;
