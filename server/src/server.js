const http = require('http');
const app = require('./app');

const PORT = 3007;

const server = http.createServer(app);

server.listen(PORT, () => {
  console.log(`mmath.xyz runnning... on port ${PORT}`);
});
