import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

(async () => {
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query("SELECT DATABASE() AS db;");
    console.log("✅ Koneksi ke database berhasil!");
    console.log("📚 Database aktif:", rows[0].db);
    conn.release();
  } catch (err) {
    console.error("❌ Gagal konek ke database:", err.message);
  }
})();

export default pool; 