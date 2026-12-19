const { spawn } = require('child_process');
const fs = require('fs');

const lt = spawn('npx', ['localtunnel', '--port', '8080']);
let output = '';

lt.stdout.on('data', (data) => {
  output += data.toString();
  console.log(data.toString());
  if (output.includes('https://')) {
    const match = output.match(/https:\/\/[a-z0-9\-]+\.loca\.lt/);
    if (match) {
      fs.writeFileSync('tunnel-url.txt', match[0]);
      console.log('\n✓ URL guardada en tunnel-url.txt');
    }
  }
});

lt.stderr.on('data', (data) => {
  console.error(data.toString());
});

lt.on('close', (code) => {
  console.log(`Proceso terminado con código ${code}`);
});

// Mantener el proceso vivo
setTimeout(() => {}, 3600000);
