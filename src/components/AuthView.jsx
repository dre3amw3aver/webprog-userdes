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

        {/* SIGN UP VIEW */}
        {mode === "signup" && (
          <div>
            <div className="w-20 h-20 rounded-full bg-[#2c1d18] text-white flex items-center justify-center mx-auto mb-3 shadow">
              <UserCog size={36} />
            </div>
            <span className="inline-block bg-[#2c1d18] text-white rounded-full px-8 py-1.5 text-lg mb-5 shadow">
              Sign Up
            </span>

            <form
              onSubmit={handleSignupSubmit}
              className="border-2 border-stone-900 rounded-2xl p-6 bg-white/60 text-left space-y-4"
            >
              {error && (
                <p className="text-sm text-red-700 bg-red-100 border border-red-400 rounded-lg px-3 py-1.5">
                  {error}
                </p>
              )}

              <div className="flex items-center gap-3">
                <label className="w-24 text-lg">Name:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="flex-1 border-b-2 border-stone-900 bg-transparent py-1 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <label className="w-24 text-lg">Username:</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="@username"
                  className="flex-1 border-b-2 border-stone-900 bg-transparent py-1 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <label className="w-24 text-lg">Password:</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="flex-1 border-b-2 border-stone-900 bg-transparent py-1 focus:outline-none"
                />
              </div>

              <div className="flex justify-center gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMode("welcome");
                    setError("");
                  }}
                  className="border border-stone-900 rounded-full px-7 py-1.5 hover:bg-stone-200 cursor-pointer"
                >
                  cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#2c1d18] text-white rounded-full px-7 py-1.5 shadow hover:opacity-90 cursor-pointer"
                >
                  continue
                </button>
              </div>
            </form>
          </div>
        )}

        {/* LOG IN VIEW */}
        {mode === "login" && (
          <div className="space-y-5">
            <img
              src="https://i.pinimg.com/736x/a2/48/df/a248df94fab70460d5dc5ae73f698fef.jpg"
              alt="Profile Avatar"
              className="w-44 h-44 rounded-full border-4 border-stone-900 shadow-lg object-cover mx-auto"
            />
            <div className="bg-[#2c1d18] text-white rounded-full py-3 px-8 text-2xl shadow inline-block">
              Log in as <strong>usern@m3</strong>?
            </div>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => onLoginSuccess({ name: "Darna", username: "@usern@m3" })}
                className="border border-stone-900 rounded-2xl px-8 py-2 text-xl font-semibold hover:bg-stone-900 hover:text-white transition cursor-pointer"
              >
                yes
              </button>
              <button
                onClick={() => setMode("welcome")}
                className="border border-stone-900 rounded-2xl px-8 py-2 text-xl hover:bg-stone-200 transition cursor-pointer"
              >
                cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}