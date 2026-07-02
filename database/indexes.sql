-- ============================================================
-- Real Estate Platform – Performance Indexes (50,000+ records)
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_properties_city         ON properties(city);
CREATE INDEX IF NOT EXISTS idx_properties_type         ON properties(property_type);
CREATE INDEX IF NOT EXISTS idx_properties_listing_type ON properties(listing_type);
CREATE INDEX IF NOT EXISTS idx_properties_price        ON properties(price);
CREATE INDEX IF NOT EXISTS idx_properties_bedrooms     ON properties(bedrooms);
CREATE INDEX IF NOT EXISTS idx_properties_owner        ON properties(owner_id);
CREATE INDEX IF NOT EXISTS idx_properties_active       ON properties(is_active);
CREATE INDEX IF NOT EXISTS idx_properties_created      ON properties(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_properties_city_type    ON properties(city, property_type);
CREATE INDEX IF NOT EXISTS idx_properties_city_price   ON properties(city, price);

CREATE INDEX IF NOT EXISTS idx_inquiries_property      ON inquiries(property_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_sender        ON inquiries(sender_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_owner         ON inquiries(owner_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_status        ON inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_created       ON inquiries(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_users_email             ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role              ON users(role);
CREATE INDEX IF NOT EXISTS idx_images_property         ON property_images(property_id);
CREATE INDEX IF NOT EXISTS idx_refresh_token           ON refresh_tokens(token);
