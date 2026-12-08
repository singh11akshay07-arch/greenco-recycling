const PAGE = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#073b28">
  <meta name="description" content="GreenCo Recycling collects cardboard, cans and plastic bottles in Escombe, Chatsworth and surrounding areas. We come to you!">
  <meta property="og:title" content="GreenCo Recycling | Keeping Our Community Clean & Green">
  <meta property="og:description" content="We collect cardboard, cans and plastic bottles. Serving Escombe, Chatsworth and surrounding areas.">

  <meta property="og:type" content="website">
  <meta property="og:image" content="__SITE_URL__/greenco-preview.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="GreenCo Recycling - cardboard, cans and plastic bottle collections">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="GreenCo Recycling | Keeping Our Community Clean & Green">
  <meta name="twitter:description" content="We collect cardboard, cans and plastic bottles in Escombe, Chatsworth and surrounding areas.">
  <meta name="twitter:image" content="__SITE_URL__/greenco-preview.jpg">
  <title>GreenCo Recycling | Keeping Our Community Clean & Green</title>
  <style>
    :root{--forest:#073b28;--deep:#052d20;--green:#16834b;--lime:#8ccf25;--pale:#eff8e9;--ink:#14231b;--muted:#64736a;--white:#fff}
    *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font-family:Arial,Helvetica,sans-serif;color:var(--ink);background:#fff;line-height:1.6}
    a{color:inherit;text-decoration:none}.wrap{width:min(1160px,92%);margin:auto}
    .topbar{background:var(--deep);color:#e9f7e8;font-size:13px;padding:9px 0}.topbar .wrap{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
    header{position:sticky;top:0;z-index:20;background:#fff;box-shadow:0 5px 24px #062e2010}.nav{min-height:82px;display:flex;align-items:center;justify-content:space-between;gap:20px}
    .brand{display:flex;align-items:center;gap:12px;font-weight:900;letter-spacing:1px;color:var(--forest);line-height:1}
    .brand-mark{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--lime),var(--green));color:white;font-size:29px}
    .brand strong{font-size:28px}.brand small{display:block;letter-spacing:6px;font-size:11px;margin-top:6px}
    nav{display:flex;gap:23px;align-items:center;font-weight:700;font-size:14px}nav a:hover{color:var(--green)}
    .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:14px 22px;border-radius:999px;background:var(--green);color:white;font-weight:800;border:0;cursor:pointer;transition:.2s}
    .btn:hover{background:var(--forest);transform:translateY(-2px)}.btn.light{background:white;color:var(--forest)}.btn.outline{background:transparent;border:2px solid #fff;color:white}
    .hero{position:relative;overflow:hidden;background:radial-gradient(circle at 85% 20%,#2b8d4d 0,#0b5b38 28%,var(--deep) 70%);color:white;padding:92px 0 100px}
    .hero:after{content:"♻";position:absolute;right:4%;top:2%;font-size:clamp(220px,35vw,460px);line-height:1;color:#ffffff0b;transform:rotate(-12deg);pointer-events:none}
    .hero-grid{display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:45px;position:relative;z-index:1}
    .eyebrow{display:inline-block;background:#ffffff18;border:1px solid #ffffff35;border-radius:30px;padding:8px 14px;font-size:12px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase}
    h1{font-size:clamp(42px,6vw,72px);line-height:1.02;letter-spacing:-2px;margin:22px 0}.hero h1 span{color:#a8e34a}
    .hero p{font-size:19px;color:#e1f1e5;max-width:560px}.hero-actions{display:flex;gap:13px;flex-wrap:wrap;margin-top:30px}
    .hero-card{background:#ffffff12;border:1px solid #ffffff30;border-radius:28px;padding:26px;backdrop-filter:blur(8px);box-shadow:0 24px 70px #001b1240}
    .leaf-art{height:270px;border-radius:22px;background:linear-gradient(140deg,#b9e96b,#318b4b 48%,#06432b);display:grid;place-items:center;font-size:150px;text-shadow:0 12px 20px #00351c55}
    .hero-card h3{margin:20px 0 5px;font-size:22px}.hero-card p{font-size:15px;margin:0}
    .trust{background:var(--pale);padding:20px 0}.trust-row{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;text-align:center;font-weight:800;color:var(--forest)}
    .trust-row span{display:block;color:var(--green);font-size:23px;margin-bottom:3px}
    section{padding:82px 0}.section-head{text-align:center;max-width:720px;margin:0 auto 42px}.kicker{color:var(--green);font-weight:900;text-transform:uppercase;letter-spacing:2px;font-size:12px}
    h2{font-size:clamp(30px,4vw,46px);line-height:1.12;color:var(--forest);margin:10px 0 14px;letter-spacing:-1px}.section-head p{color:var(--muted);margin:0}
    .materials{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.material{border:1px solid #e4eee5;border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 12px 35px #123c2010;transition:.25s}.material:hover{transform:translateY(-6px);box-shadow:0 20px 45px #123c201b}
    .material-top{height:175px;display:grid;place-items:center;background:linear-gradient(135deg,#e8f7d9,#c8e8b3);font-size:78px}.material:nth-child(2) .material-top{background:linear-gradient(135deg,#e3f4ed,#a9d8bf)}.material:nth-child(3) .material-top{background:linear-gradient(135deg,#e5f3ff,#b8d9f4)}
    .material-body{padding:22px}.material h3{color:var(--forest);font-size:22px;margin:0 0 7px}.material p{color:var(--muted);margin:0}
    .about{background:#f6faf4}.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:55px;align-items:center}.about-visual{min-height:350px;border-radius:28px;background:linear-gradient(145deg,#d7efc1,#4d9c55 55%,#075034);display:grid;place-items:center;color:#fff;font-size:160px;box-shadow:inset 0 0 0 1px #ffffff55}
    .checks{list-style:none;padding:0;margin:25px 0}.checks li{margin:13px 0;font-weight:700}.checks li:before{content:"✓";display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--lime);color:var(--forest);margin-right:10px;font-weight:900}
    .audience{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}.audience-card{text-align:center;padding:22px 10px;border-radius:18px;background:var(--pale);color:var(--forest);font-weight:800}.audience-card b{display:block;font-size:35px;margin-bottom:8px}
    .cta{background:linear-gradient(110deg,var(--deep),#126c3c);color:white;padding:62px 0}.cta-row{display:flex;align-items:center;justify-content:space-between;gap:25px}.cta h2{color:white;margin:0 0 8px}.cta p{margin:0;color:#d8efdd}
    .contact-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:35px}.contact-panel{background:var(--forest);color:white;border-radius:24px;padding:30px}.contact-panel h3{font-size:25px;margin-top:0}.contact-item{padding:15px 0;border-bottom:1px solid #ffffff25}.contact-item:last-child{border:0}.contact-item small{display:block;color:#bde5c5;text-transform:uppercase;font-weight:800;letter-spacing:1px}
    form{background:#f7faf6;border:1px solid #e5eee4;border-radius:24px;padding:30px}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}.field{display:flex;flex-direction:column;gap:7px}.field.full{grid-column:1/-1}label{font-size:13px;font-weight:800;color:var(--forest)}input,select,textarea{font:inherit;padding:13px 14px;border:1px solid #d8e4d8;border-radius:10px;background:white;width:100%}textarea{min-height:110px;resize:vertical}
    footer{background:#03291c;color:#e7f4e9;padding:35px 0 20px}.footer-main{display:flex;justify-content:space-between;gap:25px;align-items:center;padding-bottom:25px;border-bottom:1px solid #ffffff25}.footer-brand{font-size:24px;font-weight:900}.footer-brand small{display:block;font-size:11px;letter-spacing:4px}.footer-bottom{display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;padding-top:18px;font-size:13px;color:#c0d5c5}.jas-credit{color:#b5e96b;font-weight:800}.jas-credit:hover{text-decoration:underline;color:#fff}
    @media(max-width:850px){nav{display:none}.hero-grid,.about-grid,.contact-grid{grid-template-columns:1fr}.hero{padding:65px 0}.hero-card{max-width:540px}.audience{grid-template-columns:repeat(3,1fr)}}
    @media(max-width:600px){section{padding:62px 0}.materials{grid-template-columns:1fr}.trust-row{grid-template-columns:1fr;gap:12px}.audience{grid-template-columns:repeat(2,1fr)}.cta-row,.footer-main{align-items:flex-start;flex-direction:column}.form-grid{grid-template-columns:1fr}.field.full{grid-column:auto}.brand strong{font-size:23px}.topbar .wrap{justify-content:center;text-align:center}}

    #greenco-intro-screen{position:fixed;inset:0;z-index:99999;background:#031c13;display:flex;align-items:center;justify-content:center;overflow:hidden}
    #greenco-intro-screen video{width:100%;height:100%;object-fit:contain;background:#031c13}
    #greenco-intro-screen .intro-skip{position:absolute;right:22px;top:22px;border:1px solid rgba(255,255,255,.75);background:rgba(0,0,0,.48);color:#fff;padding:11px 20px;border-radius:999px;font-weight:700;font-size:15px;cursor:pointer;backdrop-filter:blur(8px)}
    #greenco-intro-screen .intro-hint{position:absolute;bottom:22px;left:0;right:0;text-align:center;color:#fff;font-size:13px;text-shadow:0 2px 8px #000;pointer-events:none}
    body.intro-lock{overflow:hidden}
    @media(prefers-reduced-motion:reduce){#greenco-intro-screen{display:none!important}}
\\n  </style>
</head>
<body class="intro-lock">\\n
  <div id="greenco-intro-screen" aria-label="GreenCo Recycling introduction">
    <video id="greenco-intro-video" autoplay muted playsinline preload="auto">
      <source src="/greenco-intro.mp4" type="video/mp4">
    </video>
    <button class="intro-skip" id="greenco-skip" type="button">Skip Intro »</button>
    <div class="intro-hint">Welcome to GreenCo Recycling</div>
  </div>

  <div class="topbar"><div class="wrap"><span>♻ Keeping our community clean & green</span><span>Serving Escombe, Chatsworth & surrounding areas</span></div></div>
  <header><div class="wrap nav">
    <a class="brand" href="#home" aria-label="GreenCo Recycling home"><img src="data:image/jpeg;base64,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" alt="GreenCo Recycling logo" style="display:block;width:min(270px,52vw);height:auto;object-fit:contain"></a>
    <nav><a href="#home">Home</a><a href="#about">About</a><a href="#collect">What We Collect</a><a href="#who">Who We Serve</a><a href="#contact">Contact</a></nav>
    <a class="btn" href="https://wa.me/27675537252" target="_blank" rel="noopener">WhatsApp Us</a>
  </div></header>
  <main>
    <section class="hero" id="home"><div class="wrap hero-grid">
      <div><span class="eyebrow">Keeping our community clean & green</span><h1>We collect.<br><span>You recycle.</span><br>We all benefit.</h1>
        <p>Got recyclable waste? We come to you! GreenCo Recycling collects cardboard, cans and plastic bottles across Escombe, Chatsworth and surrounding areas.</p>
        <div class="hero-actions"><a class="btn light" href="#contact">Request a Collection →</a><a class="btn outline" href="https://wa.me/27675537252" target="_blank" rel="noopener">Chat on WhatsApp</a></div>
      </div>
      <div class="hero-card"><div class="leaf-art">🌿</div><h3>A cleaner community starts with you.</h3><p>Give recyclable materials a second life and help create a greener future for everyone.</p></div>
    </div></section>


    <div class="trust"><div class="wrap trust-row"><div><span>✓</span>Fast & Friendly Service</div><div><span>✓</span>Reliable Collection</div><div><span>✓</span>Eco-Friendly Recycling</div></div></div>
    <section id="collect"><div class="wrap"><div class="section-head"><div class="kicker">What we collect</div><h2>Give your recyclables a new purpose.</h2><p>We collect these everyday recyclable materials. Please keep items clean and ready for collection.</p></div>
      <div class="materials">
        <article class="material"><div class="material-top">📦</div><div class="material-body"><h3>Cardboard</h3><p>Flattened boxes, cartons and paper packaging.</p></div></article>
        <article class="material"><div class="material-top">🥫</div><div class="material-body"><h3>Cans</h3><p>Aluminium and steel cans. Please ensure they are clean and empty.</p></div></article>
        <article class="material"><div class="material-top">🧴</div><div class="material-body"><h3>Plastic Bottles</h3><p>Clear, coloured and PET plastic bottles.</p></div></article>
      </div>
    </div></section>
    <section class="about" id="about"><div class="wrap about-grid"><div class="about-visual">♻</div><div><div class="kicker">About GreenCo Recycling</div><h2>Small actions. Greener neighbourhoods.</h2><p>GreenCo Recycling is committed to helping keep our community clean and green through convenient collection of recyclable materials. We make it easier for homes and local businesses to take part in responsible recycling.</p><ul class="checks"><li>Fast & friendly service</li><li>Reliable collection</li><li>Eco-friendly recycling</li><li>Helping keep our community clean</li></ul><a class="btn" href="#contact">Arrange a Collection</a></div></div></section>
    <section id="who"><div class="wrap"><div class="section-head"><div class="kicker">Who we serve</div><h2>Collection for your place of work or home.</h2><p>Our collection service is ideal for a range of local properties and organisations.</p></div>
      <div class="audience"><div class="audience-card"><b>⌂</b>Homes</div><div class="audience-card"><b>▤</b>Shops & Spazas</div><div class="audience-card"><b>▥</b>Offices</div><div class="audience-card"><b>⌂</b>Schools</div><div class="audience-card"><b>▰</b>Warehouses</div></div>
    </div></section>
    <div class="cta"><div class="wrap cta-row"><div><h2>Got recyclable waste?</h2><p>We come to you! Serving Escombe, Chatsworth & surrounding areas.</p></div><a class="btn light" href="https://wa.me/27675537252" target="_blank" rel="noopener">Call / WhatsApp: 067 553 7252</a></div></div>
    <section id="contact"><div class="wrap"><div class="section-head"><div class="kicker">Get in touch</div><h2>Request a recycling collection.</h2><p>Tell us what you have and where you are. Your request will open in WhatsApp for you to send to our team.</p></div>
      <div class="contact-grid"><div class="contact-panel"><h3>Let's keep it clean & green.</h3><div class="contact-item"><small>Call or WhatsApp</small><a href="tel:+27675537252">067 553 7252</a></div><div class="contact-item"><small>Service areas</small>Escombe, Chatsworth & surrounding areas</div><div class="contact-item"><small>Materials collected</small>Cardboard • Cans • Plastic bottles</div><div class="contact-item"><small>Our promise</small>Fast, friendly and reliable collection.</div><a class="btn light" style="margin-top:20px" href="https://wa.me/27675537252" target="_blank" rel="noopener">Message GreenCo</a></div>
        <form id="collectionForm"><div class="form-grid">
          <div class="field"><label for="name">Your name *</label><input id="name" required placeholder="Full name"></div>
          <div class="field"><label for="phone">Your phone number *</label><input id="phone" required type="tel" placeholder="Contact number"></div>
          <div class="field"><label for="material">What do you have? *</label><select id="material" required><option value="">Select material</option><option>Cardboard</option><option>Cans</option><option>Plastic bottles</option><option>More than one material</option></select></div>
          <div class="field"><label for="quantity">Approximate quantity</label><input id="quantity" placeholder="e.g. 5 bags / 10 boxes"></div>
          <div class="field full"><label for="location">Collection area / address *</label><input id="location" required placeholder="Suburb and collection address"></div>
          <div class="field full"><label for="message">Additional details</label><textarea id="message" placeholder="Any helpful details about your collection"></textarea></div>
          <div class="field full"><button class="btn" type="submit">Send Collection Request via WhatsApp →</button></div>
        </div></form>
      </div>
    </div></section>
  </main>
  <footer><div class="wrap"><div class="footer-main"><div class="footer-brand">GREENCO <small>RECYCLING</small></div><div>Cleaner spaces. Greener future. Better tomorrow.</div><a class="btn light" href="https://wa.me/27675537252" target="_blank" rel="noopener">067 553 7252</a></div>
    <div class="footer-bottom"><span>© <span id="year"></span> GreenCo Recycling. All rights reserved.</span><span>Website Designed by <a class="jas-credit" href="https://tinyurl.com/JAS-Advertising-nd-Web-Solu" target="_blank" rel="noopener">JAS Advertising & Web Solutions</a></span></div>
  </div></footer>
  <script>
    document.getElementById('year').textContent = new Date().getFullYear();
    document.getElementById('collectionForm').addEventListener('submit', function(e){
      e.preventDefault();
      const val = id => document.getElementById(id).value.trim();
      const msg = 'GREENCO RECYCLING - COLLECTION REQUEST%0A%0A'
        + 'Name: ' + encodeURIComponent(val('name'))
        + '%0APhone: ' + encodeURIComponent(val('phone'))
        + '%0AMaterial: ' + encodeURIComponent(val('material'))
        + '%0AQuantity: ' + encodeURIComponent(val('quantity') || 'Not specified')
        + '%0ALocation: ' + encodeURIComponent(val('location'))
        + '%0ADetails: ' + encodeURIComponent(val('message') || 'None');
      window.open('https://wa.me/27675537252?text=' + msg, '_blank', 'noopener');
    });
  </script>

  <script>
    (function(){
      const screen = document.getElementById('greenco-intro-screen');
      const video = document.getElementById('greenco-intro-video');
      const skip = document.getElementById('greenco-skip');
      let closed = false;
      function closeIntro(){
        if(closed) return;
        closed = true;
        screen.style.transition = 'opacity .65s ease';
        screen.style.opacity = '0';
        document.body.classList.remove('intro-lock');
        setTimeout(()=>screen.remove(), 700);
        try { sessionStorage.setItem('greencoIntroSeen','1'); } catch(e) {}
      }
      skip.addEventListener('click', closeIntro);
      video.addEventListener('ended', closeIntro);
      video.addEventListener('error', closeIntro);
      let seen = false;
      try { seen = sessionStorage.getItem('greencoIntroSeen') === '1'; } catch(e) {}
      if(seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        closeIntro();
      } else {
        const playPromise = video.play();
        if(playPromise && playPromise.catch) playPromise.catch(()=>{ /* muted autoplay may be blocked; skip remains available */ });
        setTimeout(()=>{ if(!closed && video.readyState === 0) closeIntro(); }, 9000);
      }
    })();
  </script>
\\n</body>
</html>`;\nexport default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/favicon.ico") return new Response("", { status: 204 });
    if (env.ASSETS && (url.pathname === "/greenco-intro.mp4" || url.pathname === "/greenco-preview.jpg" || url.pathname === "/assets/greenco-logo.jpg")) {
      return env.ASSETS.fetch(request);
    }
    const page = PAGE.replaceAll("__SITE_URL__", url.origin);
    return new Response(page, {
      headers: {
        "content-type": "text/html; charset=UTF-8",
        "cache-control": "public, max-age=300",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin"
      }
    });
  }
};
