import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import profileImage from "./images/profile.jpg";

function App() {
  // Variables
  const personName = "Zayrah Zyrin";
  const description = "A passionate web developer who loves building React applications.";

  // Internal CSS styling (JS object)
  const cardStyle = {
    border: "2px solid #0d6efd",
    borderRadius: "10px",
    padding: "20px",
    backgroundColor: "#f8f9fa",
    width: "300px",
    textAlign: "center"
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div style={cardStyle}>
        <h2>{personName}</h2>
        <p>{description}</p>

        {/* Internal Image */}
        <img
          src={profileImage}
          alt="Profile"
          className="img-fluid mb-3"
        />

        {/* External Image */}
        <img
          src="https://cdn.dribbble.com/userupload/43340768/file/original-629646c382b9daaefa31d8ddad52b89a.png?resize=752x&vertical=center"
          alt="External"
          className="img-fluid"
        />
      </div>
    </div>
  );
}

export default App;
