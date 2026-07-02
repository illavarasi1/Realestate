"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../hooks/useAuth";
import { inquiryService } from "../services/inquiry.service";

export default function InquiryForm({ propertyId, ownerName }) {
  const { user } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!user) {
      router.push("/login");
      return;
    }
    setError("");
    setMsg("");
    setLoading(true);
    try {
      await inquiryService.send({ property_id: propertyId, ...form });
      setMsg(" Inquiry sent! The owner will contact you soon.");
      setForm({ ...form, message: "" });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to send inquiry.");
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => {
          if (!user) router.push("/login");
          else setOpen(true);
        }}
        className="btn btn-primary w-full"
      >
        📩 Contact Owner
      </button>
    );
  }

  return (
    <div className="card p-5">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-gray-800">Contact {ownerName}</h3>
        <button
          onClick={() => setOpen(false)}
          className="text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>
      {msg && <div className="alert alert-success mb-3">{msg}</div>}
      {error && <div className="alert alert-danger mb-3">{error}</div>}
      {!msg && (
        <form onSubmit={submit} className="space-y-3">
          <input
            className="form-control"
            placeholder="Your Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="email"
            className="form-control"
            placeholder="Email *"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            className="form-control"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <textarea
            className="form-control resize-none"
            rows={4}
            maxLength={5000}
            placeholder="I'm interested in this property..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          />
          <p className="text-xs text-gray-400">{form.message.length}/5000</p>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading ? "Sending…" : "📤 Send Inquiry"}
          </button>
        </form>
      )}
    </div>
  );
}
