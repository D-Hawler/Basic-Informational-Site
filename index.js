const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs");

const server = http.createServer((req, res) => {
  const reqPath = new URL(req.url, "http://localhost").pathname;
  const pathArr = ["/", "/about", "/contact-me"];
  let newPath;

  if (reqPath === "/style.css") {
    const fullPath = path.join(__dirname, `public/${reqPath}`);

    fs.readFile(fullPath, (err, data) => {
      if (err) return console.log(`ERROR: ${err}`);

      res.writeHead(200, { "Content-Type": "text/css" });
      res.end(data);
    });
  } else {
    if (pathArr.some((path) => path === reqPath)) {
      if (reqPath === "/") {
        newPath = "index";
      } else {
        newPath = reqPath;
      }
    } else {
      newPath = "404";
    }

    const fullPath = path.join(__dirname, `pages/${newPath}.html`);

    fs.readFile(fullPath, (err, data) => {
      if (err) return console.log(`ERROR: ${err}`);

      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
  }
});

server.listen(8000, () => {
  console.log("The server is running at http://localhost:8000");
});
