document.getElementById('y').textContent = new Date().getFullYear();

/* floating dots background: reacts to mouse and touch */
(function () {
  var cv = document.getElementById('dots');
  if (!cv) return;
  var cx = cv.getContext('2d');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var W, H, dots = [], bursts = [], rings = [];
  var ptr = { x: -9999, y: -9999, on: false };
  var PURPLE = '30,74,122';

  function size() {
    W = cv.width = innerWidth * dpr;
    H = cv.height = innerHeight * dpr;
    var n = Math.max(24, Math.min(70, Math.floor(innerWidth * innerHeight / 18000)));
    dots = [];
    for (var i = 0; i < n; i++) {
      var vx = (Math.random() - 0.5) * 0.35 * dpr, vy = (Math.random() - 0.5) * 0.35 * dpr;
      dots.push({ x: Math.random() * W, y: Math.random() * H, vx: vx, vy: vy, bx: vx, by: vy,
                  r: (1.2 + Math.random() * 1.8) * dpr });
    }
  }

  function setPtr(e) { ptr.x = e.clientX * dpr; ptr.y = e.clientY * dpr; ptr.on = true; }
  function clearPtr() { ptr.on = false; ptr.x = ptr.y = -9999; }
  function burst(e) {
    var x = e.clientX * dpr, y = e.clientY * dpr;
    rings.push({ x: x, y: y, r: 6 * dpr, life: 1 });
    for (var i = 0; i < 14; i++) {
      var ang = Math.random() * 6.2832, sp = (1.2 + Math.random() * 2.4) * dpr;
      bursts.push({ x: x, y: y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
                    r: (1.4 + Math.random() * 1.8) * dpr, life: 1 });
    }
    // shove nearby dots outward
    for (var j = 0; j < dots.length; j++) {
      var d = dots[j], dx = d.x - x, dy = d.y - y, dist = Math.hypot(dx, dy) || 1;
      if (dist < 260 * dpr) { var f = (1 - dist / (260 * dpr)) * 5 * dpr; d.vx += dx / dist * f; d.vy += dy / dist * f; }
    }
  }
  if (!still) {
    addEventListener('pointermove', setPtr, { passive: true });
    addEventListener('pointerdown', function (e) { setPtr(e); burst(e); }, { passive: true });
    addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') clearPtr(); }, { passive: true });
    addEventListener('pointercancel', clearPtr, { passive: true });
    document.addEventListener('mouseleave', clearPtr);
  }

  function draw() {
    cx.clearRect(0, 0, W, H);
    var link = 130 * dpr, reach = 170 * dpr, i, j;
    for (i = 0; i < dots.length; i++) {
      var a = dots[i];
      if (!still) {
        if (ptr.on) {
          var px = a.x - ptr.x, py = a.y - ptr.y, pd = Math.hypot(px, py) || 1;
          if (pd < reach) { var push = (1 - pd / reach) * 0.55 * dpr; a.vx += px / pd * push; a.vy += py / pd * push; }
        }
        a.vx += (a.bx - a.vx) * 0.02; a.vy += (a.by - a.vy) * 0.02; // settle back to calm drift
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > W) { a.vx *= -1; a.bx *= -1; a.x = Math.max(0, Math.min(W, a.x)); }
        if (a.y < 0 || a.y > H) { a.vy *= -1; a.by *= -1; a.y = Math.max(0, Math.min(H, a.y)); }
      }
      for (j = i + 1; j < dots.length; j++) {
        var b = dots[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < link) {
          cx.strokeStyle = 'rgba(' + PURPLE + ',' + ((1 - d / link) * 0.16) + ')';
          cx.lineWidth = dpr;
          cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke();
        }
      }
      if (ptr.on) { // faint lines from the finger or mouse to nearby dots
        var qd = Math.hypot(a.x - ptr.x, a.y - ptr.y);
        if (qd < reach * 1.4) {
          cx.strokeStyle = 'rgba(' + PURPLE + ',' + ((1 - qd / (reach * 1.4)) * 0.28) + ')';
          cx.lineWidth = dpr;
          cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(ptr.x, ptr.y); cx.stroke();
        }
      }
    }
    cx.fillStyle = 'rgba(' + PURPLE + ',0.38)';
    for (i = 0; i < dots.length; i++) { cx.beginPath(); cx.arc(dots[i].x, dots[i].y, dots[i].r, 0, 6.2832); cx.fill(); }
    for (i = bursts.length - 1; i >= 0; i--) {
      var p = bursts[i]; p.x += p.vx; p.y += p.vy; p.vx *= 0.95; p.vy *= 0.95; p.life -= 0.02;
      if (p.life <= 0) { bursts.splice(i, 1); continue; }
      cx.fillStyle = 'rgba(' + PURPLE + ',' + (p.life * 0.55) + ')';
      cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.2832); cx.fill();
    }
    for (i = rings.length - 1; i >= 0; i--) {
      var g = rings[i]; g.r += 3.2 * dpr; g.life -= 0.03;
      if (g.life <= 0) { rings.splice(i, 1); continue; }
      cx.strokeStyle = 'rgba(' + PURPLE + ',' + (g.life * 0.35) + ')'; cx.lineWidth = 1.5 * dpr;
      cx.beginPath(); cx.arc(g.x, g.y, g.r, 0, 6.2832); cx.stroke();
    }
    if (!still) requestAnimationFrame(draw);
  }
  addEventListener('resize', function () { size(); if (still) draw(); });
  size(); draw();
})();

/* scroll reveal: blocks rise, grow slightly and fade in as they enter the screen */
(function () {
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = document.querySelectorAll('.proof, main section:not(.hero) > :not(.two):not(.cards):not(.skillgrid), .two > p, .facts li, .card, .sk');
  var io = new IntersectionObserver(function (entries) {
    var n = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting || !e.target.classList.contains('rv')) return;
      e.target.classList.remove('rv');
      e.target.animate(
        [{ opacity: 0, translate: '0 130px', scale: 0.84, filter: 'blur(10px)' },
         { opacity: 1, translate: '0 0', scale: 1, filter: 'blur(0)' }],
        { duration: 1100, delay: n++ * 140, easing: 'cubic-bezier(.22,.8,.24,1)', fill: 'backwards' });
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  // hide again once a block is fully below the screen, so it replays on the way back down
  var reset = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting && e.boundingClientRect.top >= innerHeight && !e.target.getAnimations().length) {
        e.target.classList.add('rv');
      }
    });
  });
  els.forEach(function (el) { el.classList.add('rv'); io.observe(el); reset.observe(el); });
})();

/* sliding strip, and the hero screenshot drifting as the page scrolls */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var track = document.querySelector('.track');
  if (track) {
    var copy = track.firstElementChild.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    track.appendChild(copy);
    track.classList.add('run');
  }
  var shot = document.querySelector('.shot');
  var wide = matchMedia('(min-width: 821px)');
  function drift() {
    var y = Math.min(scrollY, 700);
    shot.style.transform = wide.matches ? 'translateY(' + (-0.18 * y) + 'px) scale(' + (1 + y * 0.0002) + ')' : '';
  }
  if (shot) {
    shot.style.transition = 'box-shadow .25s';
    addEventListener('scroll', drift, { passive: true });
    addEventListener('resize', drift);
    drift();
  }
})();
