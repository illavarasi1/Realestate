import { pool } from "../config/db.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ImageModel = {
  getByProperty: async (property_id) => {
    const r = await pool.query(
      "SELECT * FROM property_images WHERE property_id=$1",
      [property_id],
    );
    return r.rows;
  },
  deleteById: async (id) => {
    const r = await pool.query(
      "SELECT image_url FROM property_images WHERE id=$1",
      [id],
    );
    if (r.rows[0]) {
      const filePath = path.join(__dirname, "../../", r.rows[0].image_url);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      await pool.query("DELETE FROM property_images WHERE id=$1", [id]);
    }
  },
};

export default ImageModel;
