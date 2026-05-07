# WebSocket Terminal Server

A real-time terminal sharing application built with Node.js and WebSockets. This project allows multiple clients to connect to a remote terminal server and interact with a shell environment over WebSocket connections.

## Features

- **WebSocket-based communication** - Efficient, bidirectional communication between server and clients
- **Multi-client support** - Multiple clients can connect simultaneously, each with their own terminal session
- **Cross-platform shell** - Automatically uses `zsh` on Unix/Linux and `cmd.exe` on Windows
- **Terminal emulation** - Full xterm-color terminal emulation support
- **Raw mode stdin** - Direct keyboard input passthrough for interactive terminal applications

## Project Structure

- `index.js` - WebSocket server that spawns and manages terminal sessions
- `client.js` - WebSocket client that connects to the server
- `package.json` - Project dependencies and metadata

## Installation

```bash
npm install
```

## Usage

### Start the Server

```bash
node index.js
```

The server will automatically display its local IP address and port when it starts.

### Connect a Client

On the same network, run:

```bash
SERVER_ADDRESS="ws://<server-ip>:3000" node client.js
```

Replace `<server-ip>` with the IP address displayed by the server.

Alternatively, if running on the same machine:

```bash
node client.js
```

The client will connect to the server and provide an interactive shell session.

**Keyboard shortcuts:**
- `Ctrl+C` - Disconnect from the server and exit

## Dependencies

- **ws** (^8.20.0) - WebSocket server and client
- **node-pty** (^1.1.0) - Node.js pseudo-terminal implementation

## How It Works

1. The server creates a pseudo-terminal (PTY) for each connected client
2. Data from the client's stdin is sent over WebSocket and written to the terminal
3. Terminal output is sent back to the client over WebSocket and displayed on stdout
4. Multiple clients can maintain independent terminal sessions simultaneously

## Configuration

In `index.js`, you can customize:
- **Port**: Change the WebSocket port (default: 3000)
- **Terminal dimensions**: Adjust `cols` and `rows` values
- **Shell**: Modify the `shell` variable to use a different shell
- **Working directory**: Change `cwd` in the terminal spawn options

## Network Requirements

- **Same Network**: Both server and client machines must be on the same network
- **Firewall Rules**: Ensure port 3000 is open and both machines can communicate
- **IP Address**: The server displays its IP address on startup; use this address when connecting clients
- **Session Isolation**: Each client connection gets an isolated terminal session

## Environment Variables

- `SERVER_ADDRESS` - The WebSocket address to connect to (default: `ws://localhost:3000`). Format: `ws://<ip>:<port>`
