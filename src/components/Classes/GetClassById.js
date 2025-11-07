import React, { useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const GetClassById = () => {
  const [classId, setClassId] = useState("");
  const [cls, setCls] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const container = {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "24px",
    boxShadow: "0 2px 10px #ccc",
    borderRadius: "8px",
    background: "#fafcff",
  };

  const input = {
    margin: "10px 0",
    padding: "8px",
    width: "100%",
    borderRadius: "4px",
    border: "1px solid #ccc",
  };

  const button = {
    padding: "10px 16px",
    marginTop: "10px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#1e88e5",
    color: "white",
    cursor: "pointer",
  };

  const fetchClass = async (e) => {
    e.preventDefault();
    setError("");
    setCls(null);

    if (!classId.trim()) {
      setError("Please enter a Class ID.");
      return;
    }

    setLoading(true);
    try {
      const response = await server_request(REQUEST_TYPE.GET, `/class/${classId}`);
      setCls(response.data);
    } catch {
      setError("Class not found or server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>
      <h2>Get Class By Id</h2>
      <form onSubmit={fetchClass}>
        <input
          style={input}
          value={classId}
          onChange={(e) => setClassId(e.target.value)}
          placeholder="Class Id"
        />
        <button style={button} type="submit">
          Fetch
        </button>
      </form>
      {loading && <p>Loading...</p>}
      {error && <div style={{ color: "red", marginTop: "12px" }}>{error}</div>}
      {cls && (
        <div style={{ marginTop: "12px" }}>
          <p>
            <strong>Name:</strong> {cls.name}
          </p>
          <p>
            <strong>Description:</strong> {cls.description}
          </p>
        </div>
      )}
    </div>
  );
};

export default GetClassById;
