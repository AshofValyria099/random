(function () {
  var root = document.documentElement;
  var reduce = root.classList.contains("reduce-motion");
  var gsap = window.gsap;
  var hasScroll = Boolean(gsap && window.ScrollTrigger);
  if (hasScroll) gsap.registerPlugin(window.ScrollTrigger);

  var hero = document.querySelector(".hero");
  if (hero && !reduce && window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", function (event) {
      var rect = hero.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      hero.style.setProperty("--mx", x.toFixed(3));
      hero.style.setProperty("--my", y.toFixed(3));
    });
    hero.addEventListener("pointerleave", function () {
      hero.style.setProperty("--mx", "0");
      hero.style.setProperty("--my", "0");
    });
  }

  var cssParallax = false;
  try {
    cssParallax = CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
  } catch (error) {
    cssParallax = false;
  }

  if (hero && hasScroll && !reduce && !cssParallax) {
    gsap.to(".layer-village .scroll-layer", {
      yPercent: 10,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".layer-trees .scroll-layer", {
      yPercent: 18,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
    });
  }

  var santaFly = document.querySelector(".santa-fly");
  var sparkLayer = document.querySelector(".spark-layer");
  var lastSpark = 0;
  if (santaFly && hasScroll && !reduce && !root.classList.contains("is-january")) {
    var narrow = window.innerWidth < 800;
    var flight = gsap.fromTo(santaFly, { x: -(santaFly.offsetWidth + 48), y: narrow ? 0 : 24 }, {
      x: narrow ? 0 : Math.min(window.innerWidth * 0.36, 540),
      y: 0,
      duration: 3.3,
      ease: "power2.inOut",
      onUpdate: function () {
        if (!sparkLayer || root.classList.contains("motion-paused")) return;
        var now = performance.now();
        if (now - lastSpark < 70) return;
        lastSpark = now;
        var img = santaFly.querySelector("img");
        if (!img || !hero) return;
        var r = img.getBoundingClientRect();
        var h = hero.getBoundingClientRect();
        var spark = document.createElement("i");
        spark.className = "spark";
        spark.style.left = (r.left - h.left + 18) + "px";
        spark.style.top = (r.top - h.top + r.height * 0.62) + "px";
        sparkLayer.appendChild(spark);
        spark.addEventListener("animationend", function () { spark.remove(); });
      }
    });
    gsap.to(".santa-scroll", {
      y: -70,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true }
    });
    window.addEventListener("motion-toggle", function (event) {
      if (!event.detail) return;
      if (event.detail.paused) flight.pause();
      else flight.play();
    });
  }

  function setCardsLocked(scope, locked) {
    scope.querySelectorAll(".pop-card a, .pop-card button").forEach(function (el) {
      if (locked) el.setAttribute("tabindex", "-1");
      else el.removeAttribute("tabindex");
    });
  }

  function addPresentOpen(tl, present, offset) {
    var img = present.querySelector(".gift-photo img");
    var lid = present.querySelector(".pop-lid");
    var card = present.querySelector(".pop-card");
    if (lid) {
      tl.fromTo(lid, { y: 0, rotate: 0, opacity: 1 }, {
        y: -72,
        rotate: -16,
        opacity: 0,
        duration: 0.48,
        ease: "power2.out"
      }, offset);
    }
    if (img) {
      tl.fromTo(img, { clipPath: "inset(49% 0% 0% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.52,
        ease: "power2.out"
      }, offset + 0.04);
    }
    if (card) {
      tl.fromTo(card, { y: 78, scale: 0.92, opacity: 0 }, {
        y: 0,
        scale: 1,
        opacity: 1,
        duration: 0.68,
        ease: "power2.out"
      }, offset + 0.2);
    }
  }

  document.querySelectorAll(".packages").forEach(function (packs) {
    if (reduce || !hasScroll) {
      packs.classList.add("is-open");
      setCardsLocked(packs, false);
      return;
    }

    var presents = Array.prototype.slice.call(packs.querySelectorAll(".present"));
    var grid = packs.querySelector(".present-grid") || packs;
    packs.classList.add("is-scrubbed");
    setCardsLocked(packs, true);

    var mm = gsap.matchMedia();
    mm.add("(min-width: 981px)", function () {
      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: grid,
          start: "top 55%",
          end: "top 15%",
          scrub: 0.65,
          onUpdate: function (self) {
            packs.classList.toggle("is-open", self.progress >= 0.85);
            setCardsLocked(packs, self.progress < 0.72);
          }
        }
      });
      presents.forEach(function (present, index) {
        addPresentOpen(tl, present, index * 0.12);
      });
      return function () {
        packs.classList.remove("is-open");
        setCardsLocked(packs, true);
      };
    });

    mm.add("(max-width: 980px)", function () {
      presents.forEach(function (present) {
        var tl = gsap.timeline({
          scrollTrigger: {
            trigger: present,
            start: "top 58%",
            end: "top 22%",
            scrub: 0.65,
            onUpdate: function (self) {
              present.classList.toggle("is-open", self.progress >= 0.85);
              setCardsLocked(present, self.progress < 0.72);
              var allOpen = presents.every(function (p) { return p.classList.contains("is-open"); });
              packs.classList.toggle("is-open", allOpen);
            }
          }
        });
        addPresentOpen(tl, present, 0);
      });
      return function () {
        presents.forEach(function (p) { p.classList.remove("is-open"); });
        packs.classList.remove("is-open");
        setCardsLocked(packs, true);
      };
    });
  });

  var lights = document.querySelectorAll(".lights span");
  var steps = document.querySelectorAll(".process .step");
  if (lights.length && steps.length) {
    if (reduce || !hasScroll) {
      lights.forEach(function (bulb) { bulb.classList.add("on"); });
      steps.forEach(function (step) { step.classList.add("is-lit"); });
    } else {
      window.ScrollTrigger.create({
        trigger: ".process",
        start: "top 72%",
        end: "bottom 65%",
        scrub: true,
        onUpdate: function (self) {
          var litBulbs = Math.round(self.progress * lights.length);
          var litSteps = Math.round(self.progress * steps.length);
          lights.forEach(function (bulb, index) {
            if (index < litBulbs) bulb.classList.add("on");
          });
          steps.forEach(function (step, index) {
            if (index < litSteps) step.classList.add("is-lit");
          });
        }
      });
    }
  }

  document.querySelectorAll("[data-count]").forEach(function (el) {
    if (reduce || !hasScroll) return;
    var target = Number(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var prefix = el.getAttribute("data-prefix") || "";
    window.ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: function () { countTo(el, target, prefix, suffix); }
    });
  });

  function countTo(el, target, prefix, suffix) {
    var start = performance.now();
    var dur = 1100;
    function frame(now) {
      var t = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = prefix + Math.round(target * eased).toLocaleString("en-US") + suffix;
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  initScratch();

  if (hasScroll && !reduce) {
    gsap.utils.toArray(".swing").forEach(function (el) {
      gsap.from(el, {
        rotate: -4,
        duration: 0.7,
        ease: "power2.out",
        immediateRender: false,
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });
  }

  window.addEventListener("load", function () {
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  });

  function initScratch() {
    var card = document.getElementById("scratchCard");
    var canvas = document.getElementById("scratchCanvas");
    if (!card || !canvas) return;
    var ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    var revealed = false;
    var drawing = false;
    var lastPoint = null;
    var status = document.getElementById("scratchStatus");

    function paint() {
      var rect = card.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var w = rect.width;
      var h = rect.height;
      var grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#8d6a22");
      grad.addColorStop(0.35, "#f8e7a8");
      grad.addColorStop(0.5, "#c4923a");
      grad.addColorStop(0.72, "#fff3c9");
      grad.addColorStop(1, "#9a7428");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(255,255,255,0.28)";
      ctx.lineWidth = 2;
      for (var i = -h; i < w; i += 16) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + h, h);
        ctx.stroke();
      }
      for (var n = 0; n < 80; n += 1) {
        ctx.fillStyle = "rgba(255,255,255," + (Math.random() * 0.25) + ")";
        ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
      }
      ctx.fillStyle = "rgba(62, 40, 12, 0.82)";
      ctx.font = "700 20px Outfit, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Scratch here", w / 2, h / 2);
    }

    function scratchAt(clientX, clientY) {
      var rect = canvas.getBoundingClientRect();
      var x = clientX - rect.left;
      var y = clientY - rect.top;
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 46;
      ctx.strokeStyle = "rgba(0,0,0,1)";
      ctx.fillStyle = "rgba(0,0,0,1)";
      if (lastPoint) {
        ctx.beginPath();
        ctx.moveTo(lastPoint.x, lastPoint.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, 23, 0, Math.PI * 2);
      ctx.fill();
      lastPoint = { x: x, y: y };
    }

    function ratioCleared() {
      var data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      var clear = 0;
      var count = 0;
      for (var i = 3; i < data.length; i += 32) {
        count += 1;
        if (data[i] < 24) clear += 1;
      }
      return count ? clear / count : 0;
    }

    function reveal() {
      if (revealed) return;
      revealed = true;
      card.classList.add("is-revealed");
      // Announce what the card actually shows (read from the page, so copy changes stay in one place).
      var value = document.querySelector(".prize-value");
      if (status) status.textContent = "Revealed: " + (value ? value.textContent.replace(/\s+/g, " ").trim() : "your offer") + ".";
      if (!reduce && !root.classList.contains("motion-paused")) burst();
    }

    function pointerDown(event) {
      if (revealed) return;
      drawing = true;
      lastPoint = null;
      if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
      scratchAt(event.clientX, event.clientY);
    }

    function pointerMove(event) {
      if (!drawing || revealed) return;
      scratchAt(event.clientX, event.clientY);
      if (ratioCleared() > 0.34) reveal();
    }

    paint();
    canvas.addEventListener("pointerdown", pointerDown);
    canvas.addEventListener("pointermove", pointerMove);
    function endStroke() {
      drawing = false;
      lastPoint = null;
      if (!revealed && ratioCleared() > 0.34) reveal();
    }
    canvas.addEventListener("pointerup", endStroke);
    canvas.addEventListener("pointercancel", endStroke);

    var revealBtn = document.getElementById("revealOffer");
    if (revealBtn) revealBtn.addEventListener("click", reveal);

    var resizeTimer = 0;
    window.addEventListener("resize", function () {
      if (revealed) return;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(paint, 150);
    });
  }

  function burst() {
    var c = document.createElement("canvas");
    c.className = "confetti";
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    document.body.appendChild(c);
    var btx = c.getContext("2d");
    if (!btx) {
      c.remove();
      return;
    }
    var colors = ["#f0b429", "#fff6ea", "#e23d3d", "#1f8a4c", "#8eb4ff", "#ffd1dc"];
    var bits = [];
    for (var i = 0; i < 90; i += 1) {
      bits.push({
        x: c.width * 0.5 + (Math.random() - 0.5) * 80,
        y: c.height * 0.45,
        vx: (Math.random() - 0.5) * 10,
        vy: -Math.random() * 9 - 2,
        g: 0.18 + Math.random() * 0.08,
        s: 5 + Math.random() * 6,
        color: colors[i % colors.length],
        rot: Math.random() * 6
      });
    }
    var life = 0;
    function frame() {
      life += 1;
      btx.clearRect(0, 0, c.width, c.height);
      bits.forEach(function (bit) {
        bit.vy += bit.g;
        bit.x += bit.vx;
        bit.y += bit.vy;
        bit.rot += 0.12;
        btx.save();
        btx.translate(bit.x, bit.y);
        btx.rotate(bit.rot);
        btx.fillStyle = bit.color;
        btx.fillRect(-bit.s / 2, -bit.s / 4, bit.s, bit.s * 0.55);
        btx.restore();
      });
      if (life < 110) requestAnimationFrame(frame);
      else c.remove();
    }
    requestAnimationFrame(frame);
  }

  // Random festive ornaments and ambient sparkles running by default on cards
  var cards = Array.prototype.slice.call(document.querySelectorAll(".pop-card, .service, .addon, .value, .concept"));
  cards.forEach(function (card) {
    var r = Math.random();
    if (r < 0.25) card.classList.add("has-ornament");
    else if (r < 0.5) card.classList.add("has-holly");
    if (Math.random() < 0.45) card.classList.add("has-glint");
  });

  if (!reduce && cards.length) {
    var sparkTones = ["", "spark-red", "spark-green"];
    window.setInterval(function () {
      if (document.hidden || root.classList.contains("motion-paused")) return;
      var visible = cards.filter(function (c) {
        var rect = c.getBoundingClientRect();
        return rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
      });
      if (!visible.length) return;
      var card = visible[Math.floor(Math.random() * visible.length)];
      var rect = card.getBoundingClientRect();
      for (var i = 0; i < 3; i += 1) {
        var dot = document.createElement("i");
        var tone = sparkTones[Math.floor(Math.random() * sparkTones.length)];
        dot.className = tone ? "card-spark " + tone : "card-spark";
        dot.style.left = (16 + Math.random() * Math.max(20, rect.width - 32)) + "px";
        dot.style.top = (18 + Math.random() * Math.max(20, rect.height - 36)) + "px";
        card.appendChild(dot);
        dot.addEventListener("animationend", function () { this.remove(); });
      }
    }, 650);
  }
})();
