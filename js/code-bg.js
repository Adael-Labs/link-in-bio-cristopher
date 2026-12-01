let fxLevel = 'high';

(function initPurpleCodeCanvas() {
  const canvas = document.getElementById('code-bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let snippets = [];
  let nodes = [];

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
    const snippetCount = width < 640 ? 11 : 18;
    const nodeCount = width < 640 ? 12 : 22;

    snippets = Array.from({ length: snippetCount }, () => ({
      text: codeTokens[Math.floor(Math.random() * codeTokens.length)],
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -(0.12 + Math.random() * 0.25),
      fontSize: width < 640 ? 10 : 11.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.018,
      colorType: Math.random() > 0.45 ? 'neon' : 'lavender'
    }));

    nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.02
    }));
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    const intensityMultiplier = fxLevel === 'high' ? 1 : 0.28;

    nodes.forEach((n) => {
      n.phase += n.speed;
      const pulse = (Math.sin(n.phase) + 1) * 0.5;
      const alpha = (0.06 + pulse * 0.28) * intensityMultiplier;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(168, 85, 247, ${alpha.toFixed(3)})`;
      ctx.fill();
    });

    snippets.forEach((s) => {
      s.phase += s.speed;
      s.y += s.vy * (fxLevel === 'high' ? 1 : 0.45);

      if (s.y < -24) {
        s.y = height + 24;
        s.x = Math.random() * width;
        s.text = codeTokens[Math.floor(Math.random() * codeTokens.length)];
      }

      const blink = Math.pow((Math.sin(s.phase) + 1) * 0.5, 1.6);
      const alpha = (0.03 + blink * 0.24) * intensityMultiplier;

      ctx.font = `500 ${s.fontSize}px "JetBrains Mono", monospace`;
      ctx.fillStyle =
        s.colorType === 'neon'
          ? `rgba(168, 85, 247, ${alpha.toFixed(3)})`
          : `rgba(192, 132, 252, ${alpha.toFixed(3)})`;
      ctx.fillText(s.text, s.x, s.y);
    });

    requestAnimationFrame(drawFrame);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  drawFrame();
})();
