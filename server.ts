const server = Bun.serve({
  port: 3000,
  fetch(request) {
    const url = new URL(request.url);
    
    if (url.pathname === "/") {
      return new Response(`
<!DOCTYPE html>
<html>
<head>
    <title>grm.wtf</title>
    <style>
        body { 
            font-family: 'Courier New', monospace; 
            background: #1a1a1a; 
            color: #00ff41; 
            margin: 0; 
            padding: 20px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            text-align: center;
        }
        .ascii-art { 
            font-size: 12px; 
            line-height: 1.2; 
            white-space: pre; 
            color: #00ff41;
        }
        .message { 
            font-size: 24px; 
            margin: 20px 0; 
            text-shadow: 0 0 10px #00ff41;
        }
        .subtitle { 
            font-size: 16px; 
            opacity: 0.8; 
        }
    </style>
</head>
<body>
    <div class="ascii-art">
 ▄▄▄▄▄▄▄▄▄▄▄  ▄▄▄▄▄▄▄▄▄▄▄  ▄▄       ▄▄ 
▐░░░░░░░░░░░▌▐░░░░░░░░░░░▌▐░░▌     ▐░░▌
▐░█▀▀▀▀▀▀▀▀▀ ▐░█▀▀▀▀▀▀▀█░▌▐░▌░▌   ▐░▐░▌
▐░▌          ▐░▌       ▐░▌▐░▌▐░▌ ▐░▌▐░▌
▐░▌ ▄▄▄▄▄▄▄▄ ▐░█▄▄▄▄▄▄▄█░▌▐░▌ ▐░▐░▌ ▐░▌
▐░▌▐░░░░░░░░▌▐░░░░░░░░░░░▌▐░▌  ▐░▌  ▐░▌
▐░▌ ▀▀▀▀▀▀█░▌▐░█▀▀▀▀█░█▀▀ ▐░▌   ▀   ▐░▌
▐░▌       ▐░▌▐░▌     ▐░▌  ▐░▌       ▐░▌
▐░█▄▄▄▄▄▄▄█░▌▐░▌      ▐░▌ ▐░▌       ▐░▌
▐░░░░░░░░░░░▌▐░▌       ▐░▌▐░▌       ▐░▌
 ▀▀▀▀▀▀▀▀▀▀▀  ▀         ▀  ▀         ▀ 
    </div>
    <div class="message">Hello World from grm.wtf!</div>
    <div class="subtitle">Powered by Bun 🚀</div>
    <div class="subtitle">Server running on Ubuntu 24.04</div>
</body>
</html>
      `, {
        headers: {
          "Content-Type": "text/html",
        },
      });
    }
    
    return new Response("404 Not Found", { status: 404 });
  },
});

console.log(`🚀 Server running on port ${server.port}`);
console.log(`🌍 Visit http://grm.wtf to see your Hello World!`);