require("dotenv").config();
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const http = require(
  "http"
);

const { Server } = require(
  "socket.io"
);

const connectDB = require(
  "./config/db"
);

const app = require(
  "./app"
);

connectDB();

const server =
  http.createServer(app);

const io = new Server(
  server,
  {
    cors: {
      origin: "*",
    },
  }
);

app.set("io", io);

io.on(
  "connection",
  (socket) => {
    console.log(
      "User Connected:",
      socket.id
    );

    socket.on(
      "disconnect",
      () => {
        console.log(
          "User Disconnected"
        );
      }
    );
  }
);

const PORT =
  process.env.PORT ||
  5000;

server.listen(
  PORT,
  () => {
    console.log(
      `Server running on port ${PORT}`
    );
  }
);