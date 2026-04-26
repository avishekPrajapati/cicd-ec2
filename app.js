const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);

  // Health check endpoint
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok" }));
  }

  // Main page
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=UTF-8" });

    return res.end(`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>DevOps Architecture</title>
  <style>
    body {
      font-family: Arial;
      background: linear-gradient(to right, #0f2027, #203a43, #2c5364);
      color: white;
      text-align: center;
      padding: 20px;
    }
    h2 { margin-top: 40px; }

    .row {
      display: flex;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      gap: 15px;
      margin-top: 20px;
    }

    .box {
      background: rgba(255,255,255,0.1);
      padding: 15px;
      border-radius: 8px;
      width: 170px;
    }

    .arrow { font-size: 24px; }
  </style>
</head>

<body>

<h1>🚀 DevOps Architecture</h1>

<h2>🏗️ Infrastructure (One-Time Setup)</h2>
<div class="row">
  <div class="box">Terraform</div>
  <div class="arrow">➡️</div>
  <div class="box">AWS EC2 Instance</div>
</div>

<h2>⚙️ CI/CD Deployment Flow</h2>
<div class="row">
  <div class="box">V2</div>
  <div class="arrow">➡️</div>

  <div class="box">👨‍💻 Developer</div>
  <div class="arrow">➡️</div>

  <div class="box">📦 GitLab Repo</div>
  <div class="arrow">➡️</div>

  <div class="box">⚙️ CI/CD Pipeline</div>
  <div class="arrow">➡️</div>

  <div class="box">🐳 Docker Build</div>
  <div class="arrow">➡️</div>

  <div class="box">🔐 SSH to EC2</div>
  <div class="arrow">➡️</div>

  <div class="box">☁️ EC2 (Run Container)</div>
</div>

<p style="margin-top:40px;">
Deployed via CI/CD • Infrastructure via Terraform
</p>

<p><b>Time:</b> ${new Date().toLocaleString()}</p>

</body>
</html>`);
  }

  // Handle unknown routes
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 Not Found");
});

// Start server
server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});

// Error handling
process.on("uncaughtException", (err) => {
  console.error("Unhandled Error:", err);
});