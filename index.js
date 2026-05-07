const WebSocket = require("ws");
const pty = require("node-pty");
const os = require("os");

function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name in interfaces) {
    for (const net of interfaces[name]) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return "localhost";
}

const PORT = 3000;
const SERVER_IP = getLocalIP();
const wss = new WebSocket.Server({ port: PORT });

console.log(`Server running on ws://${SERVER_IP}:${PORT}`);
console.log(`Share this address with clients on the same network`);

const shell = process.platform === "win32" ? "cmd.exe" : "zsh";
const clients = new Set();

wss.on("connection", (ws) => {
  const clientNumber = clients.size + 1;

  console.log(`\r\nClient ${clientNumber} connected`);

  const terminal = pty.spawn(shell, [], {
    name: "xterm-color",
    cols: 150,
    rows: 30,
    cwd: process.env.HOME,
    env: process.env,
  });

  const session = {
    id: clientNumber,
    ws,
    terminal,
  };
  
  clients.add(session);

  terminal.onData((data) => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(data);
    }
  });

  ws.on("message", (msg) => {
    terminal.write(msg.toString());
  });

  ws.on("close", () => {
    clients.delete(session);
    terminal.kill();

    console.log(`\r\nClient ${session.id} disconnected`);
    console.log(`Active clients: ${clients.size}`);
  });

  ws.on("error", (err) => {
    clients.delete(session);
    terminal.kill();

    console.error(`Client ${session.id} error:`, err.message);
  });
});