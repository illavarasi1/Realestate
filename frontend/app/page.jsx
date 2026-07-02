"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import PropertyCard from "../components/PropertyCard";
import { SkeletonCard } from "../components/Loader";
import { propertyService } from "../services/property.service";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  useEffect(() => {
    propertyService
      .getAll({ limit: 6, sort: "newest" })
      .then((data) => setProperties(data.rows))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const types = [
    { name: "Apartment", icon: "🏠" },
    { name: "Villa", icon: "🏰" },
    { name: "House", icon: "🏡" },
    { name: "Plot", icon: "📐" },
    { name: "Commercial", icon: "🏢" },
    { name: "PG", icon: "🛏" },
  ];
  const handleClick = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    router.push(`/properties/${property.id}`);
  };
  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Heading */}
        <section
          className="text-white py-16 px-4"
          style={{ background: "linear-gradient(135deg,#2962ff,#0044ff)" }}
        >
          <div className="max-w-4xl mx-auto text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">
              Find Your Dream Property
            </h1>
            <p className="text-lg opacity-90">
              Search from 50,000+ verified listings across India
            </p>
          </div>
          <div className="max-w-5xl mx-auto">
            <SearchBar />
          </div>
        </section>

        {/* Property Types */}
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Browse by Property Type
          </h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {types.map((t) => (
              <Link key={t.name} href={`/properties?type=${t.name}`}>
                <div className="card p-5 text-center hover:shadow-md transition cursor-pointer">
                  <div className="text-3xl mb-2">{t.icon}</div>
                  <p className="text-sm font-semibold text-gray-700">
                    {t.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Properties */}
        <section className="bg-white py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Featured Properties
              </h2>
              <Link
                href="/properties"
                className="text-sm font-semibold"
                style={{ color: "#2962ff" }}
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {loading
                ? Array(6)
                    .fill(0)
                    .map((_, i) => <SkeletonCard key={i} />)
                : properties.map((p) => (
                    <PropertyCard key={p.id} property={p} />
                  ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 px-4" style={{ background: "#3a4352" }}>
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { n: "50,000+", l: "Properties Listed" },
              { n: "10,000+", l: "Happy Customers" },
              { n: "100+", l: "Cities Covered" },
              { n: "5,000+", l: "Properties Sold" },
            ].map((s) => (
              <div key={s.l}>
                <p className="text-3xl font-bold" style={{ color: "#2962ff" }}>
                  {s.n}
                </p>
                <p className="text-gray-300 text-sm mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
