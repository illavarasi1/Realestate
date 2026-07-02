import Link from "next/link";
import { getImageUrl } from "../services/api";

const typeIcon = {
  Apartment: "🏠",
  Villa: "🏰",
  House: "🏡",
  Plot: "📐",
  Commercial: "🏢",
  PG: "🛏",
};

export default function PropertyCard({ property }) {
  const {
    id,
    title,
    price,
    city,
    location,
    property_type,
    listing_type,
    bedrooms,
    bathrooms,
    area,
    cover_image,
  } = property;

  const fmt = (p) =>
    p >= 10000000
      ? `₹${(p / 10000000).toFixed(1)} Cr`
      : p >= 100000
        ? `₹${(p / 100000).toFixed(1)} L`
        : `₹${p?.toLocaleString("en-IN")}`;

  return (
    <Link href={`/properties/${id}`}>
      <div className="prop-card">
        <div className="relative h-44 bg-gray-100 overflow-hidden flex items-center justify-center text-4xl">
          {cover_image ? (
            <img
              src={getImageUrl(cover_image)}
              alt={title}
              className="w-full h-full object-cover"
            />
          ) : (
            <span>{typeIcon[property_type] || "🏠"}</span>
          )}
          <span className="absolute top-3 left-3 badge badge-primary">
            {property_type}
          </span>
          {listing_type && (
            <span className="absolute top-3 right-3 badge bg-white text-gray-700 border">
              {listing_type === "rent" ? "For Rent" : "For Sale"}
            </span>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-bold text-gray-800 mb-1 truncate">{title}</h3>
          <p className="text-gray-500 text-sm mb-2">
            📍 {location ? `${location}, ` : ""}
            {city}
          </p>
          <p className="font-bold text-lg mb-3" style={{ color: "#2962ff" }}>
            {fmt(price)}
          </p>
          <div className="flex gap-4 text-xs text-gray-500 border-t pt-3">
            {bedrooms && <span>🛏 {bedrooms} BHK</span>}
            {bathrooms && <span>🚿 {bathrooms}</span>}
            {area && <span>📐 {area} sq.ft</span>}
          </div>
        </div>
      </div>
    </Link>
  );
}
