// Christmas / New Year decorations: garland, snow, Santa hat, greeting.
// Active only between 1 December and 7 January, then the site looks normal again by itself.
(function () {
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  if (!(m === 11 || (m === 0 && d <= 7))) return;
  var root = document.documentElement;
  root.classList.add('xmas');

  function ready(fn) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn(); }
  ready(function () {
    // Garland under the header
    var header = document.querySelector('body > header, header.top, header');
    if (header) {
      var g = document.createElement('div'); g.className = 'xm-garland'; g.setAttribute('aria-hidden', 'true');
      g.innerHTML = '<svg viewBox="0 0 100 12" preserveAspectRatio="none"><path d="M0 2 Q5 9 10 2 T20 2 T30 2 T40 2 T50 2 T60 2 T70 2 T80 2 T90 2 T100 2" fill="none" stroke="#2f5a3f" stroke-width=".6"/></svg>';
      var colors = ['#f1a9ce', '#8ddbd8', '#ffd36b', '#ff4d5e', '#7be08f'];
      var n = Math.max(10, Math.round(window.innerWidth / 55)), bulbs = '';
      for (var i = 0; i < n; i++) bulbs += '<i style="--c:' + colors[i % colors.length] + ';--d:' + (-(i * 0.37) % 2.4).toFixed(2) + 's"></i>';
      g.innerHTML += '<div class="xm-bulbs">' + bulbs + '</div>';
      if (getComputedStyle(header).position === 'static') header.style.position = 'relative';
      header.appendChild(g);
    }

    // Greeting on the three landing pages
    var path = location.pathname.replace(/index\.html$/, '');
    if ((path === '/' || path === '/music/' || path === '/sport/') && header) {
      var hello = document.createElement('div'); hello.className = 'xm-hello';
      hello.innerHTML = '<span>🎄 С наступающим <b>2027</b>! Первые игры нового года — уже в январе ✨</span>';
      header.insertAdjacentElement('afterend', hello);
    }

    // Light snowfall (stops when the tab is hidden; off for "reduce motion")
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = document.createElement('canvas'); c.className = 'xm-snow'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var ctx = c.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), flakes = [];
    function size() { W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr; }
    size(); addEventListener('resize', size);
    var count = Math.round(Math.min(90, innerWidth / 14));
    for (var k = 0; k < count; k++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 2.2 + .8) * dpr, s: (Math.random() * .6 + .35) * dpr, w: Math.random() * Math.PI * 2, o: Math.random() * .5 + .35 });
    var last = 0;
    function tick(t) {
      requestAnimationFrame(tick);
      if (document.hidden || t - last < 33) return; // ~30 fps is plenty
      last = t; ctx.clearRect(0, 0, W, H);
      for (var j = 0; j < flakes.length; j++) {
        var f = flakes[j]; f.y += f.s; f.w += .012; f.x += Math.sin(f.w) * .35 * dpr;
        if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
        ctx.globalAlpha = f.o; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  });
})();
