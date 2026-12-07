// PostToolUse: verifica que el JS inline de index.html compile.
const fs = require('fs'), path = require('path'), vm = require('vm');
const file = path.join(process.env.CLAUDE_PROJECT_DIR || process.cwd(), 'index.html');
if (!fs.existsSync(file)) process.exit(0);
const html = fs.readFileSync(file, 'utf8');
const re = /<script>([\s\S]*?)<\/script>/g;
let m, n = 0;
while ((m = re.exec(html))) {
  n++;
  try { new vm.Script(m[1], { filename: `index.html <script #${n}>` }); }
  catch (err) {
    console.error(`Error de sintaxis en el JS de index.html: ${err.message}`);
    process.exit(2); // el mensaje vuelve a Claude para que lo corrija
  }
}
