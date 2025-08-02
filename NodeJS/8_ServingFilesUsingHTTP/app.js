const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res)=>{
    if (req.url === '/') {
        // const readStream = fs.createReadStream('./static/index.html');
        const readStream = fs.createReadStream('./static/example.json');
        // res.writeHead(200, {'Content-Type': 'text/html'});
        res.writeHead(200, {'Content-Type': 'application/json'});
        readStream.pipe(res);
    }
})

server.listen('3000');