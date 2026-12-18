# <!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#ffffff">
<title>Nexoryn Tech | Graphic and web design</title>
<meta name="description" content="Nexoryn Tech turns ideas into stunning visuals and digital experiences that help your brand grow.">
<script>
  // Theme: light by default; remembers the visitor's choice
  (function(){var s=null;try{s=localStorage.getItem('theme')}catch(e){}
  document.documentElement.setAttribute('data-theme', s==='dark'?'dark':'light');})();
</script>
<link rel="icon" href="logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{
  color-scheme:light;
  --bg:#fff; --card:#fff; --hdr:rgba(255,255,255,.88); --hero2:rgba(255,233,220,.9); --hov:#f3c9b0; --hov2:#f0d6c6;
  --disc:radial-gradient(circle at 30% 25%,#fff,#ffe9dc 70%);
  --brand:#d9581a; --brand-2:#b8400f; --deep:#7a1506;
  --grad:linear-gradient(135deg,#e2621c 0%,#b8400f 55%,#7a1506 100%);
  --ink:#1d1310; --mute:#6a5a53; --line:#eee3dc; --soft:#fff7f2; --tint:#ffe9dc;
  --r:20px;
  --head:"Bricolage Grotesque","Segoe UI",system-ui,sans-serif;
  --body:"DM Sans","Segoe UI",system-ui,sans-serif;
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --bg:#140d0a; --card:#1e140f; --hdr:rgba(20,13,10,.86); --soft:#1a110d; --ink:#f7ede7; --mute:#bba99f;
  --line:#35251d; --tint:#3b1f12; --brand-2:#ff8e52; --hero2:rgba(96,38,14,.55); --hov:#6b3a24; --hov2:#5a3322;
  --disc:radial-gradient(circle at 30% 25%,#3d241a,#24150f 70%);
}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth;scroll-padding-top:84px;background:var(--bg)}
body{font:400 1.0625rem/1.65 var(--body);color:var(--ink);background:var(--bg);-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{max-width:100%;display:block}
a{color:inherit}
:focus-visible{outline:3px solid var(--brand);outline-offset:3px;border-radius:8px}
.wrap{width:min(1160px,92%);margin-inline:auto}
section{padding:clamp(72px,10vw,120px) 0}
h1,h2,h3{font-family:var(--head);line-height:1.05;letter-spacing:-.025em}
h2{font-size:clamp(2rem,4.4vw,3.1rem);max-width:17ch}
.lead{color:var(--mute);max-width:58ch;margin-top:16px}
.gtext{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}

/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:15px 28px;border-radius:999px;font:600 1rem var(--body);text-decoration:none;border:1.5px solid transparent;cursor:pointer;transition:transform .25s,box-shadow .25s,border-color .25s,background .25s}
.btn-primary{background:var(--grad);color:#fff;box-shadow:0 10px 28px -8px rgba(184,64,15,.55)}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 16px 34px -8px rgba(184,64,15,.6)}
.btn-ghost{background:var(--card);border-color:var(--line)}
.btn-ghost:hover{border-color:var(--brand);color:var(--brand-2)}
.btn:active{transform:scale(.98)}
.btn svg{width:18px;height:18px}

/* header */
header{position:sticky;top:0;z-index:30;transition:background .3s,box-shadow .3s}
header.scrolled{background:var(--hdr);backdrop-filter:saturate(1.6) blur(14px);box-shadow:0 1px 0 var(--line)}
.bar{display:flex;align-items:center;justify-content:space-between;height:76px}
.logo{display:flex;align-items:center;gap:12px;text-decoration:none;font:800 1.3rem var(--head);letter-spacing:-.02em}
.logo img{height:34px;width:auto}
nav ul{display:flex;align-items:center;gap:4px;list-style:none;padding:0}
nav a.link{display:block;padding:9px 16px;border-radius:999px;text-decoration:none;font-weight:500;color:var(--mute);transition:color .2s,background .2s}
nav a.link:hover{color:var(--ink)}
nav a.link.active{color:var(--brand-2);background:var(--tint)}
nav .btn{padding:10px 22px;margin-left:8px}
.menu-btn{display:none;background:var(--card);border:1.5px solid var(--line);border-radius:12px;width:46px;height:46px;cursor:pointer;color:var(--ink);place-items:center}
.menu-btn svg{width:22px;height:22px}

.right{display:flex;align-items:center;gap:10px}
.theme{width:46px;height:46px;border-radius:50%;border:1.5px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;display:grid;place-items:center;transition:border-color .2s,transform .25s,background .3s}
.theme:hover{border-color:var(--brand);transform:rotate(-12deg)}
.theme svg{width:21px;height:21px;grid-area:1/1;transition:opacity .25s,transform .35s}
.theme .sun{opacity:0;transform:rotate(-60deg) scale(.6)}
:root[data-theme="dark"] .theme .sun{opacity:1;transform:none}
:root[data-theme="dark"] .theme .moon{opacity:0;transform:rotate(60deg) scale(.6)}

/* hero */
.hero{position:relative;padding:clamp(40px,7vw,96px) 0 clamp(64px,9vw,112px);background:
  radial-gradient(900px 500px at 88% 8%,rgba(226,98,28,.16),transparent 60%),
  radial-gradient(700px 420px at 0% 0%,var(--hero2),transparent 60%),var(--bg)}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.9fr);gap:clamp(32px,6vw,72px);align-items:center}
.pill{display:inline-flex;align-items:center;gap:10px;padding:8px 16px;border:1px solid var(--line);border-radius:999px;background:var(--card);font-size:.92rem;font-weight:500;color:var(--mute);box-shadow:0 4px 14px -8px rgba(122,21,6,.25)}
.pill i{width:8px;height:8px;border-radius:50%;background:#2fa35b;box-shadow:0 0 0 4px rgba(47,163,91,.18)}
.hero h1{font-size:clamp(2.9rem,7.4vw,5.8rem);font-weight:800;margin-top:26px;max-width:11ch}
.hero p.sub{font-size:clamp(1.1rem,2vw,1.3rem);color:var(--mute);max-width:50ch;margin-top:24px}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin-top:36px}
.stage{position:relative;aspect-ratio:1;display:grid;place-items:center}
.stage::before,.stage::after{content:"";position:absolute;border-radius:50%;border:1.5px solid rgba(217,88,26,.22)}
.stage::before{inset:6%}
.stage::after{inset:-4%;border-style:dashed;border-color:rgba(217,88,26,.18);animation:spin 60s linear infinite}
.stage .disc{position:absolute;inset:14%;border-radius:50%;background:var(--disc);box-shadow:0 40px 80px -30px rgba(122,21,6,.45),inset 0 0 0 1px var(--card)}
.stage img{position:relative;width:58%;filter:drop-shadow(0 22px 28px rgba(122,21,6,.28));animation:float 7s ease-in-out infinite}
.chip{position:absolute;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 16px;font-weight:600;font-size:.92rem;box-shadow:0 14px 30px -14px rgba(122,21,6,.35);white-space:nowrap}
.chip.a{top:10%;left:-2%}.chip.b{bottom:14%;right:-4%}.chip.c{bottom:2%;left:10%}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes float{50%{transform:translateY(-12px)}}

/* strip */
.strip{border-block:1px solid var(--line);background:var(--soft);padding:18px 0}
.strip .wrap{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 44px;font:600 1.05rem var(--head);color:var(--brand-2)}

/* services */
.bento{display:grid;grid-template-columns:repeat(6,1fr);gap:18px;margin-top:52px}
.card{position:relative;overflow:hidden;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:34px;transition:transform .3s,box-shadow .3s,border-color .3s}
.card:hover{transform:translateY(-4px);border-color:var(--hov);box-shadow:0 24px 48px -24px rgba(122,21,6,.3)}
.card.s1{grid-column:span 4;background:var(--grad);color:#fff;border:0;min-height:260px}
.card.s2{grid-column:span 2}.card.s3{grid-column:span 6}
.card .ic{width:52px;height:52px;border-radius:15px;background:var(--tint);color:var(--brand-2);display:grid;place-items:center;margin-bottom:56px}
.card.s1 .ic{background:rgba(255,255,255,.18);color:#fff}
.card .ic svg{width:26px;height:26px}
.card h3{font-size:1.7rem}
.card p{margin-top:10px;color:var(--mute);max-width:46ch}
.card.s1 p{color:rgba(255,255,255,.86)}
.card.s3{display:grid;grid-template-columns:auto 1fr;gap:6px 28px;align-items:center}
.card.s3 .ic{margin:0;grid-row:span 2}


/* gallery */
.gal{position:relative;overflow:hidden;border-radius:28px;background:var(--grad);color:#fff;padding:clamp(36px,6vw,72px);display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:32px;align-items:center}
.gal::before{content:"";position:absolute;width:520px;height:520px;right:-140px;top:-180px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.22),transparent 65%)}
.gal>*{position:relative}
.gal h2{max-width:14ch}
.gal p{margin-top:16px;color:rgba(255,255,255,.88);max-width:46ch}
.gal .btn{background:#fff;color:var(--deep);box-shadow:0 14px 30px -12px rgba(0,0,0,.4)}
.gal .btn:hover{transform:translateY(-2px)}
.gal .side{display:grid;gap:14px;justify-items:start}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;max-width:340px;margin-left:auto}
.tiles i{aspect-ratio:1;border-radius:16px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.28)}
.tiles i:nth-child(2),.tiles i:nth-child(6){background:rgba(255,255,255,.3)}
.tiles i:nth-child(4){background:rgba(255,255,255,.08)}

.division{display:flex;gap:20px;align-items:center;margin-top:34px;padding:20px 24px;border:1px solid var(--line);border-radius:var(--r);background:var(--soft);max-width:660px}
.division img{width:72px;height:72px;flex:none;border-radius:18px;box-shadow:0 12px 26px -14px rgba(0,0,0,.45)}
.division h3{font-size:1.45rem}
.division p{margin:4px 0 0;font-size:.98rem;color:var(--mute)}

/* about */
.soft{background:var(--soft)}
.about{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(36px,6vw,88px);align-items:center}
.photo{position:relative}
.photo::before{content:"";position:absolute;inset:18px -18px -18px 18px;border-radius:var(--r);background:var(--grad);opacity:.9}
.photo img{position:relative;border-radius:var(--r);width:100%;aspect-ratio:760/950;object-fit:cover;object-position:50% 50%;background:var(--tint)}
.about p{color:var(--mute)}
.about p strong{color:var(--ink);font-weight:600}
.ticks{list-style:none;padding:0;margin-top:28px;display:grid;gap:14px}
.ticks li{display:flex;gap:14px;align-items:flex-start}
.ticks svg{flex:none;width:26px;height:26px;padding:5px;border-radius:50%;background:var(--grad);color:#fff;margin-top:1px}
.story{margin-top:clamp(48px,7vw,88px);background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:clamp(26px,4vw,44px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:18px 56px;align-items:center}
.story+.story{margin-top:18px}
.story h3{font-size:1.7rem}
.story p{color:var(--mute)}

/* faq */
.faq{max-width:780px;margin-top:44px;display:grid;gap:12px}
details{border:1px solid var(--line);border-radius:16px;padding:0 24px;background:var(--card);transition:border-color .2s,box-shadow .2s}
details[open]{border-color:var(--hov);box-shadow:0 18px 36px -24px rgba(122,21,6,.3)}
summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 0;font:600 1.15rem var(--head)}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";flex:none;width:32px;height:32px;border-radius:50%;background:var(--tint);color:var(--brand-2);display:grid;place-items:center;font:500 1.4rem/1 var(--body);transition:transform .25s,background .25s,color .25s}
details[open] summary::after{transform:rotate(45deg);background:var(--grad);color:#fff}
details p{color:var(--mute);padding:0 0 22px;max-width:62ch}

/* contact */
.contact{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(36px,6vw,88px)}
.info{display:grid;gap:14px;margin-top:34px}
.info a.row,.info div.row{display:flex;gap:16px;align-items:center;padding:16px 18px;background:var(--card);border:1px solid var(--line);border-radius:16px;text-decoration:none;transition:border-color .2s,transform .2s}
.info a.row:hover{border-color:var(--brand);transform:translateX(4px)}
.info .ic{flex:none;width:44px;height:44px;border-radius:12px;background:var(--tint);color:var(--brand-2);display:grid;place-items:center}
.info svg{width:22px;height:22px}
.info b{display:block;font-weight:600;line-height:1.3}
.info span{color:var(--mute);font-size:.95rem}
form{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:clamp(24px,4vw,40px);display:grid;gap:18px;box-shadow:0 30px 60px -34px rgba(122,21,6,.35)}
form h3{font-size:1.6rem}
label{display:grid;gap:7px;font-weight:500;font-size:.95rem}
input,textarea{font:inherit;color:var(--ink);background:var(--soft);border:1.5px solid transparent;border-radius:12px;padding:14px 16px;width:100%;transition:border-color .2s,background .2s,box-shadow .2s}
input:hover,textarea:hover{border-color:var(--hov2)}
input:focus,textarea:focus{outline:none;background:var(--card);border-color:var(--brand);box-shadow:0 0 0 4px var(--tint)}
textarea{min-height:140px;resize:vertical}
.note{font-size:.85rem;color:var(--mute)}

/* footer */
footer{background:var(--grad);color:#fff;padding:56px 0 36px}
.foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px}
footer .logo{color:#fff}
footer .logo img{height:40px;filter:brightness(0) invert(1)}
footer nav ul{gap:6px;flex-wrap:wrap}
footer a.link{color:rgba(255,255,255,.82);display:block;padding:6px 12px;text-decoration:none;border-radius:999px}
footer a.link:hover{color:#fff;background:rgba(255,255,255,.14)}
.copy{margin-top:36px;padding-top:24px;border-top:1px solid rgba(255,255,255,.22);display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:.92rem;color:rgba(255,255,255,.8)}

/* floating whatsapp */
.wa{position:fixed;right:20px;bottom:20px;z-index:25;width:58px;height:58px;border-radius:50%;background:#25a853;color:#fff;display:grid;place-items:center;box-shadow:0 14px 30px -8px rgba(37,168,83,.6);transition:transform .25s}
.wa:hover{transform:scale(1.08)}
.wa svg{width:28px;height:28px}

/* reveal */
.rv{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}
.rv.in{opacity:1;transform:none}

@media (max-width:900px){
  .menu-btn{display:grid}
  nav{position:absolute;left:4%;right:4%;top:76px;background:var(--card);border:1px solid var(--line);border-radius:20px;box-shadow:0 30px 60px -20px rgba(122,21,6,.3);padding:10px;display:none}
  nav.open{display:block}
  nav ul{flex-direction:column;align-items:stretch}
  nav a.link{padding:14px 16px}
  nav .btn{margin:6px 0 0}
  .hero-grid,.about,.story,.contact{grid-template-columns:1fr}
  .photo{max-width:420px;margin-inline:auto;width:100%}
  .photo::before{inset:14px -10px -14px 10px}
  .stage{max-width:380px;margin-inline:auto;width:100%}
  .bento{grid-template-columns:1fr}
  .card.s1,.card.s2,.card.s3{grid-column:auto}
  .card.s3{grid-template-columns:1fr}
  .card.s3 .ic{margin-bottom:28px}
  .gal{grid-template-columns:1fr}
  .tiles{margin-left:0;max-width:300px}
  .chip.a{left:0}.chip.b{right:0}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation:none!important;transition:none!important}
  .rv{opacity:1;transform:none}
}
</style>
</head>
<body>

<header id="top">
  <div class="wrap bar">
    <a class="logo" href="#top" aria-label="Nexoryn Tech home"><img src="logo.png" alt="">Nexoryn Tech</a>
    <div class="right">
    <nav id="nav" aria-label="Main">
      <ul>
        <li><a class="link" href="#services">Services</a></li>
        <li><a class="link" href="#gallery">Gallery</a></li>
        <li><a class="link" href="#about">About</a></li>
        <li><a class="link" href="#faq">FAQ</a></li>
        <li><a class="link" href="#contact">Contact</a></li>
        <li><a class="btn btn-primary" href="https://wa.me/2347083113927">Start a project</a></li>
      </ul>
    </nav>
    <button class="theme" type="button" aria-label="Switch to dark mode" aria-pressed="false">
      <svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 13.2A8.5 8.5 0 1 1 10.8 3a6.8 6.8 0 0 0 10.2 10.2Z"/></svg>
      <svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    </button>
    <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
    </button>
    </div>
  </div>
</header>

<main>
  <div class="hero">
    <div class="wrap hero-grid">
      <div>
        <span class="pill"><i></i>Open today, 9:00 am – 5:00 pm</span>
        <h1>Your vision, <span class="gtext">perfectly designed.</span></h1>
        <p class="sub">Nexoryn Tech turns ideas into powerful visuals and digital experiences that help your brand grow and stand out.</p>
        <div class="cta">
          <a class="btn btn-primary" href="https://wa.me/2347083113927">Message us on WhatsApp</a>
          <a class="btn btn-ghost" href="#services">See what we do</a>
        </div>
      </div>
      <div class="stage" aria-hidden="true">
        <div class="disc"></div>
        <img src="logo.png" alt="">
        <span class="chip a">Branding</span>
        <span class="chip b">Web design</span>
        <span class="chip c">Graphics</span>
      </div>
    </div>
  </div>

  <div class="strip"><div class="wrap"><span>Precision in design and code</span><span>Creative graphic design solutions</span><span>Built for startups and brands</span></div></div>

  <section id="services">
    <div class="wrap">
      <h2 class="rv">Designs that speak. Technology that works.</h2>
      <p class="lead rv">Professional graphic and web design for businesses ready to raise their brand presence.</p>
      <div class="division rv">
        <img src="renzy-design.png" alt="Renzy Design logo" width="72" height="72">
        <div><h3>Renzy Design</h3><p>The design arm of Nexoryn Tech. Our branding, logos, flyers and graphics carry the Renzy Design name.</p></div>
      </div>
      <div class="bento">
        <article class="card s1 rv">
          <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7v6c0 4 3.4 7 8 8 4.6-1 8-4 8-8V7l-8-4Z"/><path d="m9 12 2 2 4-4"/></svg></div>
          <h3>Branding and logos</h3>
          <p>A clear, memorable identity that makes your brand easy to recognise and trust.</p>
        </article>
        <article class="card s2 rv">
          <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg></div>
          <h3>Flyers and graphics</h3>
          <p>High-quality graphics for promotions and events that get noticed.</p>
        </article>
        <article class="card s3 rv">
          <div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div>
          <h3>Web design</h3>
          <p>Functional, good-looking websites that turn visitors into customers.</p>
        </article>
      </div>
    </div>
  </section>

  <section id="gallery" style="padding-top:0">
    <div class="wrap">
      <div class="gal rv">
        <div>
          <h2>See our work</h2>
          <p>Logos, flyers, branding and more. Browse our gallery on Pinterest to see what we've designed.</p>
          <div class="side" style="margin-top:30px">
            <a class="btn" href="https://pin.it/hbd2Kmt99" target="_blank" rel="noopener">View our gallery on Pinterest
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>
            </a>
          </div>
        </div>
        <div class="tiles" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
      </div>
    </div>
  </section>

  <section id="about" class="soft">
    <div class="wrap">
      <div class="about">
        <div class="photo rv"><img src="about.jpg" alt="Nexoryn Tech founder, with the Nexoryn Tech logo and the line Precision in Design and Code" width="760" height="950" loading="lazy"></div>
        <div class="rv">
          <h2>About the founder and our mission</h2>
          <p class="lead">Nexoryn Tech was founded by <strong>Adetayo Olamide</strong>, a student of Environmental Toxicology at the Federal University Oye Ekiti (FUOYE). He also founded <strong>Tech Spire Academy (TSA)</strong>, which empowers people ready to dive into tech.</p>
          <p style="margin-top:14px">His scientific background shapes the brand: precision, ethical practice and solutions that consider both people and the environment.</p>
          <ul class="ticks">
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>High-quality graphic design, branding and tech solutions</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>Innovation that supports sustainability and responsible development</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>Creativity and technology working together on real-world problems</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>Accessible, professional services for youth, startups and organizations</li>
          </ul>
        </div>
      </div>
      <div class="story rv">
        <h3>From Spark Tech to <span class="gtext">Nexoryn Tech</span></h3>
        <p>The brand launched as Spark Tech and became Nexoryn Tech to reflect its growth, wider scope and future-focused direction. The name changed; the values of creativity, reliability and excellence did not.</p>
      </div>
      <div class="story rv">
        <h3>EMDAV Studio</h3>
        <p>Nexoryn Tech and Pi Tech are the partners and founding owners of EMDAV Studio. EMDAV is broader than either brand, with other staff working under it.</p>
      </div>
    </div>
  </section>

  <section id="faq">
    <div class="wrap">
      <h2 class="rv">Frequently asked questions</h2>
      <div class="faq rv">
        <details open><summary>What does Nexoryn Tech do?</summary><p>We design logos, flyers, branding and websites for individuals, startups, businesses and institutions.</p></details>
        <details><summary>Is Nexoryn Tech the same as Spark Tech?</summary><p>Yes. Spark Tech was our original name. We renamed to Nexoryn Tech as the brand grew.</p></details>
        <details><summary>What is Renzy Design?</summary><p>Renzy Design is the design arm of Nexoryn Tech. It is the name behind our branding, logos, flyers and graphics.</p></details>
        <details><summary>What is EMDAV Studio?</summary><p>EMDAV Studio is a partnership owned by Nexoryn Tech and Pi Tech. It is broad in scope, and other staff work under EMDAV.</p></details>
        <details><summary>How do I start a project?</summary><p>Message us on WhatsApp or send the contact form below. Tell us what you need and we will reply with next steps.</p></details>
        <details><summary>Where are you based?</summary><p>Federal University Oye-Ekiti, Oye-Are Road, Oye, Nigeria.</p></details>
      </div>
    </div>
  </section>

  <section id="contact" class="soft">
    <div class="wrap contact">
      <div class="rv">
        <h2>Let's bring your idea to life</h2>
        <p class="lead">Every strong brand starts with an idea. Tell us yours.</p>
        <div class="info">
          <a class="row" href="https://wa.me/2347083113927"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.3 7.9L3 21l1.2-4.5A9 9 0 1 1 21 12Z"/></svg></span><span><b>WhatsApp</b><span>Message us directly</span></span></a>
          <a class="row" href="mailto:macyetp@gmail.com"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span><span><b>Email</b><span>macyetp@gmail.com</span></span></a>
          <a class="row" href="https://www.google.com/maps/search/?api=1&query=Federal+University+Oye-Ekiti" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg></span><span><b>Visit us</b><span>Federal University Oye-Ekiti, Oye-Are Road, Oye, Nigeria</span></span></a>
          <div class="row"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><span><b>Hours</b><span>Open today, 9:00 am – 5:00 pm</span></span></div>
        </div>
      </div>
      <form id="contact-form" class="rv">
        <h3>Drop us a line</h3>
        <label>Name<input name="name" autocomplete="name" required></label>
        <label>Email<input name="email" type="email" autocomplete="email" required></label>
        <label>Message<textarea name="message" required></textarea></label>
        <button class="btn btn-primary" type="submit">Send message</button>
        <p class="note">This opens your email app with your message ready to send.</p>
      </form>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    <div class="foot">
      <a class="logo" href="#top"><img src="logo.png" alt="">Nexoryn Tech</a>
      <nav aria-label="Footer"><ul>
        <li><a class="link" href="#services">Services</a></li>
        <li><a class="link" href="#gallery">Gallery</a></li>
        <li><a class="link" href="#about">About</a></li>
        <li><a class="link" href="#faq">FAQ</a></li>
        <li><a class="link" href="#contact">Contact</a></li>
      </ul></nav>
    </div>
    <div class="copy"><span>&copy; 2026 Nexoryn Tech (formerly Spark Tech). All rights reserved.</span><span>Design by Renzy Design</span></div>
  </div>
</footer>

<a class="wa" href="https://wa.me/2347083113927" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.3 7.9L3 21l1.2-4.5A9 9 0 1 1 21 12Z"/><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 .8c-.8-.4-1.4-1-1.8-1.8L12 10l-1-2-2 1Z"/></svg></a>

<script>
  // header shadow on scroll
  const hd = document.querySelector('header');
  const onScroll = () => hd.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  // light / dark toggle
  const root = document.documentElement, tbtn = document.querySelector('.theme');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  function paint(){
    const dark = root.getAttribute('data-theme') === 'dark';
    tbtn.setAttribute('aria-pressed', dark);
    tbtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeMeta.setAttribute('content', dark ? '#140d0a' : '#ffffff');
  }
  tbtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    paint();
  });
  paint();

  // mobile menu
  const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  const setMenu = o => { nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  // reveal on scroll + active nav link
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
  const links = [...document.querySelectorAll('header nav a.link')];
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), {rootMargin:'-45% 0px -50% 0px'});
  ['services','gallery','about','faq','contact'].forEach(id => so.observe(document.getElementById(id)));

  // contact form: opens the visitor's email app (swap for a form service for server-side delivery)
  document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = encodeURIComponent(f.get('message') + '\n\nFrom: ' + f.get('name') + ' (' + f.get('email') + ')');
    location.href = 'mailto:macyetp@gmail.com?subject=' + encodeURIComponent('Website enquiry from ' + f.get('name')) + '&body=' + body;
  });
</script>
</body>
</html>