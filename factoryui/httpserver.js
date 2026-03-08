const http = require('node:http');

class HTTPServer {
  constructor(port, host = 'localhost') {
    this.port = port;
    this.host = host;
    this.server = http.createServer(this.requestHandler.bind(this));
    this.routes = {
      'GET': new Map(),
      'POST': new Map()
    };
  }

  /**
   * The main request handler for the server.
   * @param {http.IncomingMessage} req 
   * @param {http.ServerResponse} res 
   */
  requestHandler(req, res) {
    try {
      let route = this.routes[req.method].get(req.url);
      
      if (route) {
        route.apply(this, [req, res]);
      } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
      }
    } catch {
      res.writeHead(400);
      res.end();
    }
  }

  /**
   * Add GET route to server.
   * @param {String} url - The URL path.
   * @param {function(http.IncomingMessage, http.ServerResponse): void} handler - The function to call for this route.
   */
  get(url, handler) {
    this.routes['GET'].set(url, handler);
  }

  /**
   * Add POST route to server.
   * @param {String} url - The URL path.
   * @param {function(http.IncomingMessage, http.ServerResponse): void} handler - The function to call for this route.
   */
  post(url, handler) {
    this.routes['POST'].set(url, handler);
  }

  start() {
    this.server.listen(this.port, this.host, () => {
      console.log(`Server running on http://${this.host}:${this.port}/`);
    });
  }

  stop() {
    this.server.close(() => {
      console.log('Server stopped.');
    });
  }
}

module.exports = HTTPServer;