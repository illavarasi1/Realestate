import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ImageGallery from "../../../components/ImageGallery";
import PropertyCard from "../../../components/PropertyCard";
import InquiryForm from "../../../components/InquiryForm";
import { getImageUrl } from "../../../services/api";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// ISR — regenerate every 60 seconds (document requirement: "ISR is a good choice")
export const revalidate = 60;

async function getProperty(id) {
  try {
    const res = await fetch(`${API_URL}/api/properties/${id}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return (await res.json()).data;
  } catch {
    return null;
  }
}

// SEO metadata — document requirement: Title, Description, Open Graph, Keywords
export async function generateMetadata({ params }) {
  const property = await getProperty(params.id);
  if (!property) return { title: "Property Not Found | RealEstate" };
  return {
    title: `${property.title} | ${property.city} | RealEstate`,
    description: `${property.property_type} for ${property.listing_type === "rent" ? "rent" : "sale"} in ${property.city} – ${property.bedrooms ? property.bedrooms + " BHK, " : ""}₹${property.price?.toLocaleString("en-IN")}. ${property.description?.substring(0, 120) || ""}`,
    keywords: [
      property.property_type,
      property.city,
      property.location,
      "real estate",
      property.listing_type,
    ]
      .filter(Boolean)
      .join(", "),
    openGraph: {
      title: property.title,
      description: `${property.property_type} in ${property.city}`,
      images: property.images?.[0] ? [getImageUrl(property.images[0])] : [],
    },
  };
}

function fmt(p) {
  if (p >= 10000000) return `₹${(p / 10000000).toFixed(2)} Crore`;
  if (p >= 100000) return `₹${(p / 100000).toFixed(1)} Lakhs`;
  return `₹${p?.toLocaleString("en-IN")}`;
}

export default async function PropertyDetailPage({ params }) {
  const property = await getProperty(params.id);

  if (!property) {
    return (
      <>
        <Navbar />
        <div className="text-center py-24">
          <p className="text-6xl mb-4">🏚</p>
          <h1 className="text-2xl font-bold text-gray-700">
            Property Not Found
          </h1>
        </div>
        <Footer />
      </>
    );
  }

  const specs = [
    { l: "Property Type", v: property.property_type },
    {
      l: "Listing Type",
      v: property.listing_type === "rent" ? "For Rent" : "For Sale",
    },
    {
      l: "Bedrooms",
      v: property.bedrooms ? `${property.bedrooms} BHK` : "N/A",
    },
    { l: "Bathrooms", v: property.bathrooms || "N/A" },
    { l: "Area", v: property.area ? `${property.area} sq.ft` : "N/A" },
    { l: "City", v: property.city },
  ];

  return (
    <>
      <Navbar />
      <div className="bg-white border-b px-4 py-3 text-sm text-gray-500">
        <div className="max-w-6xl mx-auto">
          Home / Properties /{" "}
          <span className="text-gray-800 font-medium">{property.title}</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <ImageGallery images={property.images} title={property.title} />

          <div className="card p-6">
            <div className="flex flex-wrap justify-between items-start gap-3">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {property.title}
                </h1>
                <p className="text-gray-500 mt-1">
                  📍 {property.location ? `${property.location}, ` : ""}
                  {property.city}
                </p>
              </div>
              <p className="text-3xl font-bold" style={{ color: "#2962ff" }}>
                {fmt(property.price)}
              </p>
            </div>
          </div>

          <div className="card">
            <div className="card-header">Property Details</div>
            <div className="card-body grid grid-cols-2 md:grid-cols-3 gap-4">
              {specs.map((s) => (
                <div key={s.l} className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-1">{s.l}</p>
                  <p className="font-semibold text-gray-800">{s.v}</p>
                </div>
              ))}
            </div>
          </div>

          {property.description && (
            <div className="card">
              <div className="card-header">Description</div>
              <div className="card-body text-gray-600 leading-relaxed whitespace-pre-line">
                {property.description}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-5">
          <div className="card p-5">
            <h3 className="font-bold text-gray-800 mb-3">Owner Details</h3>
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold text-white"
                style={{ background: "#2962ff" }}
              >
                {property.owner_name?.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-gray-800">
                  {property.owner_name}
                </p>
                <p className="text-sm text-gray-500">Property Owner</p>
              </div>
            </div>
          </div>
          <InquiryForm
            propertyId={property.id}
            ownerName={property.owner_name}
          />
          <div className="alert alert-info">
            📅 Listed on{" "}
            {new Date(property.created_at).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>
        </div>
      </div>

      {property.similar?.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 pb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Similar Properties
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {property.similar.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      )}
      <Footer />
    </>
  );
}
