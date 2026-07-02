"use client";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold"
          style={{ color: "#2962ff" }}
        >
          🏠 RealEstate
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-primary transition">
            Home
          </Link>
          <Link
            href="/properties?listing_type=sale"
            className="hover:text-primary transition"
          >
            Buy
          </Link>
          <Link
            href="/properties?listing_type=rent"
            className="hover:text-primary transition"
          >
            Rent
          </Link>
          {user && (
            <Link href="/dashboard" className="hover:text-primary transition">
              Dashboard
            </Link>
          )}
        </div>
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-lg transition"
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: "#2962ff" }}
                >
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-gray-700">{user.name}</span>
              </button>
              {open && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 text-sm border">
                  <Link
                    href="/dashboard"
                    className="block px-4 py-2 hover:bg-gray-50"
                    onClick={() => setOpen(false)}
                  >
                    📊 Dashboard
                  </Link>
                  <Link
                    href="/properties/create"
                    className="block px-4 py-2 hover:bg-gray-50"
                    onClick={() => setOpen(false)}
                  >
                    ➕ Add Property
                  </Link>
                  <Link
                    href="/inquiries"
                    className="block px-4 py-2 hover:bg-gray-50"
                    onClick={() => setOpen(false)}
                  >
                    📩 My Inquiries
                  </Link>
                  <Link
                    href="/profile"
                    className="block px-4 py-2 hover:bg-gray-50"
                    onClick={() => setOpen(false)}
                  >
                    👤 Profile
                  </Link>
                  {user.role === "admin" && (
                    <Link
                      href="/admin/dashboard"
                      className="block px-4 py-2 hover:bg-gray-50"
                      onClick={() => setOpen(false)}
                    >
                      🛡️ Admin Panel
                    </Link>
                  )}
                  <hr className="my-1" />
                  <button
                    onClick={() => {
                      setOpen(false);
                      logout();
                    }}
                    className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50"
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden text-xl text-gray-700"
          onClick={() => setMenu(!menu)}
        >
          ☰
        </button>
      </div>

      {menu && (
        <div className="md:hidden bg-gray-50 px-4 py-3 space-y-2 text-sm border-t">
          <Link href="/" className="block py-1" onClick={() => setMenu(false)}>
            Home
          </Link>
          <Link
            href="/properties"
            className="block py-1"
            onClick={() => setMenu(false)}
          >
            Properties
          </Link>
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="block py-1"
                onClick={() => setMenu(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/inquiries"
                className="block py-1"
                onClick={() => setMenu(false)}
              >
                My Inquiries
              </Link>
              <button
                onClick={() => {
                  setMenu(false);
                  logout();
                }}
                className="block py-1 text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="block py-1"
                onClick={() => setMenu(false)}
              >
                Login
              </Link>
              <Link
                href="/register"
                className="block py-1"
                onClick={() => setMenu(false)}
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
