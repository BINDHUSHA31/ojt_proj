import React, { useState } from "react";
import { server_request, REQUEST_TYPE } from "../../axios";

const UpdateUser = () => {
  const [form, setForm] = useState({ userId: "", firstname: "", lastname: "", userType: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setMessage("");
    setError("");
    if (!form.userId.trim()) {
      setError("UserID is required.");
      return;
    }
    try {
      const res = await server_request(REQUEST_TYPE.PUT, `/user/${form.userId}`, {
        firstname: form.firstname,
        lastname: form.lastname,
        userType: form.userType,
      });
      setMessage(res.data);
    } catch {
      setError("Update failed");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto" }}>
      <h2>Update User</h2>
      <form onSubmit={handleSubmit}>
        <input name="userId" placeholder="User ID" value={form.userId} onChange={handleChange} required />
        <input name="firstname" placeholder="First Name" value={form.firstname} onChange={handleChange} required />
        <input name="lastname" placeholder="Last Name" value={form.lastname} onChange={handleChange} required />
        <input name="userType" placeholder="User Type" value={form.userType} onChange={handleChange} required />
        <button type="submit">Update User</button>
      </form>
      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default UpdateUser;
