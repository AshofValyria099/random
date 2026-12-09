(function () {
  var root = document.documentElement;
  var reduce = root.classList.contains("reduce-motion");
  var toggle = document.getElementById("motionToggle");
  var drawer = document.getElementById("drawer");
  var openBtn = document.getElementById("drawerOpen");
  var sheet = drawer ? drawer.querySelector(".nav-sheet") : null;

  function setPaused(paused) {
    root.classList.toggle("motion-paused", paused);
    if (toggle) {
      toggle.setAttribute("aria-pressed", paused ? "true" : "false");
    }
    window.dispatchEvent(new CustomEvent("motion-toggle", { detail: { paused: paused } }));
  }

  if (reduce) setPaused(true);

  if (toggle) {
    toggle.addEventListener("click", function () {
      setPaused(!root.classList.contains("motion-paused"));
    });
  }

  if (drawer && openBtn && sheet) {
    openBtn.addEventListener("click", function () {
      drawer.showModal();
      openBtn.setAttribute("aria-expanded", "true");
    });
    drawer.addEventListener("close", function () {
      openBtn.setAttribute("aria-expanded", "false");
    });
    drawer.addEventListener("click", function (event) {
      if (!sheet.contains(event.target)) drawer.close();
    });
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.close();
      });
    });
  }

  document.querySelectorAll("[data-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var parentDialog = btn.closest("dialog");
      if (parentDialog && parentDialog.open) parentDialog.close();
      var dialog = document.getElementById(btn.getAttribute("data-open") + "Dialog");
      if (dialog && typeof dialog.showModal === "function" && !dialog.open) {
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll("[data-close]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var dialog = btn.closest("dialog");
      if (dialog) dialog.close();
    });
  });

  document.querySelectorAll("dialog.modal").forEach(function (dialog) {
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  });

  var reel = document.getElementById("reel");
  var playReel = document.getElementById("playReel");
  var videoDialog = document.getElementById("videoDialog");

  function setReel(playing) {
    if (!reel || !playReel) return;
    reel.classList.toggle("is-playing", playing);
    playReel.setAttribute("aria-pressed", playing ? "true" : "false");
    playReel.textContent = playing ? "Pause" : "Play";
  }

  if (playReel) {
    playReel.addEventListener("click", function () {
      setReel(!reel.classList.contains("is-playing"));
    });
  }
  if (videoDialog) {
    videoDialog.addEventListener("close", function () {
      setReel(false);
    });
  }

  document.querySelectorAll("form.inquiry").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      submitInquiry(form);
    });
  });

  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (fine && !reduce) {
    document.querySelectorAll(".tilt").forEach(function (el) {
      el.addEventListener("pointermove", function (event) {
        var packs = el.closest(".packages");
        if (packs && !packs.classList.contains("is-open") && !root.classList.contains("reduce-motion")) return;
        var rect = el.getBoundingClientRect();
        var px = (event.clientX - rect.left) / rect.width;
        var py = (event.clientY - rect.top) / rect.height;
        var rx = (0.5 - py) * 8;
        var ry = (px - 0.5) * 10;
        el.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transform = "";
      });
    });
  }

  function submitInquiry(form) {
    var status = form.querySelector(".form-status");
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var email = String(data.get("email") || "").trim();
    var message = String(data.get("message") || "").trim();
    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      writeStatus(status, "Please add your name, a valid email, and a short note.", "err");
      return;
    }
    var button = form.querySelector("[type=submit]");
    if (button) button.disabled = true;
    fetch("contact-handler.php", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    }).then(function (res) {
      return res.text().then(function (text) {
        return { ok: res.ok, text: text };
      });
    }).then(function (result) {
      var trimmed = result.text.trim();
      // Not JSON at all (PHP isn't running, or a server error page): the form can't send from here.
      if (trimmed.charAt(0) !== "{") {
        throw new Error("unavailable");
      }
      var json = JSON.parse(trimmed); // contact.php's own errors (422, 503) arrive as JSON with a message
      if (!json.ok) throw new Error(json.error || "Please check the form and try again.");
      form.reset();
      // contact.php answers ok only when the message was emailed or saved, so "we have it" is always true here.
      writeStatus(status, "Thank you. We have your message and will reply by email.", "ok");
    }).catch(function (error) {
      if (error && error.message === "unavailable") {
        writeStatus(status, "This preview cannot reach contact.php (PHP is not running here). On Hostinger the same form sends the message. Meanwhile, email hello@ideentrix.com.", "err");
      } else {
        writeStatus(status, (error && error.message) || "Something went wrong. Please email hello@ideentrix.com.", "err");
      }
    }).then(function () {
      if (button) button.disabled = false;
    });
  }

  // Season check against the server's clock (the HTTP Date header), so a visitor whose device clock is wrong still
  // sees the right season. The page already chose by the device clock before it painted; this only corrects it.
  if (typeof window.idxNewYear === "function" && window.fetch) {
    fetch(location.pathname, { method: "HEAD", cache: "no-store" }).then(function (res) {
      var serverDate = new Date(res.headers.get("Date") || "");
      if (isNaN(serverDate.getTime())) return;
      root.classList.toggle("is-january", window.idxNewYear(serverDate));
    }).catch(function () { /* offline or opened as a file: keep the device-clock season */ });
  }

  function writeStatus(node, text, kind) {
    if (!node) return;
    node.textContent = text;
    node.classList.remove("ok", "err");
    node.classList.add(kind);
  }
})();
