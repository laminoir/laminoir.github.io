document.getElementById('y').textContent = new Date().getFullYear();

/* touch pops: bubbles pop up where you touch or click */
(function () {
  var cv = document.getElementById('dots');
  if (!cv) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var cx = cv.getContext('2d');
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W, H, pops = [], running = false, last = 0, lastTrail = 0, down = false;
  var COLORS = ['91,52,201', '236,72,153', '56,189,248', '124,92,235'];

  function size() { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; }
  size();
  addEventListener('resize', size);

  function spawn(x, y, n, spread, big) {
    for (var i = 0; i < n; i++) {
      var ang = Math.random() * 6.2832, dist = Math.random() * spread * dpr;
      pops.push({
        x: x * dpr + Math.cos(ang) * dist,
        y: y * dpr + Math.sin(ang) * dist,
        r: (big ? 10 + Math.random() * 22 : 5 + Math.random() * 10) * dpr,
        c: COLORS[Math.random() * COLORS.length | 0],
        delay: Math.random() * 0.12, age: 0,
        rise: (14 + Math.random() * 26) * dpr
      });
    }
    if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
  }
  function easeOutBack(t) { var c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }

  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    cx.clearRect(0, 0, W, H);
    for (var i = pops.length - 1; i >= 0; i--) {
      var p = pops[i];
      if (p.delay > 0) { p.delay -= dt; continue; }
      p.age += dt;
      var life = 1.15, t = p.age / life;
      if (t >= 1) { pops.splice(i, 1); continue; }
      var grow = Math.min(1, p.age / 0.28);
      var scale = easeOutBack(grow);
      var alpha = t < 0.55 ? 1 : 1 - (t - 0.55) / 0.45;
      var y = p.y - p.rise * t;
      var r = Math.max(0.1, p.r * scale);
      cx.fillStyle = 'rgba(' + p.c + ',' + (0.22 * alpha) + ')';
      cx.strokeStyle = 'rgba(' + p.c + ',' + (0.65 * alpha) + ')';
      cx.lineWidth = 1.6 * dpr;
      cx.beginPath(); cx.arc(p.x, y, r, 0, 6.2832); cx.fill(); cx.stroke();
      cx.fillStyle = 'rgba(255,255,255,' + (0.7 * alpha) + ')'; // small shine
      cx.beginPath(); cx.arc(p.x - r * 0.35, y - r * 0.35, r * 0.18, 0, 6.2832); cx.fill();
    }
    if (pops.length) requestAnimationFrame(frame);
    else { running = false; cx.clearRect(0, 0, W, H); }
  }

  addEventListener('pointerdown', function (e) { down = true; spawn(e.clientX, e.clientY, 9, 46, true); }, { passive: true });
  addEventListener('pointerup', function () { down = false; }, { passive: true });
  addEventListener('pointercancel', function () { down = false; }, { passive: true });
  addEventListener('pointermove', function (e) {
    var now = performance.now();
    if (now - lastTrail < (down ? 55 : 140)) return; // fewer pops when only hovering
    lastTrail = now;
    spawn(e.clientX, e.clientY, down ? 2 : 1, 10, false);
  }, { passive: true });
})();
