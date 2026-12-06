import { useState } from "react";
import { Mail, UserCog } from "lucide-react";

export default function AuthView({ onLoginSuccess }) {
  const [mode, setMode] = useState("welcome"); // "welcome" | "signup" | "login"
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !username.trim() || !password.trim()) {
      setError("Please fill out Name, Username, and Password.");
      return;
    }
    onLoginSuccess({
      name: name.trim(),
      username: username.startsWith("@") ? username.trim() : `@${username.trim()}`
    });
  };

  return (
    <div className="min-h-screen bg-[#fbf6e9] text-stone-900 flex flex-col justify-center items-center p-6">
      <div className="w-full max-w-md text-center">
        <h1 className="text-7xl italic font-normal text-stone-900 mb-6 tracking-tight">
          Curator
        </h1>