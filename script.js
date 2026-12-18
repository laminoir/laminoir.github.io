document.getElementById('y').textContent = new Date().getFullYear();

/* floating dots background */
(function () {
  var cv = document.getElementById('dots');
  if (!cv) return;
  var cx = cv.getContext('2d');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W, H, dots = [];
  function size() {
    W = cv.width = innerWidth * dpr;
    H = cv.height = innerHeight * dpr;
    var n = Math.max(24, Math.min(70, Math.floor(innerWidth * innerHeight / 18000)));
    dots = [];
    for (var i = 0; i < n; i++) {
      dots.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35 * dpr, vy: (Math.random() - 0.5) * 0.35 * dpr,
        r: (1.2 + Math.random() * 1.8) * dpr
      });
    }
  }
  function draw() {
    cx.clearRect(0, 0, W, H);
    var link = 130 * dpr, i, j;
    for (i = 0; i < dots.length; i++) {
      var a = dots[i];
      if (!still) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) a.vx *= -1;
        if (a.y < 0 || a.y > H) a.vy *= -1;
      }
      for (j = i + 1; j < dots.length; j++) {
        var b = dots[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < link) {
          cx.strokeStyle = 'rgba(91,52,201,' + ((1 - d / link) * 0.16) + ')';
          cx.lineWidth = dpr;
          cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke();
        }
      }
    }
    cx.fillStyle = 'rgba(91,52,201,0.38)';
    for (i = 0; i < dots.length; i++) {
      cx.beginPath(); cx.arc(dots[i].x, dots[i].y, dots[i].r, 0, 6.2832); cx.fill();
    }
    if (!still) requestAnimationFrame(draw);
  }
  addEventListener('resize', function () { size(); if (still) draw(); });
  size(); draw();
})();
