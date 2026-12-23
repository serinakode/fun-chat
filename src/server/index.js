var app = require("express")();
var http = require("http").createServer(app);
// Socket.IO 3+ refuses cross-origin clients unless the origin is listed.
var io = require("socket.io")(http, {
  cors: { origin: process.env.CLIENT_ORIGIN || "http://localhost:3000" },
});

io.on("connection", (socket) => {
  console.log("a user connected");
  socket.on("chat message", (msg) => {
    console.log("message: " + JSON.stringify(msg));
    io.emit("chat message", msg);
  });
});

http.listen(3001, () => {
  console.log("listening on *:3001");
});
