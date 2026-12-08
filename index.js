const PAGE = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#073b28">
  <meta name="description" content="GreenCo Recycling collects cardboard, cans and plastic bottles in Escombe, Chatsworth and surrounding areas. We come to you!">
  <meta property="og:title" content="GreenCo Recycling | Keeping Our Community Clean & Green">
  <meta property="og:description" content="We collect cardboard, cans and plastic bottles. Serving Escombe, Chatsworth and surrounding areas.">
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
  </style>
</head>
<body>
  <div class="topbar"><div class="wrap"><span>♻ Keeping our community clean & green</span><span>Serving Escombe, Chatsworth & surrounding areas</span></div></div>
  <header><div class="wrap nav">
    <a class="brand" href="#home" aria-label="GreenCo Recycling home"><span class="brand-mark">♻</span><span><strong>GREENCO</strong><small>RECYCLING</small></span></a>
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
      const msg = \`GREENCO RECYCLING - COLLECTION REQUEST%0A%0AName: \${encodeURIComponent(val('name'))}%0APhone: \${encodeURIComponent(val('phone'))}%0AMaterial: \${encodeURIComponent(val('material'))}%0AQuantity: \${encodeURIComponent(val('quantity') || 'Not specified')}%0ALocation: \${encodeURIComponent(val('location'))}%0ADetails: \${encodeURIComponent(val('message') || 'None')}\`;
      window.open('https://wa.me/27675537252?text=' + msg, '_blank', 'noopener');
    });
  </script>
</body>
</html>`;
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/favicon.ico") return new Response("", { status: 204 });
    return new Response(PAGE, {
      headers: {
        "content-type": "text/html; charset=UTF-8",
        "cache-control": "public, max-age=300",
        "x-content-type-options": "nosniff",
        "referrer-policy": "strict-origin-when-cross-origin"
      }
    });
  }
};
