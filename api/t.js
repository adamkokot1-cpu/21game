// Przekaźnik stołu online: trzyma w pamięci tylko ostatnią wiadomość każdej strony, najwyżej 15 s.
const T = globalThis.__k21 || (globalThis.__k21 = new Map());
const LIFE = 15000, MAX = 24000, ROOMS = 3000;
const read = req => new Promise((ok, no) => {
  if (req.body !== undefined) return ok(typeof req.body === 'string' ? req.body : Buffer.isBuffer(req.body) ? req.body.toString() : JSON.stringify(req.body));
  let s = ''; req.on('data', d => { s += d; if (s.length > MAX) { no(new Error('big')); req.destroy(); } }); req.on('end', () => ok(s)); req.on('error', no);
});
module.exports = async (req, res) => {
  const q = new URL(req.url, 'http://x').searchParams, c = q.get('c') || '', r = q.get('r');
  res.setHeader('Cache-Control', 'no-store'); res.setHeader('Content-Type', 'application/json');
  const end = (n, s) => { res.statusCode = n; res.end(s); };
  if (req.method !== 'POST' || !/^[a-z0-9]{6}$/.test(c) || (r !== 'h' && r !== 'g')) return end(400, '{}');
  let b; try { b = await read(req); if (b.length > MAX) throw 0; if (b) JSON.parse(b); } catch (e) { return end(400, '{}'); }
  const now = Date.now();
  if (T.size > 200) for (const [k, v] of T) if (now - v.t > LIFE) T.delete(k);
  if (b && b !== '{}') { if (!T.has(c + r) && T.size >= ROOMS) return end(503, '{}'); T.set(c + r, { t: now, s: b }); }
  const o = T.get(c + (r === 'h' ? 'g' : 'h'));
  end(200, o && now - o.t < LIFE ? o.s : '{}');
};
