import React, { useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const AddUser = () => {
  const [form, setForm] = useState({ firstname: "", lastname: "", userType: "" });
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult("");
    setError("");
    try {
      const res = await server_request(REQUEST_TYPE.POST, "/user", form);
      setResult(res.data);
      setForm({ firstname: "", lastname: "", userType: "" });
    } catch {
      setError("Error adding user");
    }
  };

  const containerStyle = {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "24px",
    boxShadow: "0 2px 10px #ccc",
    borderRadius: "8px",
    background: "#fafcff",
  };

  const inputStyle = {
    margin: "10px 0",
    padding: "8px",
    width: "100%",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "16px",
  };

  const buttonStyle = {
    padding: "10px 16px",
    marginTop: "10px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#1e88e5",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
  };

  return (
    <div style={containerStyle}>
      <h2>Add User</h2>
      <form onSubmit={handleSubmit}>
        <input
          style={inputStyle}
          name="firstname"
          placeholder="First Name"
          value={form.firstname}
          onChange={handleChange}
          required
        />
        <input
          style={inputStyle}
          name="lastname"
          placeholder="Last Name"
          value={form.lastname}
          onChange={handleChange}
          required
        />
        <select
          style={inputStyle}
          name="userType"
          value={form.userType}
          onChange={handleChange}
          required
        >
          <option value="">-- Select User Type --</option>
          <option value="Student">Student</option>
          <option value="Admin">Admin</option>
          <option value="Teacher">Teacher</option>
        </select>
        <button style={buttonStyle} type="submit">
          Add User
        </button>
      </form>
      {result && <div style={{ color: "green", marginTop: "12px" }}>{result}</div>}
      {error && <div style={{ color: "red", marginTop: "12px" }}>{error}</div>}
    </div>
  );
};

export default AddUser;
