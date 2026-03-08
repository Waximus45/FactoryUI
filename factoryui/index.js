const HTTPServer = require('./httpserver');
const fs = require('node:fs/promises');
const path = require('node:path');

const hostname = 'localhost';
const port = '3000';

const workdir = path.resolve(`${__dirname}/../`);

const server = new HTTPServer(port, hostname);

server.get('/', (req, res) => {
  fs.open(path.resolve(`${workdir}/client/index.html`))
    .then(file => {
      file.readFile('utf-8')
        .then(data => {
          res.writeHead(200, { 'Content-Type': 'text/html' });
          res.end(data);
        })
        .catch(err => {
          console.error(`Can't read file: ${workdir}/client/index.html`);
          res.writeHead(500);
          res.end();
        })
        .finally(() => {
          file.close();
        });
    });
});

server.start();