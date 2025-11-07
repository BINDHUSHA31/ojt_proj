import React, { useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const UpdateClass = () => {
  const [classId, setClassId] = useState("");
  const [form, setForm] = useState({ name: "", description: "" });
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setResult(""); setError("");
    if (!classId.trim()) return setError("Enter a Class ID.");
    try {
      const res = await server_request(REQUEST_TYPE.PUT, `/class/${classId}`, form);
      setResult(res.data);
    } catch {
      setError("Error updating class");
    }
  };

  return (
    <div>
      <h2>Update Class</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Class Id" value={classId} onChange={e => setClassId(e.target.value)} required />
        <input name="name" placeholder="Class Name" value={form.name} onChange={handleChange} required />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
        <button type="submit">Update Class</button>
      </form>
      {result && <div style={{color:"green"}}>{result}</div>}
      {error && <div style={{color:"red"}}>{error}</div>}
    </div>
  );
};
export default UpdateClass;
