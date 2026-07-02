"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar({ compact = false }) {
  const router = useRouter();
  const [form, setForm] = useState({
    city: "",
    type: "",
    minPrice: "",
    maxPrice: "",
    bedrooms: "",
  });

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(form).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <form
      onSubmit={submit}
      className={`bg-white rounded-xl shadow-lg p-4 ${compact ? "" : "md:p-6"}`}
    >
      <div
        className={`grid gap-3 ${compact ? "grid-cols-2 md:grid-cols-5" : "grid-cols-1 md:grid-cols-5"}`}
      >
        <input
          placeholder="City"
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
          className="form-control"
        />
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="form-control"
        >
          <option value="">Property Type</option>
          {["Apartment", "Villa", "House", "Plot", "Commercial", "PG"].map(
            (t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ),
          )}
        </select>
        <select
          value={form.bedrooms}
          onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
          className="form-control"
        >
          <option value="">Bedrooms</option>
          {[1, 2, 3, 4, 5].map((b) => (
            <option key={b} value={b}>
              {b} BHK
            </option>
          ))}
        </select>
        <input
          type="number"
          placeholder="Min Price ₹"
          value={form.minPrice}
          onChange={(e) => setForm({ ...form, minPrice: e.target.value })}
          className="form-control"
        />
        <button type="submit" className="btn btn-primary">
          🔍 Search
        </button>
      </div>
    </form>
  );
}
