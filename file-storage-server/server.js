const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fileUpload = require('express-fileupload');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs-extra');

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for all routes
app.use(cors());

// Configure morgan for detailed logging
app.use(morgan('combined'));

// Middleware for JSON parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware for file uploads (express-fileupload for signature compatibility)
app.use(fileUpload());

// Ensure directories exist
const ensureDirectories = () => {
    const directories = [
        'files/signatures/ru',
        'files/signatures/en',
        'files/signatures/de',
        'files/business',
        'files/homes',
        'files/vehicles',
        'files/anims'
    ];

    directories.forEach(dir => {
        fs.ensureDirSync(path.join(__dirname, 'public', dir));
    });
};

// Initialize directories
ensureDirectories();

// Serve static files from public directory
app.use('/files', express.static(path.join(__dirname, 'public/files')));

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const { type, lang, prefix } = req.query;
        let uploadPath = '';

        switch (type) {
            case 'signature':
                uploadPath = `public/files/signatures/${lang || 'en'}`;
                break;
            case 'business':
                uploadPath = 'public/files/business';
                break;
            case 'home':
                uploadPath = 'public/files/homes';
                break;
            case 'vehicle':
                uploadPath = 'public/files/vehicles';
                break;
            case 'anim':
                uploadPath = 'public/files/anims';
                break;
            default:
                uploadPath = 'public/files/misc';
        }

        fs.ensureDirSync(path.join(__dirname, uploadPath));
        cb(null, path.join(__dirname, uploadPath));
    },
    filename: (req, file, cb) => {
        const { prefix, name } = req.query;
        const extension = path.extname(file.originalname);
        const baseName = name || path.basename(file.originalname, extension);
        const fileName = prefix ? `${prefix}${baseName}${extension}` : `${baseName}${extension}`;
        cb(null, fileName);
    }
});

const upload = multer({ 
    storage: storage,
    limits: {
        fileSize: 50 * 1024 * 1024 // 50MB limit
    },
    fileFilter: (req, file, cb) => {
        // Allow images and video files
        const allowedTypes = /jpeg|jpg|png|gif|webm|mp4|mov/;
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = allowedTypes.test(file.mimetype);

        if (mimetype && extname) {
            return cb(null, true);
        } else {
            cb(new Error('Only image and video files are allowed!'));
        }
    }
});

// Routes

// Health check
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'File storage server is running',
        timestamp: new Date().toISOString()
    });
});

// Get file info
app.get('/info/:type/:file', (req, res) => {
    const { type, file } = req.params;
    const { lang } = req.query;
    
    let filePath = '';
    
    switch (type) {
        case 'signature':
            filePath = path.join(__dirname, 'public/files/signatures', lang || 'en', file);
            break;
        case 'business':
            filePath = path.join(__dirname, 'public/files/business', file);
            break;
        case 'home':
            filePath = path.join(__dirname, 'public/files/homes', file);
            break;
        case 'vehicle':
            filePath = path.join(__dirname, 'public/files/vehicles', file);
            break;
        case 'anim':
            filePath = path.join(__dirname, 'public/files/anims', file);
            break;
        default:
            return res.status(400).json({ error: 'Invalid file type' });
    }

    fs.stat(filePath, (err, stats) => {
        if (err) {
            return res.status(404).json({ error: 'File not found' });
        }

        res.json({
            exists: true,
            size: stats.size,
            created: stats.birthtime,
            modified: stats.mtime,
            path: filePath.replace(__dirname, '').replace(/\\/g, '/')
        });
    });
});

// Upload endpoint
app.post('/upload', upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const fileUrl = `/files/${req.file.path.replace(__dirname + '\\public\\files\\', '').replace(/\\/g, '/')}`;
        
        res.json({
            success: true,
            message: 'File uploaded successfully',
            file: {
                filename: req.file.filename,
                originalname: req.file.originalname,
                size: req.file.size,
                url: fileUrl
            }
        });
    } catch (error) {
        res.status(500).json({ error: 'Upload failed', message: error.message });
    }
});

// Signature upload endpoint (compatible with CEF saveSignature function)
app.post('/signature/load', (req, res) => {
    const { lang, id, code, document_name } = req.query;
    const signature = req.files?.photo;

    if (!signature) {
        return res.status(400).send('No signature file uploaded.');
    }

    // Construct the file path matching the getSignatureURL pattern
    // Add .png extension to match what getSignatureURL expects
    const filename = document_name + '.png';
    const langFolder = lang || 'en';
    const filePath = path.join(__dirname, 'public/files/signatures', langFolder, filename);

    // Ensure the directory exists
    fs.mkdirSync(path.dirname(filePath), { recursive: true });

    // Save the file
    signature.mv(filePath, err => {
        if (err) {
            console.error('Signature upload error:', err);
            return res.status(500).send(err);
        }
        console.log(`Signature uploaded: ${filePath}`);
        res.send('Signature uploaded successfully.');
    });
});

// Delete file endpoint
app.delete('/delete/:type/:file', (req, res) => {
    const { type, file } = req.params;
    const { lang } = req.query;
    
    let filePath = '';
    
    switch (type) {
        case 'signature':
            filePath = path.join(__dirname, 'public/files/signatures', lang || 'en', file);
            break;
        case 'business':
            filePath = path.join(__dirname, 'public/files/business', file);
            break;
        case 'home':
            filePath = path.join(__dirname, 'public/files/homes', file);
            break;
        case 'vehicle':
            filePath = path.join(__dirname, 'public/files/vehicles', file);
            break;
        case 'anim':
            filePath = path.join(__dirname, 'public/files/anims', file);
            break;
        default:
            return res.status(400).json({ error: 'Invalid file type' });
    }

    fs.unlink(filePath, (err) => {
        if (err) {
            return res.status(404).json({ error: 'File not found or could not be deleted' });
        }
        res.json({ success: true, message: 'File deleted successfully' });
    });
});

// List files endpoint
app.get('/list/:type', (req, res) => {
    const { type } = req.params;
    const { lang } = req.query;
    
    let dirPath = '';
    
    switch (type) {
        case 'signature':
            dirPath = path.join(__dirname, 'public/files/signatures', lang || 'en');
            break;
        case 'business':
            dirPath = path.join(__dirname, 'public/files/business');
            break;
        case 'home':
            dirPath = path.join(__dirname, 'public/files/homes');
            break;
        case 'vehicle':
            dirPath = path.join(__dirname, 'public/files/vehicles');
            break;
        case 'anim':
            dirPath = path.join(__dirname, 'public/files/anims');
            break;
        default:
            return res.status(400).json({ error: 'Invalid file type' });
    }

    fs.readdir(dirPath, (err, files) => {
        if (err) {
            return res.status(500).json({ error: 'Could not read directory' });
        }

        const fileList = files.map(file => ({
            name: file,
            url: `/files/${type}${lang ? `/${lang}` : ''}/${file}`,
            extension: path.extname(file)
        }));

        res.json({ files: fileList });
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((error, req, res, next) => {
    console.error('Server error:', error);
    res.status(500).json({ 
        error: 'Internal server error',
        message: error.message 
    });
});

app.listen(PORT, () => {
    console.log(`📁 File Storage Server running on port ${PORT}`);
    console.log(`🌐 Server URL: http://localhost:${PORT}`);
    console.log(`📂 Files accessible at: http://localhost:${PORT}/files/`);
    console.log(`🏥 Health check: http://localhost:${PORT}/health`);
});

module.exports = app;
