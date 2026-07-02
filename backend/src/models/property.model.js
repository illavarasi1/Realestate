import { pool } from "../config/db.js";

const PropertyModel = {
  getAll: async ({
    city,
    type,
    minPrice,
    maxPrice,
    bedrooms,
    listing_type,
    sort,
    page = 1,
    limit = 10,
  }) => {
    const conditions = ["p.is_active=true"];
    const params = [];
    let i = 1;
    if (city) {
      conditions.push(
        `(LOWER(p.city) LIKE LOWER($${i}) OR LOWER(p.location) LIKE LOWER($${i}))`,
      );
      params.push(`%${city}%`);
      i++;
    }
    if (type) {
      conditions.push(`p.property_type=$${i++}`);
      params.push(type);
    }
    if (minPrice) {
      conditions.push(`p.price>=$${i++}`);
      params.push(+minPrice);
    }
    if (maxPrice) {
      conditions.push(`p.price<=$${i++}`);
      params.push(+maxPrice);
    }
    if (bedrooms) {
      conditions.push(`p.bedrooms=$${i++}`);
      params.push(+bedrooms);
    }
    if (listing_type) {
      conditions.push(`p.listing_type=$${i++}`);
      params.push(listing_type);
    }

    const where = "WHERE " + conditions.join(" AND ");
    const orderMap = {
      price_asc: "p.price ASC",
      price_desc: "p.price DESC",
      newest: "p.created_at DESC",
      oldest: "p.created_at ASC",
    };
    const orderBy = orderMap[sort] || "p.created_at DESC";
    const total = parseInt(
      (await pool.query(`SELECT COUNT(*) FROM properties p ${where}`, params))
        .rows[0].count,
    );

    params.push(+limit, (+page - 1) * +limit);
    const rows = (
      await pool.query(
        `
      SELECT p.id,p.title,p.price,p.city,p.location,p.property_type,p.listing_type,
             p.bedrooms,p.bathrooms,p.area,p.created_at,
             u.name AS owner_name,
             (SELECT image_url FROM property_images WHERE property_id=p.id LIMIT 1) AS cover_image
      FROM properties p LEFT JOIN users u ON u.id=p.owner_id
      ${where} ORDER BY ${orderBy} LIMIT $${i++} OFFSET $${i++}
    `,
        params,
      )
    ).rows;

    return {
      rows,
      total,
      page: +page,
      limit: +limit,
      totalPages: Math.ceil(total / +limit),
    };
  },

  getById: async (id) => {
    const r = await pool.query(
      `
      SELECT p.*, u.name AS owner_name, u.email AS owner_email, u.phone AS owner_phone
      FROM properties p LEFT JOIN users u ON u.id=p.owner_id
      WHERE p.id=$1 AND p.is_active=true
    `,
      [id],
    );
    if (!r.rows[0]) return null;
    const prop = r.rows[0];
    prop.images = (
      await pool.query(
        "SELECT image_url FROM property_images WHERE property_id=$1",
        [id],
      )
    ).rows.map((x) => x.image_url);
    return prop;
  },

  getSimilar: async (id, city, type, bedrooms, price) => {
    const r = await pool.query(
      `
      SELECT p.id,p.title,p.price,p.city,p.property_type,p.bedrooms,
             (SELECT image_url FROM property_images WHERE property_id=p.id LIMIT 1) AS cover_image
      FROM properties p
      WHERE p.city=$1 AND p.property_type=$2 AND p.id!=$3 AND p.is_active=true
        AND p.price BETWEEN $4 AND $5
      LIMIT 5
    `,
      [city, type, id, price * 0.8, price * 1.2],
    );
    return r.rows;
  },

  create: async ({
    owner_id,
    title,
    description,
    price,
    city,
    location,
    property_type,
    listing_type,
    bedrooms,
    bathrooms,
    area,
  }) => {
    const r = await pool.query(
      `
      INSERT INTO properties (owner_id,title,description,price,city,location,property_type,listing_type,bedrooms,bathrooms,area)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING *
    `,
      [
        owner_id,
        title,
        description,
        price,
        city,
        location,
        property_type,
        listing_type || "sale",
        bedrooms || null,
        bathrooms || null,
        area || null,
      ],
    );
    return r.rows[0];
  },

  addImages: async (property_id, urls) => {
    if (!urls.length) return;
    const vals = urls.map((_, idx) => `($1,$${idx + 2})`).join(",");
    await pool.query(
      `INSERT INTO property_images (property_id,image_url) VALUES ${vals}`,
      [property_id, ...urls],
    );
  },

  update: async (
    id,
    {
      title,
      description,
      price,
      city,
      location,
      property_type,
      listing_type,
      bedrooms,
      bathrooms,
      area,
    },
  ) => {
    const r = await pool.query(
      `
      UPDATE properties SET title=$1,description=$2,price=$3,city=$4,location=$5,
        property_type=$6,listing_type=$7,bedrooms=$8,bathrooms=$9,area=$10
      WHERE id=$11 RETURNING *
    `,
      [
        title,
        description,
        price,
        city,
        location,
        property_type,
        listing_type,
        bedrooms,
        bathrooms,
        area,
        id,
      ],
    );
    return r.rows[0];
  },

  delete: async (id) => pool.query("DELETE FROM properties WHERE id=$1", [id]),

  getByOwner: async (owner_id) => {
    const r = await pool.query(
      `
      SELECT p.*, (SELECT image_url FROM property_images WHERE property_id=p.id LIMIT 1) AS cover_image
      FROM properties p WHERE p.owner_id=$1 ORDER BY p.created_at DESC
    `,
      [owner_id],
    );
    return r.rows;
  },
};

export default PropertyModel;
