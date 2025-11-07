import React, { useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const DeleteUser = () => {
  const [userId, setUserId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleDelete = async e => {
    e.preventDefault();
    if (!userId.trim()) {
      setError("UserID is required.");
      return;
    }
    try {
      const res = await server_request(REQUEST_TYPE.DELETE, `/user/${userId}`);
      setMessage(res.data);
      setError("");
    } catch {
      setError("Delete failed");
      setMessage("");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h2>Delete User</h2>
      <form onSubmit={handleDelete}>
        <input placeholder="User ID" value={userId} onChange={e => setUserId(e.target.value)} required />
        <button type="submit">Delete User</button>
      </form>
      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default DeleteUser;
