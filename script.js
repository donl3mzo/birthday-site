(function () {
var canvas = document.getElementById('confetti');
var ctx = canvas.getContext('2d');
var colors = ['#feda75', '#fa7e1e', '#d62976', '#962fbf', '#4f5bd5', '#fff7ee'];
var parts = [], running = false, dpr = Math.min(window.devicePixelRatio || 1, 2);

function size() {
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
size();
addEventListener('resize', size);

function burst(x, y, n) {
  for (var i = 0; i < n; i++) {
    var a = Math.random() * Math.PI * 2, s = 4 + Math.random() * 9;
    parts.push({
      x: x, y: y,
      vx: Math.cos(a) * s, vy: Math.sin(a) * s - 6,
      w: 6 + Math.random() * 8, h: 4 + Math.random() * 6,
      r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
      c: colors[(Math.random() * colors.length) | 0],
      life: 140 + Math.random() * 60
    });
  }
  if (!running) { running = true; requestAnimationFrame(tick); }
}

function tick() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(function (p) { return p.life > 0 && p.y < innerHeight + 40; });
  parts.forEach(function (p) {
    p.vy += 0.28; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life--;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.r);
    ctx.globalAlpha = Math.min(1, p.life / 40);
    ctx.fillStyle = p.c;
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    ctx.restore();
  });
  if (parts.length) { requestAnimationFrame(tick); }
  else { running = false; ctx.clearRect(0, 0, innerWidth, innerHeight); }
}

function rain() {
  burst(innerWidth * 0.2, innerHeight * 0.55, 70);
  burst(innerWidth * 0.8, innerHeight * 0.55, 70);
  burst(innerWidth * 0.5, innerHeight * 0.4, 90);
}

document.getElementById('throw').addEventListener('click', rain);

var blow = document.getElementById('blow');
var box = document.getElementById('cakebox');
var status = document.getElementById('status');
blow.addEventListener('click', function () {
  var out = box.classList.toggle('out');
  blow.setAttribute('aria-pressed', out ? 'true' : 'false');
  blow.textContent = out ? 'Light them again' : 'Blow out the candles';
  status.textContent = out ? 'Wish made. Happy birthday, Auntie!' : '';
  if (out) {
    var r = blow.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, 110);
  }
});

setTimeout(function () { burst(innerWidth / 2, innerHeight * 0.45, 80); }, 600);
})();
