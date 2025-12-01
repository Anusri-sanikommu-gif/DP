import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const [passwordError, setPasswordError] = useState(""); // For live error message

  const navigate = useNavigate();

  // Password Strength Check
  const validatePassword = (password) => {
    const uppercase = /[A-Z]/;
    const special = /[^A-Za-z0-9]/;
    const minLength = password.length >= 8;

    if (!uppercase.test(password)) {
      return "Password must contain at least 1 uppercase letter.";
    }
    if (!special.test(password)) {
      return "Password must contain at least 1 special character.";
    }
    if (!minLength) {
      return "Password must be at least 8 characters long.";
    }
    return ""; // No errors
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    if (name === "password") {
      const err = validatePassword(value);
      setPasswordError(err);
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.role) {
      alert("All fields are required!");
      return;
    }

    if (passwordError !== "") {
      alert("Please fix password errors before registering.");
      return;
    }

    // Save user in localStorage
    const users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");
    navigate("/login");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <h2 className="text-center">Create Account</h2>

      <div className="card p-4 shadow mt-4">
        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label>Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={form.password}
              onChange={handleChange}
            />

            {/* 🔴 RED LIVE ERROR MESSAGE */}
            {passwordError && (
              <p style={{ color: "red", fontSize: "14px", marginTop: "5px" }}>
                {passwordError}
              </p>
            )}
          </div>

          <div className="mb-3">
            <label>Select Role</label>
            <select
              name="role"
              className="form-select"
              value={form.role}
              onChange={handleChange}
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="donor">Donor</option>
              <option value="recipient">Recipient</option>
              <option value="logistics">Logistics</option>
            </select>
          </div>

          <button className="btn btn-primary w-100">Register</button>

          <p className="mt-3 text-center">
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
