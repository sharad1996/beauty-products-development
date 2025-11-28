import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/slices/userSlice";
import { useNavigate } from "react-router-dom";

function Login() {
  const [input, setInput] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Dummy user roles (replace with API)
    let role = input.email === "admin@gmail.com" ? "admin" : "customer";

    const fakeUser = {
      user: input.email,
      token: "dummy-token-123",
      role: role,
    };

    dispatch(loginSuccess(fakeUser));

    navigate(role === "admin" ? "/admin" : "/customer");
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <form
        className="w-80 p-6 bg-white shadow-xl rounded-xl flex flex-col gap-4"
        onSubmit={handleLogin}
      >
        <h2 className="text-2xl font-bold text-center">Login</h2>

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

        <button className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Login
        </button>

        <p className="text-sm text-center">
          No account?{" "}
          <a href="/register" className="text-blue-600 underline">
            Register
          </a>
        </p>
      </form>
    </div>
  );
}

export default Login;
