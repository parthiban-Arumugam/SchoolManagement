import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth(); 

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("http://localhost:8080/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();

        login(data);
        if (data.role === "STUDENT") {
         
          console.log("Student data:", data);
          localStorage.setItem("studentId", data.id); 
          
        }

        if (data.role === "STUDENT") navigate("/student");
        else if (data.role === "ADMIN") navigate("/admin");
        else if (data.role === "TEACHER") navigate("/teacher");
      } else {
        const errText = await response.text();
        setError(errText || "Invalid email or password");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong, please try again.");
    }
  };

  return (
    <div className="flex justify-center mt-12">
      <form onSubmit={handleLogin} className="flex flex-col gap-2 p-6 border rounded-lg w-80">
        <h2 className="text-xl font-semibold mb-2 text-blue-950">Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-950 text-white px-4 py-2 rounded hover:bg-blue-900 mt-2"
        >
          Login
        </button>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </form>
    </div>
  );
}
