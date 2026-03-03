import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    setError("");

    if (username === "admin" && password === "admin123") {
      navigate("/admin");
    } 
    else if (username === "user" && password === "user123") {
      navigate("/user");
    } 
    else {
      setError("Invalid Username or Password");
    }
  };

  return (
  <div
    className="d-flex justify-content-center align-items-center"
    style={{
      height: "100vh",
      background: "linear-gradient(135deg, #fbc2eb, #fcd5ce)"
    }}
  >
    <div
      className="card shadow-lg border-0 rounded-4 p-5"
      style={{
        width: "400px",
        backgroundColor: "#fff0f6"
      }}
    >
      <h2 className="text-center mb-4 fw-bold" style={{ color: "#d63384" }}>
        Welcome Back 🌸
      </h2>

      {/* Username */}
      <div className="form-floating mb-3">
        <input
          type="text"
          className="form-control border-0 shadow-sm"
          id="username"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <label htmlFor="username">Username</label>
      </div>

      {/* Password */}
      <div className="form-floating mb-3">
        <input
          type="password"
          className="form-control border-0 shadow-sm"
          id="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />
        <label htmlFor="password">Password</label>
      </div>

      <button
        className="btn w-100 py-2 fw-semibold"
        style={{
          backgroundColor: "#ff85a2",
          border: "none",
          color: "white"
        }}
        onClick={handleLogin}
      >
        Login
      </button>

      {error && (
        <div className="alert alert-danger mt-3 text-center">
          {error}
        </div>
      )}
    </div>
  </div>
);
}

export default Login;