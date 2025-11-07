import React from "react";
import { useNavigate } from "react-router-dom";

const buttonStyle = {
  padding: "10px 20px",
  fontSize: "1rem",
  cursor: "pointer",
  borderRadius: "6px",
  border: "none",
  backgroundColor: "#1e88e5",
  color: "white",
  transition: "background-color 0.3s",
  flex: "1 1 150px",
  margin: "5px",
};

const sectionStyle = {
  margin: "40px auto",
  maxWidth: "600px",
  padding: "20px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  backgroundColor: "#f9f9f9",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const buttonContainerStyle = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "space-between",
  gap: "10px",
};

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", color: "#2a3f54" }}>Class User Management</h1>

      {/* USERS Section */}
      <div style={sectionStyle}>
        <h2>Users</h2>
        <div style={buttonContainerStyle}>
          <button style={buttonStyle} onClick={() => navigate("/user/add")}>
            Add User
          </button>
          <button style={buttonStyle} onClick={() => navigate("/user")}>
            Get All Users
          </button>
          <button style={buttonStyle} onClick={() => navigate("/user/getbyid")}>
            Get User By ID
          </button>
         <button style={buttonStyle} onClick={() => navigate("/user/getbytype")}>
  Get User By Type
</button>
        </div>
      </div>

      {/* CLASSES Section */}
      <div style={sectionStyle}>
        <h2>Classes</h2>
        <div style={buttonContainerStyle}>
          <button style={buttonStyle} onClick={() => navigate("/class/add")}>
            Add Class
          </button>
          <button style={buttonStyle} onClick={() => navigate("/class")}>
            Get All Classes
          </button>
          <button style={buttonStyle} onClick={() => navigate("/class/getbyid")}>
            Get Class By ID
          </button>
        </div>
      </div>

      {/* User-Class Assignment Section */}
      <div style={sectionStyle}>
        <h2>User-Class Assignment</h2>
        <div style={buttonContainerStyle}>
          <button style={buttonStyle} onClick={() => navigate("/userClasses/assign")}>
            Assign User to Class
          </button>
          <button style={buttonStyle} onClick={() => navigate("/userClasses/remove")}>
            Remove User from Class
          </button>
          <button style={buttonStyle} onClick={() => navigate("/userClasses/class")}>
            Get Users By Class
          </button>
          <button style={buttonStyle} onClick={() => navigate("/userClasses/user")}>
            Get Classes By User
          </button>
          <button style={buttonStyle} onClick={() => navigate("/userClasses/get-all")}>
            Get All Class Assignments
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
