"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getImageUrl } from "../../services/api";
import { propertyService } from "../../services/property.service";
import { useAuth } from "../../hooks/useAuth";
import { Loader, EmptyState } from "../../components/Loader";

function fmt(p) {
  if (p >= 10000000) return `₹${(p / 10000000).toFixed(1)} Cr`;
  if (p >= 100000) return `₹${(p / 100000).toFixed(1)} L`;
  return `₹${p?.toLocaleString("en-IN")}`;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const fetchData = () => {
    propertyService
      .getMine()
      .then(setProperties)
      .catch(console.error)
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this property?")) return;
    try {
      await propertyService.delete(id);
      setMsg("Property deleted.");
      fetchData();
      setTimeout(() => setMsg(""), 3000);
    } catch {
      setMsg(" Failed to delete.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="page-header">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-3">
          <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="opacity-90 text-sm mt-1">
              Welcome back, {user?.name}!
            </p>
          </div>
          <Link
            href="/properties/create"
            className="btn bg-white"
            style={{ color: "#2962ff" }}
          >
            + Add Property
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Quick links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            {
              label: "My Properties",
              href: "/dashboard",
              icon: "🏠",
              count: properties.length,
            },
            { label: "Add Property", href: "/properties/create", icon: "➕" },
            { label: "My Inquiries", href: "/inquiries", icon: "📩" },
            { label: "Profile", href: "/profile", icon: "👤" },
          ].map((item) => (
            <Link key={item.label} href={item.href}>
              <div className="card p-5 text-center hover:shadow-md transition cursor-pointer">
                <div className="text-2xl mb-2">{item.icon}</div>
                <p className="text-sm font-semibold text-gray-700">
                  {item.label}
                </p>
                {item.count !== undefined && (
                  <p className="text-xs text-gray-400 mt-1">
                    {item.count} listed
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {msg && (
          <div
            className={`alert mb-4 ${msg.startsWith("✅") ? "alert-success" : "alert-danger"}`}
          >
            {msg}
          </div>
        )}

        <h2 className="text-xl font-bold text-gray-800 mb-4">
          My Property Listings
        </h2>
        {loading ? (
          <Loader />
        ) : properties.length === 0 ? (
          <EmptyState
            icon="🏠"
            title="No properties yet"
            desc="Start by adding your first property listing"
          />
        ) : (
          <div className="space-y-4">
            {properties.map((p) => (
              <div
                key={p.id}
                className="card flex flex-col md:flex-row overflow-hidden"
              >
                <div className="w-full md:w-48 h-32 bg-gray-100 flex-shrink-0 flex items-center justify-center text-3xl overflow-hidden">
                  {p.cover_image ? (
                    <img
                      src={getImageUrl(p.cover_image)}
                      alt={p.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    "🏠"
                  )}
                </div>
                <div className="flex-1 p-5 flex flex-col md:flex-row justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-gray-800">{p.title}</h3>
                    <p className="text-gray-500 text-sm mb-2">📍 {p.city}</p>
                    <span className="badge badge-primary">
                      {p.property_type}
                    </span>
                  </div>
                  <div className="flex flex-col items-end justify-between gap-2">
                    <p
                      className="font-bold text-lg"
                      style={{ color: "#2962ff" }}
                    >
                      {fmt(p.price)}
                    </p>
                    <div className="flex gap-2">
                      <Link
                        href={`/properties/${p.id}`}
                        className="btn btn-outline btn-sm"
                      >
                        View
                      </Link>
                      <Link
                        href={`/properties/edit/${p.id}`}
                        className="btn btn-info btn-sm"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
