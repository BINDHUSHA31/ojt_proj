import React, { useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const GetUserById = () => {
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const container = {
    maxWidth: "400px", margin: "40px auto", padding: "24px",
    boxShadow: "0 2px 10px #ccc", borderRadius: "8px", background: "#fafcff"
  };
  const input = {
    margin: "10px 0", padding: "8px", width: "100%",
    borderRadius: "4px", border: "1px solid #ccc"
  };
  const button = {
    padding: "10px 16px", marginTop: "10px",
    borderRadius: "4px", border: "none",
    backgroundColor: "#1e88e5", color: "white",
    cursor: "pointer"
  };

  const fetchUser = async e => {
    e.preventDefault();
    setError("");
    setUser(null);

    if (!userId.trim()) {
      setError("Please enter a User ID.");
      return;
    }

    setLoading(true);
    try {
      const response = await server_request(REQUEST_TYPE.GET, `/user/${userId}`);
      setUser(response.data);
    } catch {
      setError("User not found or server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>
      <h2>Get User By Id</h2>
      <form onSubmit={fetchUser}>
        <input
          style={input}
          value={userId}
          onChange={e => setUserId(e.target.value)}
          placeholder="User Id"
        />
        <button style={button} type="submit">Fetch</button>
      </form>
      {loading && <p>Loading...</p>}
      {error && <div style={{color: "red", marginTop: "12px"}}>{error}</div>}
      {user && (
        <div style={{ marginTop: "12px" }}>
          <p><strong>First Name:</strong> {user.firstname}</p>
          <p><strong>Last Name:</strong> {user.lastname}</p>
          <p><strong>User Type:</strong> {user.userType}</p>
        </div>
      )}
    </div>
  );
};

export default GetUserById;
