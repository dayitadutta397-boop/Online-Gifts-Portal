import React, { useState } from "react";

const SignInModal = ({ open, onClose, openSignUp }) => {
  if (!open) return null;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      setErrorMsg("Please fill all fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (u) => u.email === email && u.password === password
    );

    if (validUser) {
      alert("Login Successful!");
      onClose();
    } else {
      setErrorMsg("Invalid email or password");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl w-[350px] relative shadow-lg">

        <button
          onClick={onClose}
          className="absolute right-4 top-3 text-xl font-bold"
        >
          ✖
        </button>

        <h2 className="text-2xl font-semibold mb-4">Sign In</h2>

        <input
          type="text"
          placeholder="Email"
          className="w-full border p-2 rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {errorMsg && (
          <p className="text-red-600 text-sm mb-2">{errorMsg}</p>
        )}

        <button
          onClick={handleLogin}
          className="w-full bg-orange-500 text-white py-2 rounded"
        >
          Login
        </button>

        <p className="mt-3 text-sm text-center">
          Don’t have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={openSignUp}
          >
            Create one
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignInModal;
