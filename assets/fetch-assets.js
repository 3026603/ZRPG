// Runs on `npm install` (Render build). Downloads open-licensed (MIT) three.js example assets
// into ./assets so the game serves them itself. Never fails the build.
const fs = require('fs'), path = require('path');
const base = fs.existsSync(path.join(__dirname, 'public')) ? path.join(__dirname, 'public') : __dirname;
const out = path.join(base, 'assets');
const T = 'https://raw.githubusercontent.com/mrdoob/three.js/r160/examples/';
const F = {
  'Soldier.glb': 'models/gltf/Soldier.glb', 'Xbot.glb': 'models/gltf/Xbot.glb',
  'grass.jpg': 'textures/terrain/grasslight-big.jpg', 'grass_n.jpg': 'textures/terrain/grasslight-big-nm.jpg',
  'brick.jpg': 'textures/brick_diffuse.jpg', 'night.hdr': 'textures/equirectangular/moonless_golf_1k.hdr'
};
(async () => {
  fs.mkdirSync(out, { recursive: true });
  for (const [n, u] of Object.entries(F)) {
    const f = path.join(out, n);
    if (fs.existsSync(f)) continue;
    try { const r = await fetch(T + u); if (!r.ok) throw new Error(r.status); fs.writeFileSync(f, Buffer.from(await r.arrayBuffer())); console.log('fetched', n); }
    catch (e) { console.log('skipped', n, String(e)); }
  }
})();
