import React, { useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const AddClass = () => {
  const [form, setForm] = useState({ name: "", description: "" });
  const [result, setResult] = useState("");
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

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult("");
    setError("");
    try {
      const res = await server_request(REQUEST_TYPE.POST, "/class", form);
      setResult(res.data);
      setForm({ name: "", description: "" });
    } catch {
      setError("Error adding class");
    }
  };

  return (
    <div style={container}>
      <h2>Add Class</h2>
      <form onSubmit={handleSubmit}>
        <input
          style={input}
          name="name"
          placeholder="Class Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          style={input}
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <button style={button} type="submit">
          Add Class
        </button>
      </form>
      {result && <div style={{ color: "green", marginTop: "12px" }}>{result}</div>}
      {error && <div style={{ color: "red", marginTop: "12px" }}>{error}</div>}
    </div>
  );
};

export default AddClass;

  