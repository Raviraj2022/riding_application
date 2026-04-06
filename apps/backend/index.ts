// console.log("Hello via Bun!");
import express from "express";
import userRoute from "./src/routes/auth.routes"
import rideRoute from "./src/routes/rider.routes"

import http from "http";
import { WebSocketServer } from "ws";
import cors from "cors"
import { handleSocket } from "./src/websocket/newSocket";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", userRoute);
app.use("/auth", rideRoute);

// 👇 create HTTP server
const server = http.createServer(app);

// 👇 attach WebSocket
const wss = new WebSocketServer({ server });

// handle connections
wss.on("connection", (ws: WebSocket) => {
  
  console.log("Client connected");
 
  handleSocket(ws);
});

// app.listen("3000", ()=>{
//     console.log("app is runnning")
// });
server.listen(8080, () => {
  console.log("Server running on port 8080");
});