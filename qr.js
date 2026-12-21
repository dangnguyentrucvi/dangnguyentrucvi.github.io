// Small QR encoder: byte mode, error correction M, versions 1–10 (up to 213 bytes).
window.makeQR = (text) => {
  const ECC = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
  const BLOCKS = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5];
  const TOTAL = [26, 44, 70, 100, 134, 172, 196, 242, 292, 346];
  const ALIGN = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
  const bytes = [...new TextEncoder().encode(text)];

  let v = 0;
  const capacity = (i) => TOTAL[i] - ECC[i] * BLOCKS[i];
  while (v < 10 && capacity(v) * 8 < 4 + (v >= 9 ? 16 : 8) + bytes.length * 8) v++;
  if (v === 10) return null;

  // Data bits
  const bits = [];
  const push = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  push(4, 4);
  push(bytes.length, v >= 9 ? 16 : 8);
  bytes.forEach((b) => push(b, 8));
  const cap = capacity(v) * 8;
  push(0, Math.min(4, cap - bits.length));
  while (bits.length % 8) bits.push(0);
  for (let pad = 0xec; bits.length < cap; pad ^= 0xec ^ 0x11) push(pad, 8);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(""), 2));

  // Reed–Solomon
  const mul = (a, b) => {
    let r = 0;
    for (let i = 7; i >= 0; i--) { r = (r << 1) ^ ((r >> 7) * 0x11d); r ^= ((b >> i) & 1) * a; }
    return r;
  };
  const ecLen = ECC[v];
  const gen = Array(ecLen).fill(0);
  gen[ecLen - 1] = 1;
  for (let i = 0, root = 1; i < ecLen; i++, root = mul(root, 2))
    for (let j = 0; j < ecLen; j++) { gen[j] = mul(gen[j], root); if (j + 1 < ecLen) gen[j] ^= gen[j + 1]; }
  const ecOf = (block) => {
    const rem = Array(ecLen).fill(0);
    for (const b of block) { const f = b ^ rem.shift(); rem.push(0); gen.forEach((g, i) => { rem[i] ^= mul(g, f); }); }
    return rem;
  };
  const n = BLOCKS[v], shortLen = Math.floor(data.length / n), longFrom = n - (data.length % n);
  const blocks = [];
  for (let i = 0, k = 0; i < n; i++) { const len = shortLen + (i >= longFrom ? 1 : 0); blocks.push(data.slice(k, k + len)); k += len; }
  const ecs = blocks.map(ecOf), stream = [];
  for (let i = 0; i <= shortLen; i++) blocks.forEach((b) => { if (i < b.length) stream.push(b[i]); });
  for (let i = 0; i < ecLen; i++) ecs.forEach((e) => stream.push(e[i]));

  // Fixed patterns
  const size = 21 + v * 4;
  const grid = Array.from({ length: size }, () => Array(size).fill(false));
  const fixed = Array.from({ length: size }, () => Array(size).fill(false));
  const set = (x, y, on) => { if (x >= 0 && y >= 0 && x < size && y < size) { grid[y][x] = !!on; fixed[y][x] = true; } };
  for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]])
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); set(cx + dx, cy + dy, d !== 2 && d !== 4); }
  const al = ALIGN[v], last = al.length - 1;
  al.forEach((cx, i) => al.forEach((cy, j) => {
    if ((i === 0 && j === 0) || (i === 0 && j === last) || (i === last && j === 0)) return;
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }));
  const format = (mask) => {
    let rem = mask;
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
    const f = ((mask << 10) | rem) ^ 0x5412, bit = (i) => (f >> i) & 1;
    for (let i = 0; i <= 5; i++) set(8, i, bit(i));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
    set(8, size - 8, 1);
  };
  format(0);
  if (v >= 6) {
    let rem = v + 1;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
    const info = ((v + 1) << 12) | rem;
    for (let i = 0; i < 18; i++) { const a = size - 11 + (i % 3), b = Math.floor(i / 3); set(a, b, (info >> i) & 1); set(b, a, (info >> i) & 1); }
  }

  // Data, zigzag from the bottom right
  let k = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let s = 0; s < size; s++) for (let j = 0; j < 2; j++) {
      const x = right - j, y = ((right + 1) & 2) === 0 ? size - 1 - s : s;
      if (!fixed[y][x] && k < stream.length * 8) { grid[y][x] = !!((stream[k >> 3] >> (7 - (k & 7))) & 1); k++; }
    }
  }

  // Mask with the fewest long runs and 2×2 blocks
  const MASK = [
    (x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3,
    (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => ((x * y) % 2) + ((x * y) % 3),
    (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2, (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2,
  ];
  const apply = (m) => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && MASK[m](x, y) === 0) grid[y][x] = !grid[y][x]; };
  const score = () => {
    let p = 0;
    for (const at of [(a, b) => grid[a][b], (a, b) => grid[b][a]])
      for (let a = 0; a < size; a++) for (let b = 1, run = 1; b < size; b++) { run = at(a, b) === at(a, b - 1) ? run + 1 : 1; if (run === 5) p += 3; else if (run > 5) p++; }
    for (let y = 1; y < size; y++) for (let x = 1; x < size; x++) if (grid[y][x] === grid[y - 1][x] && grid[y][x] === grid[y][x - 1] && grid[y][x] === grid[y - 1][x - 1]) p += 3;
    return p;
  };
  let best = 0, bestScore = Infinity;
  for (let m = 0; m < 8; m++) { format(m); apply(m); const s = score(); if (s < bestScore) { best = m; bestScore = s; } apply(m); }
  format(best);
  apply(best);
  return grid;
};
