import React, { useState } from "react";

const SignUpModal = ({ open, onClose }) => {
  if (!open) return null;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.some((u) => u.email === email);

    if (userExists) {
      alert("User already exists!");
      return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created successfully!");
    onClose();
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

        <h2 className="text-2xl font-semibold mb-4">Create Account</h2>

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

        <button
          onClick={handleSignup}
          className="w-full bg-orange-500 text-white py-2 rounded"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
};

export default SignUpModal;
