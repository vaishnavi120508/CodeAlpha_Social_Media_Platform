const express = require('express');
const path = require('path');
const app = express();
const PORT = 3001; // Using 3001 for Task 2

app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Social Media Platform running at http://localhost:${PORT}`);
});