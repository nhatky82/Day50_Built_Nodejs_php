// src/index.js
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware phục vụ file tĩnh (HTML/CSS/JS nếu có)
app.use(express.static('public'));

// Route chính
app.get('/', (req, res) => {
    res.send(`
        <html>
            <head>
                <title>My NodeJS Website</title>
            </head>
            <body>
                <h1>Welcome to My NodeJS Website!</h1>
                <p>Built by Jenkins pipeline</p>
            </body>
        </html>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
