(function () {
var canvas = document.getElementById('confetti');
var ctx = canvas ? canvas.getContext('2d') : null;
var colors = ['#feda75', '#fa7e1e', '#d62976', '#962fbf', '#4f5bd5', '#fff7ee'];
var parts = [], running = false, dpr = Math.min(window.devicePixelRatio || 1, 2);

var birthday = new Date(2026, 11, 20, 0, 0, 0);

function updateBirthdayCountdown() {
  var countdown = document.getElementById('countdown');
  if (!countdown) return;
  var now = new Date();
  var isBirthday = now.getFullYear() === birthday.getFullYear()
    && now.getMonth() === birthday.getMonth()
    && now.getDate() === birthday.getDate();

  if (now >= birthday) {
    document.getElementById('countdown-days').textContent = '0';
    document.getElementById('countdown-hours').textContent = '0';
    document.getElementById('countdown-minutes').textContent = '0';
    document.getElementById('countdown-seconds').textContent = '0';
    document.querySelector('.countdown-title').textContent = isBirthday
      ? "It's her birthday today!"
      : 'Happy birthday, Auntie!';
    return;
  }

  var remaining = birthday - now;
  var days = Math.floor(remaining / 86400000);
  var hours = Math.floor((remaining / 3600000) % 24);
  var minutes = Math.floor((remaining / 60000) % 60);
  var seconds = Math.floor((remaining / 1000) % 60);

  document.getElementById('countdown-days').textContent = days;
  document.getElementById('countdown-hours').textContent = hours;
  document.getElementById('countdown-minutes').textContent = minutes;
  document.getElementById('countdown-seconds').textContent = seconds;
}

if (document.getElementById('countdown')) {
  updateBirthdayCountdown();
  setInterval(updateBirthdayCountdown, 1000);
}

var birthdaySong = document.getElementById('birthday-song');
var musicToggle = document.getElementById('music-toggle');

if (birthdaySong && musicToggle) {
  function updateMusicToggle(isPlaying) {
    musicToggle.textContent = isPlaying ? '♫ Pause song' : '♫ Play song';
    musicToggle.setAttribute('aria-label', isPlaying ? 'Pause birthday song' : 'Play birthday song');
    musicToggle.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
  }

  birthdaySong.addEventListener('play', function () { updateMusicToggle(true); });
  birthdaySong.addEventListener('pause', function () { updateMusicToggle(false); });
  birthdaySong.addEventListener('error', function () {
    musicToggle.textContent = 'Song unavailable';
    musicToggle.setAttribute('aria-label', 'Birthday song unavailable');
    musicToggle.disabled = true;
  });

  musicToggle.addEventListener('click', function () {
    if (birthdaySong.paused) {
      birthdaySong.play().catch(function () {
        musicToggle.textContent = 'Could not play song';
        musicToggle.setAttribute('aria-label', 'Could not play birthday song');
      });
    } else {
      birthdaySong.pause();
    }
  });

  birthdaySong.play().catch(function () {
    musicToggle.title = 'Autoplay was blocked. Press to play the birthday song.';
  });
}

function size() {
  if (!canvas || !ctx) return;
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
if (canvas && ctx) {
  size();
  addEventListener('resize', size);
}

function burst(x, y, n) {
  if (!ctx) return;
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
  if (!ctx) return;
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

var throwButton = document.getElementById('throw');
if (throwButton) throwButton.addEventListener('click', rain);

var blow = document.getElementById('blow');
var box = document.getElementById('cakebox');
var status = document.getElementById('status');
if (blow && box && status) blow.addEventListener('click', function () {
  var out = box.classList.toggle('out');
  blow.setAttribute('aria-pressed', out ? 'true' : 'false');
  blow.textContent = out ? 'Light them again' : 'Blow out the candles';
  status.textContent = out ? 'Wish made. Happy birthday, Auntie!' : '';
  if (out) {
    var r = blow.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, 110);
  }
});

if (canvas && ctx) setTimeout(function () { burst(innerWidth / 2, innerHeight * 0.45, 80); }, 600);
})();
