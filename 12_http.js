const http = require('http');

const server = http.createServer((req, res) => {
    if(req.url === '/'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('Welcome to the Home Page!\n');
        return;
    }
    if(req.url === '/about'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end('About Us Page\n');
        return;
    }
});
server.listen(3000), () => {
    console.log('Server running at http://localhost:3000/')};