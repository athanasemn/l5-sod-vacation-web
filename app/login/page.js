
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleRegister(e) {
    e.preventDefault();
    setMessage("");

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const cleanEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (user) => user.email === cleanEmail
    );

    if (existingUser) {
      setMessage("This email is already registered.");
      return;
    }

    const newUser = {
      name: name.trim(),
      email: cleanEmail,
      password,
    };

    localStorage.setItem(
      "users",
      JSON.stringify([...users, newUser])
    );

    setMessage("Registration successful! Please log in.");

    setMode("login");
    setName("");
    setEmail("");
    setPassword("");
  }

  function handleLogin(e) {
    e.preventDefault();
    setMessage("");

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const cleanEmail = email.trim().toLowerCase();

    const user = users.find(
      (user) =>
        user.email === cleanEmail &&
        user.password === password
    );

    if (!user) {
      setMessage("Incorrect email or password.");
      return;
    }

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({
        name: user.name,
        email: user.email,
      })
    );

    // Redirect to homepage after successful login
    router.push("/");
  }

  function handleResetPassword(e) {
    e.preventDefault();
    setMessage("");

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const cleanEmail = email.trim().toLowerCase();

    const userIndex = users.findIndex(
      (user) => user.email === cleanEmail
    );

    if (userIndex === -1) {
      setMessage("No account found with this email.");
      return;
    }

    users[userIndex].password = newPassword;

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    setMessage("Password updated! You can now log in.");

    setMode("login");
    setPassword("");
    setNewPassword("");
  }

  function changeMode(newMode) {
    setMode(newMode);
    setMessage("");
    setPassword("");
    setNewPassword("");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 p-6">

      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl shadow-xl">

        <h1 className="text-3xl font-bold text-center mb-3">
          {mode === "register"
            ? "Create Account"
            : mode === "forgot"
            ? "Reset Password"
            : "Welcome Back"}
        </h1>

        <p className="text-slate-400 text-center mb-8">
          {mode === "register"
            ? "Create your SmartLearn account."
            : mode === "forgot"
            ? "Enter your email and choose a new password."
            : "Log in to continue learning."}
        </p>

        <form
          onSubmit={
            mode === "register"
              ? handleRegister
              : mode === "forgot"
              ? handleResetPassword
              : handleLogin
          }
          className="space-y-5"
        >

          {mode === "register" && (
            <div>
              <label className="block mb-2">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
              />
            </div>
          )}

          <div>
            <label className="block mb-2">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
            />
          </div>

          {mode === "login" && (
            <div>
              <label className="block mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
              />
            </div>
          )}

          {mode === "register" && (
            <div>
              <label className="block mb-2">
                Create Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                minLength={6}
                required
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
              />
            </div>
          )}

          {mode === "forgot" && (
            <div>
              <label className="block mb-2">
                New Password
              </label>

              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter your new password"
                minLength={6}
                required
                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold transition"
          >
            {mode === "register"
              ? "Register"
              : mode === "forgot"
              ? "Update Password"
              : "Login"}
          </button>

        </form>

        {message && (
          <p className="mt-5 text-center text-sm text-blue-400">
            {message}
          </p>
        )}

        <div className="text-center mt-6 space-y-4">

          {mode === "login" && (
            <>
              <button
                onClick={() => changeMode("forgot")}
                className="block w-full text-blue-400 hover:underline"
              >
                Forgot Password?
              </button>

              <button
                onClick={() => changeMode("register")}
                className="text-blue-400 hover:underline"
              >
                Create an account
              </button>
            </>
          )}

          {mode !== "login" && (
            <button
              onClick={() => changeMode("login")}
              className="text-blue-400 hover:underline"
            >
              Back to Login
            </button>
          )}

        </div>

      </div>
    </main>
  );
}
