const express = require("express");
const http = require("http");
const path = require("path");

const app = express();
const server = http.createServer(app);
app.use(express.static(path.resolve('./public')))


app.get("/", (req, res, next) => {
  res.sendFile('/index.html')
});

server.listen(8080, () => {
  console.log(`Server has started on port: http://localhost:8080`);
});
