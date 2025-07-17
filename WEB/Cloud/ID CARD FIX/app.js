const express = require('express');
const morgan = require('morgan');
const fileUpload = require('express-fileupload');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
app.use(express.static('files'));

// Configure morgan for detailed logging
app.use(morgan('combined'));

// Middleware for file uploads
app.use(fileUpload());

// Endpoint matching your code snippet
app.post('/signature/load', (req, res) => {
    const { id, code, document_name } = req.query;
    const signature = req.files?.photo;

    if (!signature) {
        return res.status(400).send('No signature file uploaded.');
    }

    // Construct the file path
    const filename = document_name;
    const filePath = path.join(__dirname, '/files/files/signatures/', filename);


    // Ensure the directory exists
    fs.mkdirSync(path.dirname(filePath), { recursive: true });

    // Save the file
    signature.mv(filePath, err => {
        if (err) {
            return res.status(500).send(err);
        }
        res.send('Signature uploaded successfully.');
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
