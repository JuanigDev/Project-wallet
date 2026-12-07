// PreToolUse: bloquea escribir claves service_role u otros secretos.
let raw = '';
process.stdin.on('data', d => raw += d).on('end', () => {
  let input = {};
  try { input = JSON.parse(raw); } catch { process.exit(0); }
  const t = input.tool_input || {};
  const text = [t.content, t.new_string, ...(t.edits || []).map(e => e.new_string)]
    .filter(Boolean).join('\n');
  const bad = [];
  if (/sb_secret_[A-Za-z0-9_-]{10,}/.test(text)) bad.push('clave sb_secret_');
  if (/service_role/.test(text) && /eyJ[A-Za-z0-9_-]{20,}\./.test(text)) bad.push('JWT service_role');
  for (const tok of text.match(/eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g) || []) {
    try {
      const p = JSON.parse(Buffer.from(tok.split('.')[1], 'base64url').toString());
      if (p.role === 'service_role') bad.push('JWT con role=service_role');
    } catch {}
  }
  if (bad.length) {
    console.error(`Bloqueado: el contenido incluye ${[...new Set(bad)].join(', ')}. Nunca guardes secretos en el repo.`);
    process.exit(2);
  }
});
