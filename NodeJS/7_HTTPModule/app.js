const http = require('http');

const server = http.createServer((req, res)=>{
    if(req.url == '/'){
        res.write('hello from NodeJS');
        res.end();
    }else{
        res.write('requesting from different domain');
        res.end();
    }
})

server.listen('3000');

setTimeout(()=>{
    server.close(()=>{
    console.log('server is closed');
})}, 5000);
