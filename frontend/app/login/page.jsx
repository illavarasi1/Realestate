"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "../../hooks/useAuth";
import Input from "../../components/Input";
import Button from "../../components/Button";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      router.push(user.role === "admin" ? "/admin/dashboard" : "/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "linear-gradient(135deg,#2962ff,#0044ff)" }}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-6">
          <Link
            href="/"
            className="text-2xl font-bold"
            style={{ color: "#2962ff" }}
          >
            🏠 RealEstate
          </Link>
          <h2 className="text-xl font-bold text-gray-800 mt-3">Welcome Back</h2>
          <p className="text-gray-500 text-sm">Sign in to your account</p>
        </div>
        {error && <div className="alert alert-danger mb-4">{error}</div>}
        <form onSubmit={submit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <Input
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Signing in…" : "Sign In"}
          </Button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-semibold"
            style={{ color: "#2962ff" }}
          >
            Register
          </Link>
        </p>
        {/* <div
          className="mt-6 p-3 bg-blue-50 rounded-lg text-xs"
          style={{ color: "#2962ff" }}
        >
          <strong>Demo Admin:</strong> admin@realestate.com / Admin@123
        </div> */}
      </div>
    </div>
  );
}
