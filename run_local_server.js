const { exec } = require('child_process');

const PORT = 8080;

// Start http-server in the background
const server = exec(`http-server -p ${PORT}`, (error, stdout, stderr) => {
  if (error) {
    console.error(`Server error: ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`Server stderr: ${stderr}`);
    return;
  }
  console.log(`Server stdout: ${stdout}`);
});

// Wait a moment, then open the browser using the system's open command
setTimeout(() => {
  // macOS: 'open', Windows: 'start', Linux: 'xdg-open'
  const startCmd = process.platform === 'darwin'
    ? 'open'
    : process.platform === 'win32'
    ? 'start'
    : 'xdg-open';
  exec(`${startCmd} http://localhost:${PORT}/index.html`);
}, 1500);

// Optional: Stop server on exit
process.on('SIGINT', () => {
  server.kill();
  process.exit();
});