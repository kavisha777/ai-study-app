const express = require('express');
const multer = require('multer');
const pdf = require('pdf-parse');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());

// Setup file upload
const upload = multer({ dest: 'uploads/' });

// Upload endpoint
app.post('/upload', upload.single('pdf'), async (req, res) => {
    try {
        const fs = require('fs');
        const dataBuffer = fs.readFileSync(req.file.path);
        const data = await pdf(dataBuffer);
        res.json({ text: data.text });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));