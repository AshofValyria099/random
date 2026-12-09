(function () {
  var canvas = document.getElementById("snow");
  if (!canvas) return;
  var ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  var flakes = [];
  var running = false;
  var frame = 0;
  var width = 0;
  var height = 0;
  var reduce = document.documentElement.classList.contains("reduce-motion");

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var count = Math.min(140, Math.max(36, Math.floor(width / 12)));
    if (reduce) count = Math.min(28, count);
    flakes = [];
    for (var i = 0; i < count; i += 1) {
      flakes.push(makeFlake(true));
    }
  }

  function makeFlake(anywhere) {
    var depth = Math.random();
    return {
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -10,
      r: 0.8 + depth * 2.4,
      s: 0.35 + depth * 1.35,
      drift: (Math.random() - 0.5) * 0.6,
      depth: depth,
      o: 0.25 + depth * 0.6
    };
  }

  function tick() {
    if (!running) return;
    frame += 1;
    ctx.clearRect(0, 0, width, height);
    var wind = Math.sin(frame / 180) * 0.35;
    for (var i = 0; i < flakes.length; i += 1) {
      var f = flakes[i];
      f.y += f.s;
      f.x += f.drift + wind * (0.4 + f.depth);
      if (f.y > height + 6) {
        flakes[i] = makeFlake(false);
        continue;
      }
      if (f.x > width + 8) f.x = -8;
      if (f.x < -8) f.x = width + 8;
      ctx.globalAlpha = f.o;
      ctx.fillStyle = "#f7fbff";
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }

  function start() {
    if (running) return;
    if (document.hidden) return;
    if (document.documentElement.classList.contains("motion-paused")) return;
    running = true;
    requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
  }

  resize();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });
  window.addEventListener("motion-toggle", function (event) {
    if (event.detail && event.detail.paused) stop();
    else start();
  });

  if (!reduce) start();
})();
