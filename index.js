const express = require("express");
const http = require("http");
const path = require("path");
const {Server} = require('socket.io')

const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static(path.resolve("./public")));

app.get("/", (req, res, next) => {
  res.sendFile("/index.html");
});

io.on('connection', (socket)=>{
  socket.on("msgFromFrontend", (msg)=>{
    console.log(msg);
    io.emit("msgFromBackend", "Message from the backend")
  })
})

server.listen(8080, () => {
  console.log(`Server has started on port: http://localhost:8080`);
});
