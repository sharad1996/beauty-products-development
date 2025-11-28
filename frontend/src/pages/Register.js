import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [input, setInput] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registered Successfully!");
    navigate("/login");
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <form
        className="w-80 p-6 bg-white shadow-xl rounded-xl flex flex-col gap-4"
        onSubmit={handleRegister}
      >
        <h2 className="text-2xl font-bold text-center">Register</h2>

        <input
          type="text"
          placeholder="Name"
          className="border px-3 py-2 rounded"
          value={input.name}
          onChange={(e) => setInput({ ...input, name: e.target.value })}
        />

        <input
          type="email"
          placeholder="Email"
          className="border px-3 py-2 rounded"
          value={input.email}
          onChange={(e) => setInput({ ...input, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="border px-3 py-2 rounded"
          value={input.password}
          onChange={(e) => setInput({ ...input, password: e.target.value })}
        />

        {/* Dropdown for role */}
        <select
          className="border px-3 py-2 rounded"
          value={input.role}
          onChange={(e) => setInput({ ...input, role: e.target.value })}
        >
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
        </select>

        <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Register
        </button>

        <p className="text-sm text-center">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 underline">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}

export default Register;
