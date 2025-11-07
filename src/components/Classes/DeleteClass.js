import React, { useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const DeleteClass = () => {
  const [classId, setClassId] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleDelete = async e => {
    e.preventDefault();
    setResult(""); setError("");
    if (!classId.trim()) return setError("Enter a Class ID.");
    try {
      const res = await server_request(REQUEST_TYPE.DELETE, `/class/${classId}`);
      setResult(res.data);
    } catch {
      setError("Error deleting class");
    }
  };

  return (
    <div>
      <h2>Delete Class</h2>
      <form onSubmit={handleDelete}>
        <input placeholder="Class Id" value={classId} onChange={e => setClassId(e.target.value)} required />
        <button type="submit">Delete Class</button>
      </form>
      {result && <div style={{color:"green"}}>{result}</div>}
      {error && <div style={{color:"red"}}>{error}</div>}
    </div>
  );
};
export default DeleteClass;
