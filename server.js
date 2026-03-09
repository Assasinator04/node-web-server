const http = require('http');

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello! My Node.js server is officially running.');
});

// THIS PART KEEPS THE SERVER OPEN
server.listen(3000, '127.0.0.1', () => {
  console.log('Server is running at http://127.0.0.1:3000/');
  console.log('DO NOT CLOSE THIS WINDOW or the server will stop.');
});