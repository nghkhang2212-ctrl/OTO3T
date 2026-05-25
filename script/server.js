const express = require('express');
const sql = require('mssql');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Cấu hình dùng tài khoản SQL (sa) để chắc chắn kết nối được
const config = {
    user: 'sa', 
    password: '123456', // Thay bằng mật khẩu bạn đặt ở Bước 1
    server: 'localhost', 
    database: 'ThietkeWeb', 
    options: {
        encrypt: false, 
        trustServerCertificate: true
    },
    port: 1433
};

app.post('/contact', async (req, res) => {
    try {
        let pool = await sql.connect(config);[cite: 12]
        await pool.request()
            .input('name', sql.NVarChar, req.body.name)
            .input('email', sql.VarChar, req.body.email)
            .input('phone', sql.VarChar, req.body.phone)
            .input('message', sql.NVarChar, req.body.message)
            .query('INSERT INTO LienHe (HoTen, Email, SoDienThoai, LoiNhan) VALUES (@name, @email, @phone, @message)');[cite: 12]
        
        res.status(200).send({ status: "success" });[cite: 12]
    } catch (err) {
        console.error("Lỗi:", err.message);
        res.status(500).send({ status: "error", message: err.message });
    }
});

app.listen(3000, () => console.log('Server SQL đang chạy tại port 3000...'));[cite: 12]