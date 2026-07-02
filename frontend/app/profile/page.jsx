"use client";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useAuth } from "../../hooks/useAuth";

export default function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;

  const fields = [
    { l: "Full Name", v: user.name },
    { l: "Email", v: user.email },
    { l: "Phone", v: user.phone || "Not provided" },
    { l: "Role", v: user.role },
  ];

  return (
    <>
      <Navbar />
      <div className="page-header">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-bold">My Profile</h1>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="card p-8">
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold text-white"
              style={{ background: "#2962ff" }}
            >
              {user.name?.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
              <p className="text-gray-500">{user.email}</p>
              <span className="badge badge-primary mt-1 inline-block capitalize">
                {user.role}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fields.map((f) => (
              <div key={f.l} className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">{f.l}</p>
                <p className="font-semibold text-gray-800 capitalize">{f.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
