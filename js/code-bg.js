let fxLevel = 'high';

(function initPurpleCodeCanvas() {
  const canvas = document.getElementById('code-bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let snippets = [];
  let nodes = [];
  let pulses = [];

  const codeTokens = [
    'const dev = "Cristopher";',
    'public class Program { }',
    '<section class="bio" />',
    'git commit -m "feat: ui"',
    '01001001 01001110',
    'SELECT * FROM proyectos;',
    'npm run build',
    'if (aprendiendo) { crecer(); }',
    'dotnet run',
    '10110100 11001010',
    'return true;',
    'async function init()'
  ];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createElements();
  }

  function createElements() {
    const isMobile = width < 640;
    const snippetCount = isMobile ? 11 : 18;
    const nodeCount = isMobile ? 9 : 15;

    snippets = Array.from({ length: snippetCount }, () => ({
      text: codeTokens[Math.floor(Math.random() * codeTokens.length)],
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -(0.12 + Math.random() * 0.25),
      fontSize: isMobile ? 10 : 11.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.018,
      colorType: Math.random() > 0.45 ? 'neon' : 'lavender'
    }));

    nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: 1.7
    }));

    pulses = [];
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    const mult = fxLevel === 'high' ? 1 : 0.25;
    const maxDist = width < 640 ? 170 : 230;
    const links = [];
    const seenPairs = new Set();

    // 1. Mover nodos despacio
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx * (fxLevel === 'high' ? 1 : 0.4);
      n.y += n.vy * (fxLevel === 'high' ? 1 : 0.4);

      if (n.x < 0) { n.x = 0; n.vx *= -1; }
      if (n.x > width) { n.x = width; n.vx *= -1; }
      if (n.y < 0) { n.y = 0; n.vy *= -1; }
      if (n.y > height) { n.y = height; n.vy *= -1; }
    }

    // 2. Conectar cada nodo solo con hasta 2 vecinos cercanos (evita marañas)
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const nearest = nodes
        .map((other, idx) => ({ idx, other, dist: Math.hypot(n.x - other.x, n.y - other.y) }))
        .filter((item) => item.idx !== i && item.dist < maxDist)
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 2);

      for (const item of nearest) {
        const key = i < item.idx ? `${i}-${item.idx}` : `${item.idx}-${i}`;
        if (seenPairs.has(key)) continue;
        seenPairs.add(key);

        const alpha = (1 - item.dist / maxDist) * 0.26 * mult;
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(item.other.x, item.other.y);
        ctx.strokeStyle = `rgba(168, 85, 247, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();

        links.push({ from: n, to: item.other });
      }
    }

    // 3. Dibujar nodos
    for (const n of nodes) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(216, 180, 254, ${(0.55 * mult).toFixed(3)})`;
      ctx.fill();
    }

    // 4. Crear corrientes tranquilas
    const spawnChance = fxLevel === 'high' ? 0.025 : 0.008;
    if (links.length > 0 && pulses.length < 6 && Math.random() < spawnChance) {
      const link = links[Math.floor(Math.random() * links.length)];
      pulses.push({
        from: link.from,
        to: link.to,
        progress: 0,
        speed: 0.004 + Math.random() * 0.004
      });
    }

    // 5. Dibujar corrientes a velocidad relajada
    for (let i = pulses.length - 1; i >= 0; i--) {
      const p = pulses[i];
      p.progress += p.speed * (fxLevel === 'high' ? 1 : 0.5);

      if (p.progress >= 1) {
        pulses.splice(i, 1);
        continue;
      }

      const px = p.from.x + (p.to.x - p.from.x) * p.progress;
      const py = p.from.y + (p.to.y - p.from.y) * p.progress;
      const tail = Math.max(0, p.progress - 0.16);
      const tx = p.from.x + (p.to.x - p.from.x) * tail;
      const ty = p.from.y + (p.to.y - p.from.y) * tail;

      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(px, py);
      ctx.strokeStyle = `rgba(243, 232, 255, ${(0.85 * mult).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(px, py, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${(0.9 * mult).toFixed(3)})`;
      ctx.fill();
    }

    // 6. Dibujar códigos flotantes
    for (const s of snippets) {
      s.phase += s.speed;
      s.y += s.vy * (fxLevel === 'high' ? 1 : 0.45);

      if (s.y < -24) {
        s.y = height + 24;
        s.x = Math.random() * width;
        s.text = codeTokens[Math.floor(Math.random() * codeTokens.length)];
      }

      const blink = Math.pow((Math.sin(s.phase) + 1) * 0.5, 1.6);
      const alpha = (0.04 + blink * 0.24) * mult;

      ctx.font = `500 ${s.fontSize}px "JetBrains Mono", monospace`;
      ctx.fillStyle =
        s.colorType === 'neon'
          ? `rgba(168, 85, 247, ${alpha.toFixed(3)})`
          : `rgba(192, 132, 252, ${alpha.toFixed(3)})`;
      ctx.fillText(s.text, s.x, s.y);
    }

    requestAnimationFrame(drawFrame);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  drawFrame();
})();