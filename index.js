const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let filePath = '';
    // Determine which file to serve based on URL
    switch (req.url) {
        case '/': 
            filePath = './index.html';
            break;
        case '/about': 
            filePath = './about.html';
            break;
        case '/contact-me':
            filePath = './contact-me.html';
            break;
        default: 
            filePath = './404.html';
            res.writeHead(404, { 'Content-Type': 'text/html' });
            break;
    }

    // Read and serve the HTML file 
    fs.readFile(filePath, (err, data) => {
        if (err) {
            // If there's an error reading the file, serve 404
            fs.readFile('./404.html', (err, data) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end('Internal Server Error');
                } else {
                    res.writeHead(404, { 'Content-Type': 'text/plain'});
                    res.end('404 Not Found\n' + data);
                }
            });
        } else {
            // Serve the requested file
            if (req.url === '/') {
                res.writeHead(200, { 'Content-Type': 'text/html' });
            } else if (req.url === '/about' || req.url === '/contact-me') {
                res.writeHead(200, { 'Content-Type': 'text/html' });
            }
            res.end(data);
        }
    });
});

    

const PORT = 8080;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Available routes:`);
    console.log(`  - http://localhost:${PORT}/ (index.html)`);
    console.log(`  - http://localhost:${PORT}/about (about.html)`);
    console.log(`  - http://localhost:${PORT}/contact-me (contact-me.html)`);
    console.log(`  - Any other route will show 404.html`);
});


