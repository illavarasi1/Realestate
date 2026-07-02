"use client";

export default function FilterSidebar({ filters, onChange }) {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="card p-5 sticky top-20">
      <h3 className="font-bold text-gray-800 mb-4">Filters</h3>

      <div className="form-group">
        <label className="form-label">City</label>
        <input
          className="form-control"
          value={filters.city || ""}
          onChange={(e) => update("city", e.target.value)}
          placeholder="e.g. Chennai"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Property Type</label>
        <select
          className="form-control"
          value={filters.type || ""}
          onChange={(e) => update("type", e.target.value)}
        >
          <option value="">All Types</option>
          {["Apartment", "Villa", "House", "Plot", "Commercial", "PG"].map(
            (t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ),
          )}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Listing Type</label>
        <select
          className="form-control"
          value={filters.listing_type || ""}
          onChange={(e) => update("listing_type", e.target.value)}
        >
          <option value="">Buy or Rent</option>
          <option value="sale">For Sale</option>
          <option value="rent">For Rent</option>
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">Bedrooms</label>
        <select
          className="form-control"
          value={filters.bedrooms || ""}
          onChange={(e) => update("bedrooms", e.target.value)}
        >
          <option value="">Any</option>
          {[1, 2, 3, 4, 5].map((b) => (
            <option key={b} value={b}>
              {b} BHK
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2 form-group">
        <div>
          <label className="form-label">Min ₹</label>
          <input
            type="number"
            className="form-control"
            value={filters.minPrice || ""}
            onChange={(e) => update("minPrice", e.target.value)}
          />
        </div>
        <div>
          <label className="form-label">Max ₹</label>
          <input
            type="number"
            className="form-control"
            value={filters.maxPrice || ""}
            onChange={(e) => update("maxPrice", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
