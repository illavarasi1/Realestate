"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { propertyService } from "../services/property.service";
import Input from "./Input";
import Button from "./Button";

const TYPES = ["Apartment", "Villa", "House", "Plot", "Commercial", "PG"];

export default function PropertyForm({ existing = null }) {
  const router = useRouter();
  const isEdit = !!existing;
  const [form, setForm] = useState({
    title: existing?.title || "",
    description: existing?.description || "",
    price: existing?.price || "",
    city: existing?.city || "",
    location: existing?.location || "",
    property_type: existing?.property_type || "Apartment",
    listing_type: existing?.listing_type || "sale",
    bedrooms: existing?.bedrooms || "",
    bathrooms: existing?.bathrooms || "",
    area: existing?.area || "",
  });
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (v !== "") fd.append(k, v);
      });
      images.forEach((img) => fd.append("images", img));
      if (isEdit) {
        await propertyService.update(existing.id, fd);
        setSuccess("Property updated successfully!");
      } else {
        await propertyService.create(fd);
        setSuccess("Property added successfully!");
      }
      setTimeout(() => router.push("/dashboard"), 1200);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to save property.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        <div className="card-header">Basic Information</div>
        <div className="card-body grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <Input
              label="Title *"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Luxury 3 BHK Apartment"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Property Type *</label>
            <select
              className="form-control"
              value={form.property_type}
              onChange={(e) =>
                setForm({ ...form, property_type: e.target.value })
              }
            >
              {TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Listing Type *</label>
            <select
              className="form-control"
              value={form.listing_type}
              onChange={(e) =>
                setForm({ ...form, listing_type: e.target.value })
              }
            >
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
          </div>
          <Input
            label="Price (₹) *"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />
          <Input
            label="City *"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            required
          />
          <Input
            label="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="e.g. Anna Nagar"
          />
        </div>
      </div>

      <div className="card">
        <div className="card-header">Property Details</div>
        <div className="card-body grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Bedrooms"
            type="number"
            value={form.bedrooms}
            onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
          />
          <Input
            label="Bathrooms"
            type="number"
            value={form.bathrooms}
            onChange={(e) => setForm({ ...form, bathrooms: e.target.value })}
          />
          <Input
            label="Area (sq.ft)"
            type="number"
            value={form.area}
            onChange={(e) => setForm({ ...form, area: e.target.value })}
          />
          <div className="md:col-span-3 form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-control resize-none"
              rows={5}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Describe your property..."
            />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">Upload Images</div>
        <div className="card-body">
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setImages(Array.from(e.target.files))}
            className="form-control text-sm"
          />
          <p className="text-xs text-gray-400 mt-2">
            Up to 10 images, max 5MB each.
          </p>
          {images.length > 0 && (
            <div className="flex gap-2 mt-3 flex-wrap">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={URL.createObjectURL(img)}
                  alt=""
                  className="h-20 w-28 object-cover rounded"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="submit" disabled={loading}>
          {loading ? "Saving…" : isEdit ? "Save Changes" : "Add Property"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.push("/dashboard")}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
