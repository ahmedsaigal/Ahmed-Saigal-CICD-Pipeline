const http = require('http');

http.createServer((req,res)=>{
    res.writeHead(200);
    res.end('Hello from Ahmed CI/CD Pipeline');
}).listen(3000);
