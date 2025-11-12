import express from 'express';
import dotenv from 'dotenv';
import pool from '../config/db.js';
dotenv.config();

const app = express();
app.use(express.json());

app.get('/', (request, response) => {
  return response.json({
    message: "Hello World",
    subject: "Manajemen Basis Data",
  });
});

// app.post('/login');
// app.post('/register');

// API untuk login anggota

app.post('/api/loginAnggota',async (req, res) => {
  const { email, password } = req.body;

  try {
    const [rows] = await pool.query(
      'CALL LoginAnggota(?, ?)',
      [email, password]
    );

    const data = rows[0][0];

    return res.status(200).json({
      message: "Login berhasil diproses",
      data: data,
    });
  } catch (error) {
    console.error("Error processing transaction:", error);
    return res.status(500).json({
      error: "Internal Server Error"    
    });
  }
})


// API untuk registrasi anggota

app.post('/api/registrasiAnggota', async (req, res) => {
  const { nama, alamat, no_hp, email, password} = req.body;
  const tanggal_daftar = new Date().toISOString().split('T')[0]; // format YYYY-MM-DD

  try {
    const [rows] = await pool.query(
      'CALL TambahAnggota(?, ?, ?, ?, ?, ?)',
      [nama, alamat, no_hp, email, password, tanggal_daftar]
    );

    const data = rows[0][0];

    return res.status(201).json({
      message: "Registrasi berhasil diproses",
      data: data,
    });
  } catch (error) {
    console.error("Error processing transaction:", error);
    return res.status(500).json({
      error: "Internal Server Error"
    });
  }
})

// API untuk melihat info anggota
app.get('/api/infoAnggota/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query(
      'CALL GetAnggotaInfo(?)',
      [id]
    );

    const data = rows[0];

    return res.status(200).json({
      message: "Info anggota retrieved successfully",
      data: data,
    });
  } catch (error) {
    console.error("Error fetching anggota info:", error);
    return res.status(500).json({
      error: "Internal Server Error"
    });
  }
})

// API untuk melihat daftar buku

app.get('/api/daftarBuku', async (req, res) => {
  try {
    const [result] = await pool.query('CALL LihatDaftarBuku()');
    const data = result[0];
    
    return res.status(200).json({
      message: "Daftar buku retrieved successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error fetching books:", error);
    return res.status(500).json({
      error: "Internal Server Error"
    });
  }
})

// API untuk melihat detail peminjaman

app.get('/api/detailPeminjaman', async (req, res) => {
  try {
    const [result] = await pool.query('CALL GetDetailPeminjaman()');
    const data = result[0];
    
    return res.status(200).json({
      message: "Detail Peminjaman retrieved successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error fetching peminjaman:", error);
    return res.status(500).json({
      error: "Internal Server Error"
    });
  }
})



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server is running on http://localhost:" + PORT);
});