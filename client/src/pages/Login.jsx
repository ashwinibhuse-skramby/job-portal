import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "../utils/api";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");

    try {
      const res = await api.post("/auth/login", { email, password });

      // Save token
      localStorage.setItem("nmk_user_token", res.data.token);

      // Fetch user profile
      const me = await api.get("/auth/me");

      // Save user data
      localStorage.setItem("nmk_user", JSON.stringify(me.data));

      // 🔥 IMPORTANT: trigger navbar refresh
      window.dispatchEvent(new Event("storage"));

      alert("Login successful!");

      navigate(redirectTo);
    } catch (err) {
      setErr(err.response?.data?.msg || "Login failed");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-xl shadow">
      <h1 className="text-3xl font-bold mb-4 text-center">User Login</h1>

      {err && (
        <div className="bg-red-50 text-red-700 p-2 rounded mb-3 text-center">
          {err}
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">

        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            className="w-full border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block mb-1">Password</label>
          <input
            type="password"
            className="w-full border p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="mt-4 text-center">
        Don't have an account?{" "}
        <Link to="/register" className="text-blue-600 underline">
          Register
        </Link>
      </p>
    </div>
  );
}
