-- ============================================================
-- Real Estate Platform – Seed Data
-- Run AFTER schema.sql and indexes.sql
-- Default password for all: Admin@123 / Test@123
-- ============================================================

INSERT INTO users (name, email, password, phone, role) VALUES
('Admin User',   'admin@realestate.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9000000001', 'admin'),
('Ravi Kumar',   'ravi@example.com',     '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9876543210', 'user'),
('Priya Sharma', 'priya@example.com',    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '9123456789', 'user')
ON CONFLICT (email) DO NOTHING;

INSERT INTO properties (owner_id, title, description, price, city, location, property_type, listing_type, bedrooms, bathrooms, area) VALUES
(2, '3 BHK Luxury Apartment in Anna Nagar',  'Modern apartment with gym, pool, 24/7 security.',    9500000,  'Chennai',   'Anna Nagar',       'Apartment',  'sale', 3, 2, 1450),
(3, '4 BHK Villa with Private Pool',         'Villa with pool, garden, 4-car parking.',            35000000, 'Chennai',   'ECR',              'Villa',      'sale', 4, 4, 3200),
(2, 'Commercial Office – Prime Location',    'Prime office space in Koramangala IT hub.',          12000000, 'Bangalore', 'Koramangala',      'Commercial', 'rent', NULL, 2, 2100),
(3, '2 BHK Ready-to-Move Apartment',         'Well-maintained flat, modular kitchen.',              5200000,  'Mumbai',    'Andheri West',     'Apartment',  'sale', 2, 2, 980),
(2, 'PG for Working Professionals',          'Furnished PG with meals, WiFi, laundry.',            12000,    'Hyderabad', 'Hitech City',      'PG',         'rent', 1, 1, 180),
(3, 'Independent House with Terrace',        'East-facing vastu house, terrace garden.',           18500000, 'Delhi',     'Dwarka Sector 12', 'House',      'sale', 4, 3, 2400),
(2, 'DTCP Approved Residential Plot',        'Corner plot, clear title, gated layout.',             7800000,  'Chennai',   'Perungalathur',    'Plot',       'sale', NULL, NULL, 1200),
(3, '3 BHK Premium Builder Floor',           'Natural light, wooden flooring, modular kitchen.',   8900000,  'Delhi',     'Noida Sector 62',  'Apartment',  'sale', 3, 2, 1350)
ON CONFLICT DO NOTHING;

INSERT INTO inquiries (property_id, sender_id, owner_id, name, email, phone, message, status) VALUES
(1, 3, 2, 'Priya Sharma', 'priya@example.com', '9123456789', 'Interested in this 3BHK. Can we schedule a visit?', 'replied'),
(2, 2, 3, 'Ravi Kumar',   'ravi@example.com',  '9876543210', 'Is the villa price negotiable?',                    'read'),
(4, 2, 3, 'Ravi Kumar',   'ravi@example.com',  '9876543210', 'Please share more photos and maintenance charges.', 'pending')
ON CONFLICT DO NOTHING;
