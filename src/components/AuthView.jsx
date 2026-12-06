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

        {/* WELCOME LANDING VIEW */}
        {mode === "welcome" && (
          <div>
            <div className="flex justify-center gap-3 mb-6">
              <button
                onClick={() => setMode("signup")}
                className="border border-stone-900 rounded-full px-6 py-2 font-semibold hover:bg-stone-900 hover:text-white transition cursor-pointer"
              >
                Sign up
              </button>
              <button
                onClick={() => setMode("login")}
                className="bg-[#2c1d18] text-white rounded-full px-6 py-2 font-semibold shadow hover:opacity-90 transition cursor-pointer"
              >
                Log In
              </button>
            </div>

            <div className="space-y-3 mb-5">
              <button
                onClick={() => onLoginSuccess({ name: "Darna", username: "@user_name" })}
                className="w-full bg-[#2c1d18] text-white rounded-full py-2.5 px-4 flex items-center justify-center gap-2.5 shadow hover:opacity-90 cursor-pointer"
              >
                <span className="font-bold">G</span>
                <span>Continue with Google</span>
              </button>
              <button
                onClick={() => onLoginSuccess({ name: "Darna", username: "@user_name" })}
                className="w-full bg-[#2c1d18] text-white rounded-full py-2.5 px-4 flex items-center justify-center gap-2.5 shadow hover:opacity-90 cursor-pointer"
              >
                <span className="font-bold">f</span>
                <span>Continue with Facebook</span>
              </button>
              <button
                onClick={() => setMode("signup")}
                className="w-full bg-[#2c1d18] text-white rounded-full py-2.5 px-4 flex items-center justify-center gap-2.5 shadow hover:opacity-90 cursor-pointer"
              >
                <Mail size={18} />
                <span>Continue with Email</span>
              </button>
            </div>

            <button
              onClick={() => onLoginSuccess({ name: "Darna", username: "@user_name" })}
              className="text-stone-900 font-semibold underline mb-3 block mx-auto cursor-pointer"
            >
              Continue another way
            </button>

            <p className="text-sm text-stone-600">
              By signing up, you agree to our{" "}
              <span className="text-stone-900 font-bold underline">Privacy Policy</span>.
            </p>
          </div>
        )}