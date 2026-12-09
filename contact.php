<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Contact Ideentrix</title>
  <meta name="description" content="Request a free website preview from Ideentrix. Email us or use the form, and we will reply with the next step.">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Ideentrix">
  <meta property="og:title" content="Contact Ideentrix">
  <meta property="og:description" content="Request a free website preview from Ideentrix. Email us or use the form, and we will reply with the next step.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#07111f">
  <link rel="icon" href="assets/favicon.png" type="image/png">
  <link rel="preload" href="fonts/fraunces-var-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="fonts/outfit-var-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/site.css?v=8">
  <script src="js/early.js"></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="logo" href="index.php"><img src="assets/logo.webp" alt="Ideentrix" width="520" height="416"></a>
      <nav class="desk-nav" aria-label="Primary">
        <a href="index.php">Home</a>
        <a href="services.php">Services</a>
        <a href="packages.php">Packages</a>
        <a href="portfolio.php">Portfolio</a>
        <a href="about.php">About</a>
        <a href="contact.php" aria-current="page">Contact</a>
      </nav>
      <div class="header-spacer"></div>
      <button type="button" class="btn btn-gold header-cta" data-open="preview">Get Your Free Preview</button>
      <button type="button" class="motion-toggle" id="motionToggle" aria-pressed="false">
        <span class="when-playing">Pause</span><span class="when-paused">Play</span>
      </button>
      <button type="button" class="menu-btn" id="drawerOpen" aria-expanded="false" aria-controls="drawer" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>
  <dialog class="nav-dialog" id="drawer" aria-label="Navigation">
    <nav class="nav-sheet" aria-label="Mobile">
      <button type="button" class="close-x" data-close autofocus>Close</button>
      <a href="index.php">Home</a>
        <a href="services.php">Services</a>
        <a href="packages.php">Packages</a>
        <a href="portfolio.php">Portfolio</a>
        <a href="about.php">About</a>
        <a href="contact.php" aria-current="page">Contact</a>
      <button type="button" class="btn btn-gold" data-open="preview">Get Your Free Preview</button>
    </nav>
  </dialog>
  <main id="main">

    <header class="page-hero">
      <img class="banner" src="assets/banner.webp" alt="" width="1280" height="720" fetchpriority="high">
      <div class="page-hero-copy">
        <div class="wood-sign"><h1>Contact Us</h1></div>
        <p>Tell us about the business. We read every note and reply with the next step for a free preview.</p>
      </div>
    </header>
    <section class="page scene scene-village">
      <div class="wrap split">
        <form class="inquiry form-card form-grid" action="contact-handler.php" method="post">
          <h2>Get in Touch</h2>
          <input type="hidden" name="source" value="contact">
          <div class="hp" aria-hidden="true"><label>Company website<input name="company_website" tabindex="-1" autocomplete="off"></label></div>
          <label>Name<input name="name" autocomplete="name" required></label>
          <label>Email<input name="email" type="email" autocomplete="email" required></label>
          <label>Business name<input name="business" autocomplete="organization"></label>
          <label>How can we help?
            <select name="topic">
              <option>New website</option>
              <option>Redesign</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label>Message<textarea name="message" required></textarea></label>
          <button type="submit" class="btn btn-gold">Send message</button>
          <p class="form-status" role="status"></p>
        </form>
        <aside class="detail-card">
          <h2>Contact details</h2>
          <p>Email is the fastest way to reach us, or use the form on this page.</p>
          <ul class="detail-list">
            <li><strong>Email</strong><br><a href="mailto:hello@ideentrix.com">hello@ideentrix.com</a></li>
            <li><strong>Company</strong><br>Ideentrix Private Limited<br>Ahmedabad, India</li>
          </ul>
        </aside>
      </div>
    </section>

  </main>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <img class="footer-logo" src="assets/logo.webp" alt="" width="520" height="416" loading="lazy">
        <p class="tagline">Idea, Innovation, Impact</p>
      </div>
      <div>
        <h2>Explore</h2>
        <ul>
          <li><a href="index.php">Home</a></li>
          <li><a href="services.php">Services</a></li>
          <li><a href="packages.php">Packages</a></li>
          <li><a href="portfolio.php">Portfolio</a></li>
          <li><a href="about.php">About</a></li>
          <li><a href="contact.php">Contact</a></li>
        </ul>
      </div>
      <div>
        <h2>Services</h2>
        <ul>
          <li><a href="services.php#web">Web design &amp; development</a></li>
          <li><a href="services.php#commerce">E-commerce</a></li>
          <li><a href="services.php#ai">AI &amp; automation</a></li>
          <li><a href="services.php#seo">SEO &amp; digital marketing</a></li>
          <li><a href="services.php#security">Cybersecurity</a></li>
        </ul>
      </div>
      <div>
        <h2>Contact</h2>
        <ul>
          <li><a href="mailto:hello@ideentrix.com">hello@ideentrix.com</a></li>
          <li>Ideentrix Private Limited, Ahmedabad, India</li>
        </ul>
      </div>
    </div>
    <p class="legal">© 2026 Ideentrix. All rights reserved. <span class="xmas-only">Campaign: This Christmas, Build a Website That Shines.</span><span class="ny-only">Campaign: New Year, New Website.</span></p>
  </footer>
  <dialog class="modal" id="previewDialog" aria-labelledby="previewTitle">
    <div class="modal-card">
      <p class="modal-badge"><span class="xmas-only">Christmas Preview</span><span class="ny-only">New Year Preview</span></p>
      <div class="modal-head">
        <h2 id="previewTitle">Get your free preview</h2>
        <button type="button" class="close-x" data-close>Close</button>
      </div>
      <p class="hint">Tell us what you sell and who it is for. We will use this to sketch a preview. No package prices are collected here.</p>
      <form class="inquiry form-grid" action="contact-handler.php" method="post">
        <input type="hidden" name="source" value="preview">
        <div class="hp" aria-hidden="true"><label>Company website<input name="company_website" tabindex="-1" autocomplete="off"></label></div>
        <label>Name<input name="name" autocomplete="name" required></label>
        <label>Email<input name="email" type="email" autocomplete="email" required></label>
        <label>Business name<input name="business" autocomplete="organization"></label>
        <label>What should the preview focus on?<textarea name="message" required></textarea></label>
        <button type="submit" class="btn btn-gold">Request my preview</button>
        <p class="form-status" role="status"></p>
      </form>
    </div>
  </dialog>
  <dialog class="modal" id="videoDialog" aria-labelledby="videoTitle">
    <div class="modal-card player-card">
      <div class="modal-head">
        <h2 id="videoTitle">Campaign film</h2>
        <button type="button" class="close-x" data-close>Close</button>
      </div>
      <p class="hint">A short motion preview made on this page. No external video is loaded.</p>
      <div class="stage" id="reel">
        <img src="assets/hero.webp" alt="" width="1280" height="720" loading="lazy">
        <div class="captions">
          <p class="cap cap-0">This Christmas, build a website that shines.</p>
          <p class="cap cap-1">Starter, Business, and Growth — a fit, not a price tag.</p>
          <p class="cap cap-2">Discover, design, build, launch.</p>
          <p class="cap cap-3">From December 26: New Year, New Website.</p>
        </div>
      </div>
      <div class="bar" aria-hidden="true"><i></i></div>
      <button type="button" class="btn btn-gold" id="playReel" aria-pressed="false">Play</button>
    </div>
  </dialog>
  <canvas class="snow-canvas" id="snow" aria-hidden="true"></canvas>
  <script src="js/vendor/gsap.min.js" defer></script>
  <script src="js/vendor/ScrollTrigger.min.js" defer></script>
  <script src="js/snow.js" defer></script>
  <script src="js/ui.js" defer></script>
  <script src="js/motion.js?v=4" defer></script>
</body>
</html>
