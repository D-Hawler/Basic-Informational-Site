const express = require("express");
const app = express();

const path = require("node:path");

app.use(express.static("public"));

app.get(["/", "/about", "/contact-me"], (req, res) => {
  const file = req.path === "/" ? "index" : req.path;
  res.sendFile(path.join(__dirname, `pages/${file}.html`));
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "pages/404.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, (err) => {
  if (err) {
    throw err;
  }

  console.log(`The server is running at http://localhost:${PORT}`);
});
