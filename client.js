const WebSocket = require("ws");

const SERVER_ADDRESS = process.env.SERVER_ADDRESS || "ws://localhost:3000";
const ws = new WebSocket(SERVER_ADDRESS);

process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.setEncoding("utf8");

process.stdin.on("data", (key) => {
  if (key === "\u0003") {
    ws.close();
    process.exit();
  }

  if (ws.readyState === WebSocket.OPEN) {
    ws.send(key);
  }
});

ws.on("message", (data) => {
  process.stdout.write(data.toString());
});

ws.on("open", () => {
  process.stdout.write("Connected\r\n");
});

ws.on("close", () => {
  process.stdout.write("\r\nDisconnected\r\n");
  process.exit();
});