<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<!-- NEXORYN STAY LOGGED IN: paste directly below <meta charset="utf-8"> -->
<script>
(function () {
  var KEY = 'nx-owner', LONG = 315360000, realFetch = window.fetch.bind(window), pending = null;
  function read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function write(r) { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {} }
  // tell the rest of the site that this device is logged in
  function mirror(token) { try { sessionStorage.setItem(KEY, JSON.stringify({ token: token, exp: Date.now() + LONG * 1000 })); } catch (e) {} }
  function record(d, base, key) {
    return { token: d.access_token, refresh: d.refresh_token, exp: Date.now() + d.expires_in * 1000, base: base, key: key };
  }
  function forget() { try { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {} }

  // get a new access token shortly before the old one expires
  function renew() {
    var r = read();
    if (!r || r.exp - 60000 > Date.now()) return Promise.resolve(r);
    return realFetch(r.base + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', headers: { apikey: r.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: r.refresh })
    }).then(function (res) {
      if (res.ok) return res.json().then(function (d) { var n = record(d, r.base, r.key); write(n); mirror(n.token); return n; });
      // the server rejected this device (password changed or session removed)
      if (res.status === 400 || res.status === 401 || res.status === 403) { forget(); location.reload(); }
      return read();
    }).catch(function () { return r; }); // offline: stay logged in and try later
  }
  function fresh() {
    if (!pending) {
      pending = (navigator.locks ? navigator.locks.request(KEY, renew) : renew())
        .then(function (r) { pending = null; return r; }, function () { pending = null; return read(); });
    }
    return pending;
  }

  window.fetch = function (url, o) {
    var u = String(url), h = o && o.headers;
    // at login: save this device
    if (u.indexOf('/auth/v1/token?grant_type=password') > -1) {
      return realFetch(url, o).then(function (res) {
        if (!res.ok) return res;
        return res.json().then(function (d) {
          write(record(d, u.split('/auth/')[0], h.apikey));
          d.expires_in = LONG;
          return new Response(JSON.stringify(d), { status: 200, headers: { 'Content-Type': 'application/json' } });
        });
      });
    }
    // later requests: always send a current token
    if (h && h.Authorization && read()) {
      return fresh().then(function (r) {
        if (r) h.Authorization = 'Bearer ' + r.token;
        return realFetch(url, o);
      });
    }
    return realFetch(url, o);
  };

  var saved = read();
  if (saved) mirror(saved.token);

  // only the Log out button signs this device out
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('#nx-out')) return;
    var r = read();
    if (r) realFetch(r.base + '/auth/v1/logout?scope=local', { method: 'POST', keepalive: true, headers: { apikey: r.key, Authorization: 'Bearer ' + r.token } }).catch(function () {});
    forget();
  }, true);
  addEventListener('storage', function (e) {
    if (e.key === KEY && !e.newValue) { forget(); location.reload(); }
  });
})();
</script>

<script>
window.nxReport=function(m){var b=document.getElementById('nx-err');if(!b){b=document.createElement('div');b.id='nx-err';b.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483647;background:#b3261e;color:#fff;padding:10px;border-radius:10px;font:14px sans-serif';b.onclick=function(){b.remove();};(document.querySelector('dialog[open]')||document.body||document.documentElement).appendChild(b);}b.textContent='Site error (send a screenshot): '+m;};
addEventListener('error',function(e){if(e.message&&e.message!=='Script error.')window.nxReport(e.message+' (line '+e.lineno+')');});
</script>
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
<link rel="icon" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5OTEgNzg0Ij48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwLjIiIHkxPSIwIiB4Mj0iMC41IiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjZGM1YjFhIi8+PHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSIjN2ExNTA2Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBmaWxsPSJ1cmwoI2cpIiBkPSJNMTAgMCAyMSAxOSAyNTEgMzc4IDI1MSAzODIgMCA3ODMgMTc1IDc4MyAxODQgNzgxIDE5NSA3NzUgMjA3IDc2MyAyMTUgNzUyIDM0OCA1MjEgMzUwIDUyMiAzNTAgNzgzIDUzMSA3ODMgNTMyIDc4MiA1MzIgNDk0IDUzMyA0OTMgNTk0IDQ5NCA2MDcgNDk4IDYxNiA1MDQgNjI0IDUxMiA2MzMgNTI1IDc2MiA3NTIgNzY4IDc2MCA3ODIgNzcyIDc5NyA3NzkgODE4IDc4MyA5OTAgNzgzIDgxOSA1MDMgODExIDQ5MyA3OTUgNDc3IDc4MSA0NjYgNzY0IDQ1NiA3NjcgNDUzIDc5MSA0NDMgODIxIDQyNSA4NDYgNDA1IDg2MiAzODkgODc4IDM2OSA4OTYgMzM5IDkwNSAzMTggOTE1IDI4MyA5MTkgMjU1IDkxOSAyMTAgOTE1IDE4MSA5MTAgMTYxIDkwMCAxMzQgODkyIDExOCA4ODMgMTA0IDg3MyA5MSA4NDUgNjQgODE1IDQ0IDc4MSAyOCA3NDEgMTUgNjkwIDUgNjQ5IDEgNjI2IDEgNjI1IDAgMzUwIDAgMzUwIDIxNiAzNDkgMjE3IDMzNiAxOTcgMjMxIDE4IDIxOCA1IDIxMSAyIDE5OSAwWk02MDEgNzcgNjI5IDc3IDY2MCA4MyA2NzcgODkgNjk1IDk4IDcyMCAxMTYgNzQxIDEzOCA3NTQgMTU3IDc2MyAxNzUgNzY5IDE5MiA3NzUgMjI0IDc3NSAyNTEgNzcyIDI3MSA3NjggMjg2IDc1NyAzMTIgNzM4IDM0MCA3MTcgMzYxIDY5NCAzNzcgNjc4IDM4NSA2NTggMzkyIDYzMiAzOTcgNTk3IDM5NyA1NjggMzkxIDU0MSAzODAgNTE1IDM2MyA0ODkgMzM3IDQ3MiAzMTEgNDYxIDI4NCA0NTUgMjU1IDQ1NSAyNDMgNDU0IDI0MiA0NTUgMjE5IDQ2MiAxODcgNDc1IDE1OCA0OTEgMTM1IDUxMyAxMTMgNTQwIDk1IDU2NiA4NCA1ODEgODBaIi8+PC9zdmc+" type="image/svg+xml">
<link rel="icon" href="data:image/png;base64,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" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="data:image/png;base64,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">
<link rel="manifest" href="manifest.json">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Nexoryn Tech">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<style>
/* Nexoryn Tech: shared styles used by every page (variables, header, footer, buttons, forms, install). */
:root{
  color-scheme:light;
  --bg:#fff; --card:#fff; --hdr:rgba(255,255,255,.88); --hero2:rgba(255,233,220,.9); --hov:#f3c9b0; --hov2:#f0d6c6;
  --disc:radial-gradient(circle at 30% 25%,#fff,#ffe9dc 70%);
  --brand:#d9581a; --brand-2:#b8400f; --deep:#7a1506;
  --grad:linear-gradient(135deg,#c4500e 0%,#b8400f 55%,#7a1506 100%);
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
.gtext{color:var(--brand-2)}
.soft{background:var(--soft)}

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
.logo svg{height:34px;width:43px;flex:none}
nav ul{display:flex;align-items:center;gap:2px;list-style:none;padding:0}
nav a.link{display:block;padding:9px 14px;border-radius:999px;text-decoration:none;font-weight:500;color:var(--mute);transition:color .2s,background .2s}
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

/* form fields */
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
footer .logo svg{height:40px;width:51px;--lf:#fff}
footer nav ul{gap:6px;flex-wrap:wrap}
footer a.link{color:rgba(255,255,255,.82);display:block;padding:6px 12px;text-decoration:none;border-radius:999px}
footer a.link:hover{color:#fff;background:rgba(255,255,255,.14)}
.copy{margin-top:36px;padding-top:24px;border-top:1px solid rgba(255,255,255,.22);display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:.92rem;color:rgba(255,255,255,.8)}

/* floating whatsapp */
.wa{position:fixed;right:20px;bottom:20px;z-index:25;width:58px;height:58px;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;box-shadow:0 14px 30px -8px rgba(0,0,0,.3);transition:transform .25s}
.wa:hover{transform:scale(1.08)}
.wa svg{width:28px;height:28px}

/* install button + tip */
.install{display:none;align-items:center;gap:8px;height:46px;padding:0 18px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:600 .95rem var(--body);cursor:pointer;transition:border-color .2s,color .2s,transform .2s}
.install:hover{border-color:var(--brand);color:var(--brand-2)}
.install.show{display:inline-flex}
.install svg{width:19px;height:19px;flex:none}
.tip{position:fixed;left:50%;bottom:92px;z-index:40;transform:translate(-50%,16px);width:min(92%,380px);background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:18px;padding:16px 18px;box-shadow:0 24px 50px -18px rgba(122,21,6,.45);font-size:.95rem;line-height:1.5;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s}
.tip.show{opacity:1;transform:translate(-50%,0);pointer-events:auto}
.tip b{display:block;font-family:var(--head);font-size:1.05rem;margin-bottom:4px}
.tip button{margin-top:10px;border:0;background:var(--grad);color:#fff;font:600 .9rem var(--body);padding:8px 18px;border-radius:999px;cursor:pointer}

/* reveal */
.rv{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}
.rv.in{opacity:1;transform:none}

/* the full menu needs about 1200px, so collapse to the menu button below that */
@media (max-width:1200px){
  .menu-btn{display:grid}
  nav{position:absolute;left:4%;right:4%;top:76px;background:var(--card);border:1px solid var(--line);border-radius:20px;box-shadow:0 30px 60px -20px rgba(122,21,6,.3);padding:10px;display:none}
  nav.open{display:block}
  nav ul{flex-direction:column;align-items:stretch}
  nav a.link{padding:14px 16px}
  nav .btn{margin:6px 0 0}
  footer nav ul{flex-direction:row}
  footer nav a.link{padding:6px 12px}
}
@media (max-width:560px){
  .install{width:46px;padding:0;justify-content:center}
  .install span{display:none}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation:none!important;transition:none!important}
  .rv{opacity:1;transform:none}
}

</style>
<style>
/* hero */
.hero{position:relative;overflow-x:clip;padding:clamp(40px,7vw,96px) 0 clamp(64px,9vw,112px);background:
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
.stage::after{display:none}
.stage .disc{position:absolute;inset:14%;border-radius:50%;background:var(--disc);box-shadow:0 40px 80px -30px rgba(122,21,6,.45),inset 0 0 0 1px var(--card)}
.stage svg{position:relative;width:58%;aspect-ratio:991/784;filter:drop-shadow(0 12px 18px rgba(122,21,6,.18))}
.chip{position:absolute;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 16px;font-weight:600;font-size:.92rem;box-shadow:0 14px 30px -14px rgba(122,21,6,.35);white-space:nowrap}
.chip.a{top:10%;left:-2%}.chip.b{bottom:14%;right:-4%}.chip.c{bottom:2%;left:10%}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes float{50%{transform:translateY(-12px)}}

/* strip */
.strip{border-block:1px solid var(--line);background:var(--soft);padding:18px 0}
.strip .wrap{display:flex;flex-wrap:nowrap;justify-content:center;gap:clamp(12px,4vw,44px);font:600 clamp(.75rem,3.6vw,1.05rem) var(--head);white-space:nowrap;color:var(--brand-2)}
.strip span+span{border-left:1px solid var(--brand-2);padding-left:clamp(12px,4vw,44px)}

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
.division svg{width:72px;height:72px;flex:none;border-radius:18px;box-shadow:0 12px 26px -14px rgba(0,0,0,.45)}
.division h3{font-size:1.45rem}
.division p{margin:4px 0 0;font-size:.98rem;color:var(--mute)}

/* about */
.about{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:clamp(36px,6vw,88px);align-items:center}
.photo{position:relative}
.nophoto{grid-template-columns:1fr}
.nophoto .photo{display:none}
.photo::before{content:"";position:absolute;inset:18px -18px -18px 18px;border-radius:var(--r);background:var(--grad);opacity:.9}
.photo img{position:relative;border-radius:var(--r);width:100%;height:auto;aspect-ratio:760/950;object-fit:cover;object-position:50% 50%;background:var(--tint)}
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
#contact-form{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:clamp(24px,4vw,40px);display:grid;gap:18px;box-shadow:0 30px 60px -34px rgba(122,21,6,.35)}
#contact-form h3{font-size:1.6rem}

/* calculator promo */
.calc-cta{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:clamp(28px,5vw,64px);align-items:center;background:var(--soft);border:1px solid var(--line);border-radius:28px;padding:clamp(30px,5vw,60px)}
.calc-cta h2{max-width:18ch}
.calc-cta p{color:var(--mute);max-width:46ch;margin-top:16px}
.calc-cta .btn{margin-top:28px}
.est{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:24px;box-shadow:0 30px 60px -34px rgba(122,21,6,.4);display:grid;gap:12px}
.est small{color:var(--mute);font-weight:600;letter-spacing:.06em;text-transform:uppercase;font-size:.72rem}
.est .line{display:flex;justify-content:space-between;gap:16px;font-size:.98rem;padding-bottom:12px;border-bottom:1px dashed var(--line)}
.est .line span:last-child{font-weight:600;white-space:nowrap}
.est .tot{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.est .tot b{font:800 2rem var(--head);letter-spacing:-.02em}
details p a{color:var(--brand-2);font-weight:600}

@media (max-width:900px){
  .hero-grid,.about,.story,.contact,.calc-cta{grid-template-columns:1fr}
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
/* page header */
.phead{padding:clamp(36px,6vw,72px) 0 clamp(20px,3vw,32px);background:
  radial-gradient(900px 420px at 90% 0%,rgba(226,98,28,.14),transparent 60%),
  radial-gradient(700px 380px at 0% 0%,var(--hero2),transparent 60%),var(--bg)}
.phead h2{font-size:clamp(2.4rem,6vw,4.4rem);font-weight:800;margin-top:22px;max-width:14ch}

/* layout */
.calc{padding:clamp(24px,4vw,40px) 0 clamp(72px,9vw,110px)}
.calc-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:clamp(20px,3vw,36px);align-items:start}
.steps{display:grid;gap:18px}
.panel{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:clamp(22px,3.4vw,34px)}
.sh{display:flex;align-items:center;gap:14px;margin-bottom:22px}
.sh .n{flex:none;width:38px;height:38px;border-radius:12px;background:var(--grad);color:#fff;display:grid;place-items:center;font:700 .95rem var(--head)}
.sh h2{font-size:1.45rem;max-width:none;letter-spacing:-.02em}
.fields{display:grid;gap:18px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.span2{grid-column:1/-1}
fieldset{border:0;padding:0;min-width:0}
legend{font-weight:600;font-size:.95rem;margin-bottom:6px;padding:0}
.hint{font-size:.86rem;color:var(--mute);margin-bottom:12px}
.stack{display:grid;gap:22px}

/* option cards (radio and checkbox) */
.opts{display:grid;gap:10px}
.opts.c3{grid-template-columns:repeat(3,minmax(0,1fr))}
.opts.c2{grid-template-columns:repeat(2,minmax(0,1fr))}
.opt{position:relative;display:block;cursor:pointer}
.opt input{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;border:0;background:none;opacity:0;cursor:pointer}
.opt-body{position:relative;display:flex;flex-direction:column;gap:2px;height:100%;padding:14px 44px 14px 16px;border:1.5px solid var(--line);border-radius:14px;background:var(--card);transition:border-color .2s,background .2s,box-shadow .2s}
.opt:hover .opt-body{border-color:var(--hov)}
.opt-body::after{content:"";position:absolute;top:12px;right:12px;width:22px;height:22px;border-radius:50%;border:1.5px solid var(--line);background:var(--card) center/12px no-repeat;transition:background-color .2s,border-color .2s}
.opts.sq .opt-body::after{border-radius:7px}
.opt input:checked + .opt-body{border-color:var(--brand);background:var(--tint);box-shadow:0 0 0 3px rgba(217,88,26,.14)}
.opt input:checked + .opt-body::after{border-color:transparent;background-color:var(--brand);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23fff' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12 5 5 9-10'/%3E%3C/svg%3E")}
.opt input:focus-visible + .opt-body{outline:3px solid var(--brand);outline-offset:2px}
.opt-t{font-weight:600;line-height:1.3}
.opt-s{font-size:.88rem;color:var(--mute);line-height:1.4}
.opt-p{font:700 .98rem var(--head);color:var(--brand-2);margin-top:6px}

/* quantity stepper */
.qty{display:inline-flex;align-items:center;border:1.5px solid var(--line);border-radius:999px;background:var(--soft);overflow:hidden}
.qty button{width:50px;height:50px;border:0;background:none;color:var(--ink);font:600 1.5rem var(--body);cursor:pointer;transition:background .2s}
.qty button:hover{background:var(--tint)}
.qty input{width:76px;text-align:center;border:0;border-radius:0;background:transparent;padding:12px 0;font-weight:600;-moz-appearance:textfield;appearance:textfield}
.qty input::-webkit-outer-spin-button,.qty input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.qty input:focus{box-shadow:none;background:var(--card)}

/* summary */
.sum{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:clamp(22px,3vw,32px);box-shadow:0 30px 60px -34px rgba(122,21,6,.35)}
.sum .k{display:block;font-size:.78rem;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--mute)}
.total{font:800 clamp(2.4rem,5vw,3.2rem)/1.05 var(--head);letter-spacing:-.03em;margin-top:6px}
.items{list-style:none;padding:0;margin:22px 0;display:grid;gap:10px;font-size:.95rem}
.items li{display:flex;justify-content:space-between;gap:14px;padding-bottom:10px;border-bottom:1px dashed var(--line)}
.items li span:first-child{color:var(--mute)}
.items li span:last-child{font-weight:600;white-space:nowrap}
.acts{display:grid;gap:10px}
.acts .btn{width:100%}
.acts .btn[aria-disabled="true"]{opacity:.55;pointer-events:none}
.status{min-height:1.4em;font-size:.9rem;color:var(--mute);margin-top:12px}
.status.err{color:#c0392b}
:root[data-theme="dark"] .status.err{color:#ff8a78}
.sum .note{margin-top:14px}
@media (min-width:901px) and (min-height:760px){.sum{position:sticky;top:96px}}

/* mobile total bar */
.mbar{position:fixed;left:0;right:0;bottom:0;z-index:28;display:none;align-items:center;justify-content:space-between;gap:12px;padding:12px 4% calc(12px + env(safe-area-inset-bottom));background:var(--hdr);backdrop-filter:saturate(1.6) blur(14px);border-top:1px solid var(--line);transform:translateY(110%);transition:transform .3s}
.mbar.on{transform:none}
.mbar small{display:block;color:var(--mute);font-size:.78rem;line-height:1.2}
.mbar b{font:800 1.45rem var(--head);letter-spacing:-.02em}
.mbar .btn{padding:12px 22px}

.nojs{padding:20px;border:1px dashed var(--line);border-radius:var(--r);color:var(--mute)}

@media (max-width:900px){
  .calc-grid{grid-template-columns:1fr}
  .mbar{display:flex}
  .calc{padding-bottom:130px}
}
@media (max-width:700px){
  .opts.c3{grid-template-columns:repeat(2,minmax(0,1fr))}
  .two{grid-template-columns:1fr}
}
@media (max-width:520px){
  .opts.c2,.opts.q3{grid-template-columns:1fr}
  .opt-body{padding-right:40px}
}
</style>
<script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js" defer></script>
<style id="liquid-theme">
/* ===== Liquid theme ===== */
:root{
  --glass:rgba(255,255,255,.60); --glass-soft:rgba(255,244,236,.55); --glass-strong:rgba(255,255,255,.78);
  --glass-line:rgba(255,255,255,.65);
  --flow:linear-gradient(120deg,#e2621c,#b8400f 30%,#7a1506 55%,#c9501a 80%,#e2621c);
}
:root[data-theme="dark"]{
  --glass:rgba(34,22,16,.58); --glass-soft:rgba(30,19,14,.5); --glass-strong:rgba(32,21,15,.8);
  --glass-line:rgba(255,190,150,.14);
}
body{background:transparent}

body{background:var(--bg)}
.hero,.phead{background:var(--bg)}
.gtext{background:none;color:var(--brand-2)}

footer{margin-top:0}

.grp{grid-column:1/-1;font:700 1rem var(--head);color:var(--brand-2);margin-top:10px}
.cur{margin:4px 0 8px;max-width:340px}
.cur select{font:inherit;color:var(--ink);background:var(--soft);border:1.5px solid var(--line);border-radius:12px;padding:12px 14px;width:100%}

/* install pop-up */
.ipop{position:fixed;inset:0;z-index:60;display:grid;place-items:center;padding:20px;background:rgba(26,10,4,.5);
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);opacity:0;visibility:hidden;transition:opacity .4s,visibility .4s}
.ipop.show{opacity:1;visibility:visible}
.ipop-card{position:relative;isolation:isolate;overflow:hidden;width:min(440px,100%);text-align:center;padding:38px 28px 26px;border-radius:34px;
  background:var(--glass-strong);border:1px solid var(--glass-line);box-shadow:0 40px 90px -30px rgba(122,21,6,.6),inset 0 1px 0 var(--glass-line);
  backdrop-filter:blur(24px) saturate(1.5);-webkit-backdrop-filter:blur(24px) saturate(1.5);
  transform:translateY(34px) scale(.93);transition:transform .6s cubic-bezier(.2,1.25,.4,1)}
.ipop.show .ipop-card{transform:none}
.ipop-x{position:absolute;top:14px;right:14px;width:38px;height:38px;border-radius:50%;border:1px solid var(--glass-line);background:var(--glass);color:var(--ink);cursor:pointer;font-size:1.3rem;line-height:1;display:grid;place-items:center}
.ipop-x:hover{border-color:var(--brand)}
.ipop-icon{width:92px;height:92px;margin:0 auto 20px;display:grid;place-items:center;background-color:var(--brand);
  border-radius:24px;background-image:var(--grad)}
.ipop-icon svg{width:50px;height:40px;--lf:#fff}
.ipop h3{font-size:1.75rem}
.ipop p{color:var(--mute);margin-top:10px}
.ipop ul{list-style:none;padding:0;margin:20px 0 0;display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.ipop li{padding:7px 14px;border-radius:999px;background:var(--tint);color:var(--brand-2);font-size:.86rem;font-weight:600}
.ipop-steps{display:none;margin-top:18px;padding:14px 16px;border-radius:16px;background:var(--soft);border:1px solid var(--line);text-align:left;font-size:.93rem;color:var(--ink)}
.ipop-steps.show{display:block}
.ipop-steps ol{margin:6px 0 0;padding-left:20px;color:var(--mute)}
.ipop-act{display:grid;gap:10px;margin-top:24px}
.ipop-act .btn{width:100%}

/* glass-liquid theme switch */
.theme{position:relative;display:block;width:60px;height:32px;padding:0;border-radius:999px;cursor:pointer;
  background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.22)),rgba(226,98,28,.16);
  border:1px solid rgba(255,255,255,.75);
  box-shadow:inset 0 2px 5px rgba(184,64,15,.22),inset 0 -1px 1px rgba(255,255,255,.7),0 6px 16px -8px rgba(122,21,6,.45);
  backdrop-filter:blur(12px) saturate(1.5);-webkit-backdrop-filter:blur(12px) saturate(1.5);
  transition:background .5s,border-color .5s,box-shadow .5s}
.theme:hover{border-color:rgba(255,255,255,.95);transform:none}
.theme::after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;
  background:radial-gradient(circle at 32% 26%,#fff 0,#ffe6d3 45%,#f39a5b 100%);
  box-shadow:0 4px 10px -2px rgba(184,64,15,.55),inset 0 -2px 4px rgba(184,64,15,.25),inset 0 1px 2px #fff;
  transition:transform .55s cubic-bezier(.3,1.55,.5,1),width .3s,background .5s,box-shadow .5s}
.theme:active::after{width:31px}
.theme svg{position:absolute;top:50%;width:14px;height:14px;margin-top:-7px;z-index:1;opacity:1;transform:none;grid-area:auto;
  transition:color .4s,opacity .4s,transform .5s cubic-bezier(.3,1.55,.5,1)}
.theme .sun{left:9px;color:#b8400f;opacity:1;transform:none}
.theme .moon{right:9px;color:#a08577;opacity:.75}
:root[data-theme="dark"] .theme{
  background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.03)),rgba(255,140,80,.1);
  border-color:rgba(255,190,150,.28);
  box-shadow:inset 0 2px 6px rgba(0,0,0,.55),inset 0 -1px 1px rgba(255,190,150,.12),0 6px 18px -8px rgba(0,0,0,.7)}
:root[data-theme="dark"] .theme::after{transform:translateX(28px);
  background:radial-gradient(circle at 32% 26%,#7b5240 0,#3a241a 55%,#1c110c 100%);
  box-shadow:0 4px 10px -2px rgba(0,0,0,.7),inset 0 1px 2px rgba(255,200,170,.4)}
:root[data-theme="dark"] .theme:active::after{transform:translateX(21px);width:31px}
:root[data-theme="dark"] .theme .sun{color:#a08577;opacity:.7;transform:none}
:root[data-theme="dark"] .theme .moon{color:#ffd9bf;opacity:1;transform:none}

/* calculator lives on its own page view */
#calculator{display:none}
body.view-calc #calculator{display:block}
body.view-calc main>:not(#calculator){display:none}
#calculator .phead{padding-top:clamp(28px,4vw,48px)}
.back{display:flex;width:fit-content;align-items:center;gap:8px;margin-bottom:22px;padding:8px 16px 8px 12px;border-radius:999px;text-decoration:none;font-weight:600;font-size:.93rem;color:var(--brand-2);
  background:var(--glass);border:1px solid var(--glass-line);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:transform .25s,border-color .25s}
.back:hover{border-color:var(--brand);transform:translateX(-3px)}
.back svg{width:18px;height:18px}
@media (max-width:480px){.ipop{align-items:end;padding:12px}.ipop-card{border-radius:30px}}

/* compact install pop-up: small card in the corner, page stays usable */
.ipop{inset:auto 18px 92px auto;left:auto;width:min(350px,calc(100vw - 24px));display:block;padding:0;background:none;
  backdrop-filter:none;-webkit-backdrop-filter:none;pointer-events:none;transform:translateY(18px);
  transition:opacity .4s,visibility .4s,transform .5s cubic-bezier(.2,1.2,.4,1)}
.ipop.show{pointer-events:auto;transform:none}
.ipop-card{width:auto;padding:14px 16px;border-radius:22px;text-align:left;display:grid;grid-template-columns:auto 1fr;gap:2px 12px;align-items:center;
  box-shadow:0 22px 50px -18px rgba(122,21,6,.6),inset 0 1px 0 var(--glass-line);transform:none}
.ipop-icon{width:46px;height:46px;margin:0;grid-row:span 2;box-shadow:0 10px 20px -8px rgba(184,64,15,.6)}
.ipop-icon svg{width:26px;height:21px}
.ipop h3{font-size:1.02rem;line-height:1.2;padding-right:26px}
.ipop p{font-size:.82rem;line-height:1.35;margin-top:2px}
.ipop ul{display:none}
.ipop-x{top:8px;right:8px;width:26px;height:26px;font-size:1.05rem}
.ipop-steps{grid-column:1/-1;margin-top:10px;padding:10px 12px;font-size:.84rem;border-radius:12px}
.ipop-act{grid-column:1/-1;display:flex;gap:8px;margin-top:10px}
.ipop-act .btn{width:auto;flex:1;padding:9px 12px;font-size:.88rem}
.ipop-act #ipop-install{flex:1.5}
@media (max-width:480px){.ipop{inset:auto 12px 90px 12px;width:auto;padding:0}.ipop-card{border-radius:20px}}
</style>
<style id="toolkit-style">
#toolkit{display:none}
body.view-tool #toolkit{display:block}
body.view-tool main>:not(#toolkit){display:none}
#toolkit .phead{padding-top:clamp(28px,4vw,48px)}
#toolkit .phead h2{max-width:none}
.tk{padding:clamp(24px,4vw,40px) 0 clamp(72px,9vw,110px)}
.tk-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px}
.tk-tabs button{padding:11px 18px;border-radius:999px;border:1.5px solid var(--glass-line);background:var(--glass);color:var(--mute);font:600 .95rem var(--body);cursor:pointer}
.tk-tabs button.active{background:var(--grad);border-color:transparent;color:#fff}
.tk .tool{display:none}
.tk .tool.active{display:grid;gap:18px}
.tk-h{font:700 1.3rem var(--head);margin-bottom:20px}
.tk-grid,.tk .results,.tk .preset-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.tk label{align-content:start}
.tk select{font:inherit;color:var(--ink);background:var(--soft);border:1.5px solid var(--line);border-radius:12px;padding:14px 12px;width:100%}
.tk input{border-color:var(--line)}
.tk-acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.tk-out,.tk .result{background:var(--soft);border:1px solid var(--line);border-radius:14px;padding:16px;min-width:0;overflow-wrap:anywhere}
.tk-out{margin-top:16px}
.tk .result small,.tk .preset small{display:block;color:var(--mute)}
.tk .result strong{font:800 1.3rem var(--head)}
.tk-note{margin:14px 0}
.tk .preset{text-align:left;padding:14px;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:inherit;cursor:pointer}
.tk .preset:hover{border-color:var(--brand)}
.tk .preset b{display:block;line-height:1.3}
.tk .good{color:#1c7c49}.tk .bad{color:#c0392b}
:root[data-theme="dark"] .tk .good{color:#4ade80}:root[data-theme="dark"] .tk .bad{color:#ff8a78}
/* keep the header on one line now that there is one more menu link */
header nav a{white-space:nowrap}
@media (min-width:1201px){header nav a.link{padding:9px 10px}header nav .btn{padding:10px 16px;margin-left:4px}header .install{width:46px;padding:0;justify-content:center}header .install span{display:none}header .logo{white-space:nowrap}}
@media (min-width:1201px) and (max-width:1340px){header nav a.link{padding:9px 6px;font-size:.93rem}header .logo{font-size:1.1rem}}
@media (max-width:560px){.tk-grid{grid-template-columns:1fr}}
</style>
<style id="nx-style">
.skip{position:fixed;left:12px;top:-80px;z-index:200;background:var(--card);color:var(--ink);padding:10px 18px;border-radius:12px;border:2px solid var(--brand)}
.skip:focus{top:12px}
.nx-page{display:none}
body.view-page main>:not(.nx-page){display:none}
.nx-page.on{display:block}
.nx-wrap{width:min(100% - 32px,640px);margin:0 auto;padding:40px 0 90px}
.nx-wrap h2{font-size:clamp(2rem,7vw,3rem)}
.nx-wrap h3{margin:26px 0 8px}
.nx-legal p,.nx-legal li{color:var(--mute);margin-bottom:10px}.nx-legal ul{padding-left:20px}
.nx-legal a{color:var(--brand-2);font-weight:600}
.nx-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin:18px 0}
.nx-btn{border:1.5px solid var(--line);background:var(--card);color:var(--ink);font:600 .92rem var(--body);padding:10px 18px;border-radius:999px;cursor:pointer;min-height:44px}
.nx-btn:hover{border-color:var(--brand)}
.nx-btn.main{background:var(--grad);color:#fff;border-color:transparent}
.nx-btn.danger{color:#b3261e}:root[data-theme="dark"] .nx-btn.danger{color:#ff9d90}
.nx-banner{padding:14px 16px;border-radius:14px;background:var(--tint);color:var(--ink);font-size:.92rem;margin-bottom:16px}
.nx-card{background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden;margin-bottom:22px;box-shadow:0 18px 40px -30px rgba(122,21,6,.5)}
.nx-head{display:flex;align-items:center;gap:12px;padding:14px 16px}
.nx-head small{display:block;color:var(--mute)}
.nx-av{width:40px;height:40px;flex:none;border-radius:50%;background:var(--grad);color:#fff;display:grid;place-items:center;font:700 .95rem var(--head);border:2px solid var(--card)}
.nx-card>img{display:block;width:100%;max-height:640px;object-fit:cover;background:var(--soft)}
.nx-body{padding:6px 16px 16px}
.nx-body p{overflow-wrap:anywhere;white-space:pre-line}
.nx-acts{display:flex;gap:6px;padding:8px 10px 0;flex-wrap:wrap;align-items:center}
.nx-act{display:inline-flex;gap:7px;align-items:center;min-height:44px;padding:0 12px;border:0;background:none;color:var(--ink);font:600 .92rem var(--body);cursor:pointer;border-radius:999px}
.nx-act:hover{background:var(--tint)}
.nx-act svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.9}
.nx-act[aria-pressed="true"]{color:var(--brand-2)}
.nx-act[aria-pressed="true"] svg{fill:currentColor;animation:nx-pop .4s}
@keyframes nx-pop{50%{transform:scale(1.35)}}
.nx-comments{list-style:none;margin:10px 0;padding:0}
.nx-comments li{padding:8px 0;border-top:1px solid var(--line);display:flex;gap:8px;justify-content:space-between;align-items:center;overflow-wrap:anywhere}
.nx-form{display:grid;gap:12px;margin-top:10px}
.nx-form[hidden]{display:none}
.nx-form label{display:grid;gap:6px;font-weight:600;font-size:.92rem}
.nx-form input,.nx-form textarea{border-color:var(--line)}
.nx-form textarea{min-height:90px;resize:vertical}
.nx-empty{text-align:center;color:var(--mute);padding:36px 16px;border:1.5px dashed var(--line);border-radius:20px}
/* avatar fan-out */
.nx-fan{display:inline-flex;padding:0 8px;margin-left:auto;background:none;border:0;cursor:pointer;min-height:44px;align-items:center}
.nx-fan .nx-av{width:30px;height:30px;font-size:.75rem;margin-left:-14px;transition:margin .35s cubic-bezier(.3,1.6,.5,1),transform .35s}
.nx-fan .nx-av:first-child{margin-left:0}
.nx-fan:hover .nx-av,.nx-fan:focus-visible .nx-av,.nx-fan.open .nx-av{margin-left:3px;transform:translateY(-3px)}
/* swipe actions + drag lift */
.nx-row{position:relative;margin-bottom:10px;border-radius:14px}
.nx-under{position:absolute;inset:0;display:flex;justify-content:flex-end;align-items:center;gap:6px;padding-right:8px;background:var(--tint);border-radius:14px}
.nx-over{position:relative;display:flex;gap:10px;align-items:center;padding:10px 12px;background:var(--card);border:1px solid var(--line);border-radius:14px;touch-action:pan-y;transition:transform .25s}
.nx-over span.t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nx-grip{cursor:grab;touch-action:none;background:none;border:0;color:var(--mute);font-size:1.3rem;min-width:36px;min-height:44px}
.nx-row.lift{z-index:5}.nx-row.lift .nx-over{transform:scale(1.04) rotate(-1deg);box-shadow:0 22px 40px -14px rgba(122,21,6,.55);border-color:var(--brand)}
/* carousel depth */
.nx-car{position:relative;height:380px;perspective:1100px;overflow:hidden;margin-top:24px;touch-action:pan-y}
.nx-slide{position:absolute;left:50%;top:14px;width:min(74vw,340px);height:340px;margin-left:calc(min(74vw,340px) / -2);border-radius:22px;overflow:hidden;background:var(--grad);color:#fff;border:0;padding:0;cursor:pointer;transition:transform .5s,opacity .5s,filter .5s}
.nx-slide img{width:100%;height:100%;object-fit:cover}
.nx-slide b{position:absolute;left:0;right:0;bottom:0;padding:30px 16px 14px;background:linear-gradient(transparent,rgba(0,0,0,.85));text-align:left;font:700 1.05rem var(--head)}
.nx-center{text-align:center;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:16px}
/* odometer */
.nx-odo{display:inline-flex;height:1.2em;line-height:1.2;overflow:hidden;vertical-align:bottom}
.nx-odo i{display:flex;flex-direction:column;font-style:normal;transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.nx-odo i b{height:1.2em;font-weight:inherit}
.nx-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
/* stars */
.nx-stars{border:0;padding:0;margin:0;display:flex;flex-direction:row-reverse;justify-content:flex-end}
.nx-stars legend{font-weight:600;font-size:.92rem}
.nx-stars input{position:absolute;opacity:0;width:1px;height:1px;padding:0}
.nx-stars label{font-size:2.2rem;color:var(--mute);cursor:pointer;padding:0 3px;display:block}
.nx-stars input:checked~label,.nx-stars label:hover,.nx-stars label:hover~label{color:#c4500e}
.nx-stars input:focus-visible+label{outline:3px solid var(--brand);border-radius:8px}
.nx-gold{color:#c4500e;letter-spacing:2px}:root[data-theme="dark"] .nx-gold{color:#ff9d5c}
.nx-score{display:flex;gap:14px;align-items:center;font:800 2.6rem var(--head);margin:14px 0}
.nx-score small{font:500 .95rem var(--body);color:var(--mute)}
/* toast stack */
.nx-toasts{position:fixed;right:14px;top:86px;z-index:150;display:flex;flex-direction:column-reverse;gap:8px;width:min(320px,calc(100% - 28px));pointer-events:none}
.nx-toast{background:var(--card);color:var(--ink);border:1px solid var(--line);border-left:5px solid var(--brand);border-radius:14px;padding:12px 14px;box-shadow:0 18px 40px -18px rgba(0,0,0,.45);animation:nx-in .35s;display:flex;gap:10px;align-items:center}
@keyframes nx-in{from{opacity:0;transform:translateX(40px)}}
/* checkmark draw */
.nx-check{width:26px;height:26px;flex:none;fill:none;stroke:#1c8a4b;stroke-width:3;stroke-linecap:round}
.nx-check path,.nx-check circle{stroke-dasharray:80;stroke-dashoffset:80;animation:nx-draw .6s forwards}
.nx-check path{animation-delay:.35s}
@keyframes nx-draw{to{stroke-dashoffset:0}}
dialog.nx-dlg{border:1px solid var(--line);border-radius:22px;background:var(--card);color:var(--ink);padding:26px 22px;width:min(92vw,420px);max-height:90vh}
dialog.nx-dlg::backdrop{background:rgba(20,8,4,.6)}
.nx-consent{position:fixed;left:12px;right:12px;bottom:12px;z-index:120;max-width:620px;margin:auto;background:var(--card);color:var(--ink);border:1.5px solid var(--brand);border-radius:20px;padding:18px;box-shadow:0 24px 60px -20px rgba(0,0,0,.5)}
.nx-consent div{display:flex;gap:10px;flex-wrap:wrap;margin-top:12px}
.nx-consent a{color:var(--brand-2);font-weight:600}
footer .nx-links{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:18px}
footer .nx-links a,footer .nx-links button{color:#fff;background:none;border:0;font:inherit;text-decoration:underline;cursor:pointer;padding:4px 0}
/* header and footer: each row stays on one straight line */
header .bar{flex-wrap:nowrap}
header .logo{white-space:nowrap;flex:none}
header .right{flex-wrap:nowrap;align-items:center;flex:none}
@media (max-width:480px){header .logo{font-size:1.05rem;gap:7px}header .logo .mark{width:34px;height:28px}header .right{gap:6px}header .install{width:40px;height:40px;padding:0;justify-content:center}header .install span{display:none}header .menu-btn{width:40px;height:40px}}
@media (max-width:359px){header .logo{font-size:.9rem}header .logo .mark{width:26px;height:22px}header .theme{transform:scale(.85);margin:0 -4px}}
footer .nx-links{flex-wrap:nowrap;gap:clamp(8px,3vw,24px);white-space:nowrap;font-size:clamp(.78rem,3.6vw,1rem)}
footer .copy{display:flex;flex-direction:column;gap:6px}
@media (max-width:999px){footer{padding-bottom:104px}}
@media (min-width:1000px){footer .copy{padding-right:64px}}
footer .copy span{white-space:nowrap;font-size:clamp(.6rem,2.85vw,.9rem)}
@media (min-width:1000px){footer .foot,footer .foot nav ul{display:flex;flex-wrap:nowrap;align-items:center;white-space:nowrap}footer .foot{justify-content:space-between}footer .foot nav ul{gap:4px}footer .foot nav a.link{padding-left:9px;padding-right:9px}footer .copy{flex-direction:row;justify-content:space-between}}
/* dark mode wipe */
::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}
@media (prefers-reduced-motion:reduce){.nx-slide,.nx-over,.nx-odo i,.nx-fan .nx-av{transition:none}.nx-toast,.nx-act svg{animation:none!important}.nx-check path,.nx-check circle{animation:none;stroke-dashoffset:0}}
</style>
<style id="nx-fx">
/* animated typing */
#nx-login .lg-field input.fx:not(:-webkit-autofill){-webkit-text-fill-color:transparent;caret-color:transparent}
.lg-type{position:absolute;left:0;right:0;top:24px;bottom:8px;overflow:hidden;white-space:pre;pointer-events:none;color:#1d1310}
.lg-type b{display:inline-block;font-weight:inherit}
.lg-type b.in{animation:lg-pop .42s cubic-bezier(.2,1.8,.4,1)}
@keyframes lg-pop{from{transform:translateY(14px) scale(.3);opacity:0;color:#e2621c}60%{color:#e2621c}}
.lg-type u{display:inline-block;width:2px;height:1.15em;margin-right:-2px;vertical-align:text-bottom;background:#d9581a;animation:lg-blink 1s steps(1) infinite}
@keyframes lg-blink{50%{opacity:0}}
.lg-hint{font-style:normal;position:absolute;left:0;top:24px;pointer-events:none;color:#b7a49a}
.lg-field.tap>svg{animation:lg-tap .3s ease-out}
@keyframes lg-tap{50%{transform:scale(1.3) rotate(-10deg)}}
/* confirmation, flip to logo, open the site from inside the logo */
dialog#nx-enter{position:fixed;inset:0;width:100%;height:100%;height:100dvh;max-width:100%;max-height:100%;margin:0;padding:0;border:0;background:transparent;overflow:hidden;outline:none}
dialog#nx-enter::backdrop{background:transparent}
#nx-enter canvas{position:absolute;inset:0;width:100%;height:100%;animation:en-fade .3s ease-out}
.en-mid{position:absolute;left:50%;top:44%;width:150px;height:150px;margin:-75px;perspective:700px}
.en-coin{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .8s cubic-bezier(.5,-.25,.3,1.3);animation:en-in .5s cubic-bezier(.2,1.6,.4,1)}
.en-coin.flip{transform:rotateY(180deg)}
.en-face{position:absolute;inset:0;border-radius:50%;background:#fff;display:grid;place-items:center;-webkit-backface-visibility:hidden;backface-visibility:hidden;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.en-face.back{transform:rotateY(180deg)}
.en-face svg{width:100px;height:80px;overflow:visible}
.en-check circle,.en-check path{fill:none;stroke:#d9581a;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;animation:en-draw .55s ease-out .25s forwards}
.en-check path{stroke-width:7;animation:en-draw .4s ease-out .7s forwards}
@keyframes en-draw{to{stroke-dashoffset:0}}
@keyframes en-in{from{transform:scale(0)}}
@keyframes en-fade{from{opacity:0}}
.en-text{position:absolute;left:0;right:0;top:calc(44% + 108px);text-align:center;color:#fff;font:600 1.35rem var(--head);transition:opacity .25s}
@media (prefers-reduced-motion:reduce){.nf-ring .spin,.lg-type u,.lg-type b.in{animation:none}}
/* footer text wraps, so it can never be cut off; nothing can push the page sideways */
html,body{max-width:100%;overflow-x:clip}
footer{width:100%}
footer .wrap{min-width:0;max-width:100%}
footer .nx-links{flex-wrap:wrap;white-space:normal}
footer .copy,footer .copy span{min-width:0;max-width:100%}
footer .copy span{white-space:normal;overflow-wrap:anywhere;text-wrap:balance;font-size:.9rem}
</style>
<style id="nx-soft">
/* soft login: Sign in = admin, Join = guest */
#nx-login{--bg:#e8e6e2;--card:#e8e6e2;--ink:#232225;--mute:#76716d;--hi:#ffffff;--lo:#c9c5be;--acc:#f0552e;color-scheme:light}
:root[data-theme="dark"] #nx-login{--bg:#1d1e21;--card:#1d1e21;--ink:#f2f1ef;--mute:#99979a;--hi:#2a2b30;--lo:#111214;color-scheme:dark}
dialog.nx-dlg#nx-login{position:fixed;inset:0;width:100%;min-width:100%;height:100%;height:100dvh;max-width:100%;max-height:100%;margin:0;border:0;border-radius:0;padding:0;overflow:auto;background:var(--bg);color:var(--ink);transition:background-color .35s,color .35s}
.lg{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:14px 22px;outline:none;text-align:center}
.lg-theme{align-self:flex-end;position:relative;width:74px;height:38px;flex:none;border:0;border-radius:99px;cursor:pointer;background:var(--bg);box-shadow:inset 3px 3px 7px var(--lo),inset -3px -3px 7px var(--hi)}
.lg-theme i{position:absolute;top:4px;left:4px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--bg);box-shadow:2px 2px 6px var(--lo),-2px -2px 6px var(--hi);transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.lg-theme svg{width:16px;height:16px;fill:none;stroke:var(--acc);stroke-width:2;stroke-linecap:round}
.lg-theme .moon,:root[data-theme="dark"] .lg-theme .sun{display:none}
:root[data-theme="dark"] .lg-theme .moon{display:block}
:root[data-theme="dark"] .lg-theme i{transform:translateX(36px)}
.nf-card{width:100%;max-width:400px;margin:auto 0;display:flex;flex-direction:column;align-items:center}
.nf-tabs{position:relative;display:grid;grid-template-columns:1fr 1fr;width:250px;padding:5px;border-radius:99px;box-shadow:inset 4px 4px 9px var(--lo),inset -4px -4px 9px var(--hi)}
.nf-tabs i{position:absolute;top:5px;bottom:5px;left:5px;width:calc(50% - 5px);border-radius:99px;background:var(--bg);box-shadow:3px 3px 8px var(--lo),-3px -3px 8px var(--hi);transition:transform .4s cubic-bezier(.3,1.4,.5,1)}
.nf-card[data-mode="guest"] .nf-tabs i{transform:translateX(100%)}
.nf-tabs button{position:relative;border:0;background:none;padding:10px 0;font:600 1rem var(--body);color:var(--mute);cursor:pointer}
.nf-tabs button[aria-pressed="true"]{color:var(--ink)}
.nf-ring{position:relative;width:176px;height:176px;margin:28px 0 22px;border:0;border-radius:50%;background:var(--bg);box-shadow:inset 8px 8px 18px var(--lo),inset -8px -8px 18px var(--hi);flex:none}
.nf-ring .core{position:absolute;inset:30px;border-radius:50%;background:var(--bg);box-shadow:5px 5px 14px var(--lo),-5px -5px 14px var(--hi);display:grid;place-items:center}
.nf-ring .core svg{width:52px;height:42px;--lf:var(--ink)}
.nf-ring .arc{position:absolute;inset:0;width:100%;height:100%;transform:rotate(90deg)}
.nf-ring .arc circle{fill:none;stroke:var(--acc);stroke-width:4;stroke-linecap:round;stroke-dasharray:var(--p,0) 100;transition:stroke-dasharray 1.9s linear;opacity:var(--o,0)}
.nf-ring .spin{display:block;position:absolute;inset:0}
.nf-ring.busy .spin{animation:nf-spin 1s linear infinite}
@keyframes nf-spin{to{transform:rotate(360deg)}}
#nx-lt{font:800 2.2rem/1.15 var(--head);color:var(--ink);margin:0;max-width:none;letter-spacing:-.02em;text-shadow:none}
#nf-sub{color:var(--mute);margin:4px 0 22px}
.nf-card form{width:100%;display:flex;flex-direction:column;align-items:center}
.nf-card form[hidden]{display:none}
.lg-field{width:100%;display:flex;align-items:center;gap:14px;padding:6px 14px 6px 22px;min-height:72px;border-radius:99px;text-align:left;box-shadow:inset 5px 5px 11px var(--lo),inset -5px -5px 11px var(--hi);animation:nf-in .4s ease-out}
.lg-field[hidden]{display:none}
@keyframes nf-in{from{opacity:0;transform:translateX(24px)}}
.lg-field>svg{width:22px;height:22px;flex:none;fill:none;stroke:var(--mute);stroke-width:1.8;stroke-linejoin:round}
.lg-field label{flex:1;min-width:0;position:relative;display:block}
.lg-field label span{position:absolute;left:0;top:4px;font-size:.8rem;color:var(--mute);pointer-events:none}
.lg-field:focus-within>svg{stroke:var(--acc)}
#nx-login .lg-field input,#nx-login .lg-field input:focus,#nx-login .lg-field input:hover{display:block;width:100%;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;outline:none;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;-webkit-appearance:none;appearance:none;color:var(--ink);padding:24px 0 8px}
#nx-login .lg-field input:-webkit-autofill{-webkit-box-shadow:0 0 0 40px var(--bg) inset!important;-webkit-text-fill-color:var(--ink)}
#nx-login .lg-type{color:var(--ink)}
#nx-login .lg-type u{background:var(--acc)}
#nx-login .lg-hint{color:var(--mute);opacity:.7}
#nx-eye{border:0;background:none;color:var(--mute);width:44px;height:44px;flex:none;cursor:pointer;display:grid;place-items:center}
#nx-eye svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}
#nx-eye[aria-pressed="true"] .slash{display:none}
#nx-lerr,#nx-gerr{color:var(--acc);font-weight:600;margin:10px 0 0}#nx-lerr:empty,#nx-gerr:empty{display:none}
.nf-dots{display:flex;gap:10px;margin:20px 0}
.nf-dots i{width:9px;height:9px;border-radius:9px;background:var(--lo);transition:width .3s,background .3s}
.nf-dots i.on{width:30px;background:var(--acc)}.nf-dots i.done{background:var(--acc)}
.nf-go{width:78px;height:78px;flex:none;border:0;border-radius:50%;background:var(--bg);color:var(--ink);cursor:pointer;display:grid;place-items:center;box-shadow:6px 6px 16px var(--lo),-6px -6px 16px var(--hi)}
.nf-go svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.nf-go:active,.nf-ring:active .core{box-shadow:inset 4px 4px 10px var(--lo),inset -4px -4px 10px var(--hi)}
.nf-go:disabled{opacity:.5}
#nx-login button:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.lg-foot{color:var(--mute);font-size:.82rem;margin:16px 0 0}
@media (min-width:600px) and (min-height:760px){.nf-card{max-width:440px;margin:auto;padding:36px 40px;border-radius:56px;box-shadow:14px 14px 34px var(--lo),-14px -14px 34px var(--hi)}}
@media (max-height:720px){.nf-ring{width:130px;height:130px;margin:14px 0 10px}.nf-ring .core{inset:22px}#nx-lt{font-size:1.8rem}#nf-sub{margin-bottom:12px}.nf-dots{margin:12px 0}.nf-go{width:64px;height:64px}}
@media (prefers-reduced-motion:reduce){.lg-field,.nf-ring .spin{animation:none!important}}
</style>
<style>
#nx-lt span{display:inline-block;animation:nf-letter .5s cubic-bezier(.2,1.6,.4,1) both;animation-delay:calc(.25s + var(--i)*.05s)}
@keyframes nf-letter{from{opacity:0;transform:translateY(22px)}}
#nx-login .nf-ring{animation:nf-pop .6s cubic-bezier(.2,1.5,.4,1) both}
@keyframes nf-pop{from{opacity:0;transform:scale(.6)}}
.nf-about{max-width:320px;margin:0 auto;padding-bottom:env(safe-area-inset-bottom);text-align:center;font-size:.92rem;color:var(--mute);animation:nf-up .6s ease-out .8s both}
.nf-about b{display:block;font-family:var(--head);color:var(--ink);margin-bottom:2px}
@keyframes nf-up{from{opacity:0;transform:translateY(16px)}}
.story a{color:var(--brand-2);font-weight:600}
#about-more{margin-top:clamp(36px,6vw,64px)}
#about-more .story:first-child{margin-top:0}
#about-more .story+.story{margin-top:18px}
#about-more p+p{margin-top:12px}
.stages{list-style:none;padding:0;margin:0 0 0 7px;border-left:2px solid var(--brand);color:var(--mute)}
.stages li{position:relative;padding:0 0 18px 22px}
.stages li:last-child{padding-bottom:0}
.stages li::before{content:"";position:absolute;left:-7px;top:7px;width:12px;height:12px;border-radius:50%;background:var(--brand)}
.stages b{display:block;color:var(--ink);font-family:var(--head)}
@media (max-width:760px){.story{grid-template-columns:1fr}}
dialog#nx-login::backdrop{background:transparent}
dialog.nx-dlg#nx-login{box-shadow:none;transition:transform .8s cubic-bezier(.65,0,.25,1),box-shadow .2s,background-color .35s}
dialog.nx-dlg#nx-login.drag{transform:translateX(-105%);box-shadow:24px 0 50px rgba(20,8,4,.35);overflow:hidden}
.nf-cursor{position:absolute;right:10px;top:56%;width:38px;height:38px;pointer-events:none;opacity:0;transform:translateX(90px);transition:transform .5s cubic-bezier(.2,.8,.3,1),opacity .2s}
.nf-cursor svg{position:relative;width:100%;height:100%;fill:#1d1310;stroke:#fff;stroke-width:1.5;stroke-linejoin:round;transition:transform .15s}
.nf-cursor i{position:absolute;left:-10px;top:-12px;width:36px;height:36px;border-radius:50%;background:rgba(240,85,46,.45);transform:scale(0);transition:transform .25s}
#nx-login.cur-in .nf-cursor{opacity:1;transform:none}
#nx-login.cur-press .nf-cursor svg{transform:scale(.82)}
#nx-login.cur-press .nf-cursor i{transform:scale(1)}
@media (prefers-reduced-motion:reduce){#nx-lt span,#nx-login .nf-ring,.nf-about{animation:none}}
</style>
</head>
<body>
<noscript><p style="padding:20px;background:#b3261e;color:#fff">This preview cannot run the site. Open your website address in Safari.</p></noscript>
<a class="skip" href="#main" onclick="event.preventDefault();var m=document.getElementById('main');m.focus();m.scrollIntoView()">Skip to content</a>

<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="xrg" x1="0.2" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#dc5b1a"/><stop offset="1" stop-color="#7a1506"/></linearGradient><symbol id="xr" viewBox="0 0 991 784"><path fill-rule="evenodd" style="fill:var(--lf,url(#xrg))" d="M10 0 21 19 251 378 251 382 0 783 175 783 184 781 195 775 207 763 215 752 348 521 350 522 350 783 531 783 532 782 532 494 533 493 594 494 607 498 616 504 624 512 633 525 762 752 768 760 782 772 797 779 818 783 990 783 819 503 811 493 795 477 781 466 764 456 767 453 791 443 821 425 846 405 862 389 878 369 896 339 905 318 915 283 919 255 919 210 915 181 910 161 900 134 892 118 883 104 873 91 845 64 815 44 781 28 741 15 690 5 649 1 626 1 625 0 350 0 350 216 349 217 336 197 231 18 218 5 211 2 199 0ZM601 77 629 77 660 83 677 89 695 98 720 116 741 138 754 157 763 175 769 192 775 224 775 251 772 271 768 286 757 312 738 340 717 361 694 377 678 385 658 392 632 397 597 397 568 391 541 380 515 363 489 337 472 311 461 284 455 255 455 243 454 242 455 219 462 187 475 158 491 135 513 113 540 95 566 84 581 80Z"/></symbol></defs></svg>

<header id="top">
  <div class="wrap bar">
    <a class="logo" href="#top" aria-label="Nexoryn Tech home"><svg class="mark" viewBox="0 0 991 784" aria-hidden="true"><use href="#xr"/></svg>Nexoryn Tech</a>
    <div class="right">
    <nav id="nav" aria-label="Main">
      <ul>
        <li><a class="link" href="#services">Services</a></li>
        <li><a class="link" href="#about">About</a></li>
        <li><a class="link" href="#calculator">Calculator</a></li>
        <li><a class="link" href="#toolkit">Toolkit</a></li>
        <li><a class="link" href="#blog">Blog</a></li>
        <li><a class="link" href="#gallery">Gallery</a></li>
        <li><a class="link" href="#reviews">Reviews</a></li>
        <li><a class="link" href="#faq">FAQ</a></li>
        <li><a class="link" href="#contact">Contact</a></li>
        <li><a class="btn btn-primary" href="https://wa.me/2347083113927">Start a project</a></li>
      </ul>
    </nav>
    <button class="install" type="button" id="install" aria-label="Install the Nexoryn Tech app">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 20h14"/></svg><span>Install</span>
    </button>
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

<main id="main" tabindex="-1">
  <div class="hero">
    <div class="wrap hero-grid">
      <div>
        <span class="pill"><i></i><span data-hours></span></span>
        <h1>Your vision, <span class="gtext">perfectly designed.</span></h1>
        <p class="sub">Designs and websites that grow your brand.</p>
        <div class="cta">
          <a class="btn btn-primary" href="https://wa.me/2347083113927">Message us on WhatsApp</a>
          <a class="btn btn-ghost" href="#services">See what we do</a>
        </div>
      </div>
      <div class="stage" aria-hidden="true">
        <div class="disc"></div>
        <svg class="mark" viewBox="0 0 991 784" aria-hidden="true"><use href="#xr"/></svg>
      </div>
    </div>
  </div>

  <div class="strip"><div class="wrap"><span>Design &amp; code</span><span>Creative graphics</span><span>For startups</span></div></div>

  <section id="story"><a class="scene" href="#services"><small>01</small><h2>Design that speaks</h2><p>Logos, flyers, brand identity and event visuals by Renzy Design.</p><span>See services →</span></a><a class="scene" href="#calculator"><small>02</small><h2>Technology that works</h2><p>Websites, online stores, booking sites and web apps.</p><span>Estimate a price →</span></a><a class="scene" href="#about"><small>03</small><h2>Since 2020</h2><p>We began as Spark Tech and grew into Nexoryn Tech.</p><span>Our story →</span></a><div class="finale"><h2>Your story starts here.</h2><a class="btn btn-primary" href="https://wa.me/2347083113927">Start a project</a></div></section>
<section id="services">
    <div class="wrap">
      <h2 class="rv">Designs that speak. Technology that works.</h2>
      <p class="lead rv">Professional graphic and web design for businesses ready to raise their brand presence.</p>
      <div class="division rv">
        <svg viewBox="0 0 604 596" width="72" height="72" role="img" aria-label="Renzy Design logo"><rect width="604" height="596" rx="65" fill="#6ce7f9"/><path fill-rule="evenodd" fill="#000" d="M420 209 413 211 408 214 403 215 383 224 378 225 363 232 351 236 350 238 357 243 370 247 385 247 397 243 406 237 414 228 420 215ZM51 207 52 211 57 217 62 226 68 233 71 239 74 242 84 258 94 271 95 274 105 287 108 293 127 319 132 328 140 338 149 353 164 373 167 379 175 389 176 392 179 395 187 408 193 415 202 430 216 449 219 455 225 462 228 468 234 475 237 481 247 494 248 497 258 510 261 516 271 530 279 537 288 543 306 548 392 548 392 546 387 538 384 535 363 503 360 500 332 458 329 455 328 452 305 420 293 401 287 394 285 389 281 385 267 363 262 357 261 354 252 343 247 334 237 321 234 315 226 305 223 299 220 296 212 283 209 280 208 277 200 267 199 264 174 228 161 216 149 210 146 210 141 208 135 208 134 207ZM322 169 335 187 335 191 333 196 333 210 336 220 343 232 348 235 368 210 369 207 363 201 358 198 341 183 329 174 328 172ZM345 173 354 178 356 178 375 187 380 188 392 194 404 198 418 205 421 204 420 203 420 199 421 198 420 192 416 181 408 171 400 165 394 162 384 159 371 159 370 160 366 160 354 165ZM99 48 103 55 113 68 117 76 119 77 127 90 130 93 149 121 157 128 168 134 174 136 183 137 184 138 402 138 403 139 411 140 422 145 424 145 437 154 444 161 453 173 453 175 459 188 460 196 461 197 461 218 460 219 460 223 458 227 458 230 455 235 455 237 453 239 453 241 449 247 437 260 426 268 424 268 417 272 408 275 402 275 401 276 270 276 269 275 261 274 254 271 252 271 252 272 258 281 262 285 262 287 268 294 269 297 285 319 288 325 296 335 297 338 309 354 319 370 322 373 323 376 333 389 340 401 346 408 349 414 355 421 358 427 375 450 376 453 390 472 393 478 399 485 400 488 416 510 419 516 422 519 426 526 437 537 449 544 459 547 464 547 465 548 551 548 484 449 472 433 467 424 461 417 458 411 446 395 443 389 417 353 417 352 419 351 431 357 443 358 450 356 455 353 460 352 481 340 498 327 517 307 529 290 541 266 547 248 547 244 548 243 548 239 550 233 550 227 551 226 552 199 551 198 550 181 549 180 549 176 547 171 545 159 543 156 538 141 529 124 512 101 497 86 486 77 483 76 468 66 445 56 436 53 433 53 429 51 424 51 417 49 410 49 409 48 102 48 101 47Z"/></svg>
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

  <section id="about" style="padding-top:0">
    <div class="wrap">
      <div class="about">
        <div class="photo rv"><img src="data:image/jpeg;base64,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" alt="Adetayo Olamide, founder of Nexoryn Tech, with the Nexoryn Tech logo and the line Precision in Design and Code" width="760" height="950" loading="lazy" onerror="this.closest('.about').classList.add('nophoto')"></div>
        <div class="rv">
          <h2>About us</h2>
          <p class="lead">We create designs, brands and websites. Started in 2020 as <strong>Spark Tech</strong>.</p>
          <button type="button" class="btn btn-primary" id="about-btn" aria-expanded="false" aria-controls="about-more" style="margin-top:26px">See more about us</button>
        </div>
      </div>
      <div id="about-more" hidden>
        <div class="story">
          <h3>Our journey</h3>
          <div>
            <p>Nexoryn Tech began as Spark Tech, a technology and creative initiative established around 2020. The idea was to provide digital services, especially graphic design and other technology solutions, while creating opportunities for people interested in learning and building digital skills.</p>
            <p>As the business grew, its services and ambitions moved beyond basic graphic design, with rising interest in website development, brand identity, digital business solutions, online visibility and technology education.</p>
            <p>That growth led to the name Nexoryn Tech: a more distinctive identity with room for different areas of the creative and technology industries. Instead of being limited to graphic design, Nexoryn Tech was positioned as a broader digital solutions brand.</p>
          </div>
        </div>
        <div class="story">
          <h3>Three stages</h3>
          <ol class="stages">
            <li><b>Spark Tech</b>The first creative and technology initiative.</li>
            <li><b>Expansion</b>Growth into branding, web design, digital services and technology education.</li>
            <li><b>Nexoryn Tech</b>A broader creative and digital technology brand.</li>
          </ol>
        </div>
        <div class="story">
          <h3>The founder and our mission</h3>
          <div>
          <p>Nexoryn Tech was founded by <strong>Adetayo Olamide</strong>, a student of Environmental Toxicology at the Federal University Oye Ekiti (FUOYE). He also founded <strong>Tech Spire Academy (TSA)</strong>, which empowers people ready to dive into tech.</p>
          <p style="margin-top:14px">His scientific background shapes the brand: precision, ethical practice and solutions that consider both people and the environment.</p>
          <ul class="ticks">
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>High-quality graphic design, branding and tech solutions</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>Innovation that supports sustainability and responsible development</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>Creativity and technology working together on real-world problems</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>Accessible, professional services for youth, startups and organizations</li>
          </ul>
          </div>
        </div>
      <div class="story">
        <h3>EMDAV Studio</h3>
        <p>Nexoryn Tech and Pi Tech are the partners and founding owners of EMDAV Studio. EMDAV is broader than either brand, with other staff working under it.</p>
      </div>
      <div class="story">
        <h3>What we do</h3>
        <p><strong>Graphic design and branding:</strong> flyers, invitations, banners, social media designs, logos, brand identity, event branding, menus and business profiles, carried under the Renzy Design name.<br><br><strong>Websites:</strong> landing pages, portfolios, blogs, business, school, church and NGO websites, booking, e-commerce and web apps.<br><br><strong>UI and UX:</strong> screen design, research, wireframes, and mobile and web app interfaces.<br><br><strong>Campus:</strong> Confirmation re-designs and FYB Face of the Week.</p>
      </div>
      <div class="story">
        <h3>How to work with us</h3>
        <p>1. Pick a service in the <a href="#calculator">calculator</a> and see your estimate.<br>2. Add any extras and choose how many revisions you need.<br>3. Send the quote to us on WhatsApp, or save it as a PDF.<br><br>WhatsApp: <a href="https://wa.me/2347083113927">+234 708 311 3927</a><br>Email: <a href="mailto:macyetp@gmail.com">macyetp@gmail.com</a><br>Address: Federal University Oye-Ekiti, Oye-Are Road, Oye, Nigeria</p>
      </div>
      </div>
    </div>
  </section>

  <section id="pricing" style="padding-top:0">
    <div class="wrap">
      <div class="calc-cta rv">
        <div>
          <h2>Know your price before you message us</h2>
          <p>Pick a design, choose a quality level and add any extras. Your estimate updates as you go, and you can download the quote as a PDF or send it to us on WhatsApp.</p>
          <a class="btn btn-primary" href="#calculator">Open the price calculator
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>
          </a>
        </div>
        <div class="est" aria-hidden="true">
          <small>Example estimate</small>
          <div class="line"><span>Logo Design, Professional</span><span data-ngn="18000">&#8358;18,000</span></div>
          <div class="line"><span>Editable source file</span><span data-ngn="3000">&#8358;3,000</span></div>
          <div class="tot"><span>Estimated total</span><b class="gtext" data-ngn="21000">&#8358;21,000</b></div>
        </div>
      </div>
    </div>
  </section>
  </section>

  <section id="tools" style="padding-top:0">
    <div class="wrap">
      <div class="calc-cta rv">
        <div>
          <h2>Get your design sizes right</h2>
          <p>Convert units, check aspect ratio, add print bleed, test image resolution and load common banner, flyer and social media sizes.</p>
          <a class="btn btn-primary" href="#toolkit">Open DesignScape Toolkit
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>
          </a>
        </div>
        <div class="est" aria-hidden="true">
          <small>Example conversion</small>
          <div class="line"><span>Banner size</span><span>4 &times; 8 ft</span></div>
          <div class="line"><span>Convert to</span><span>Inches</span></div>
          <div class="tot"><span>Result</span><b class="gtext">48 &times; 96 in</b></div>
        </div>
      </div>
    </div>
  </section>

  <section id="latest" style="padding-top:0">
    <div class="wrap">
      <h2 data-decode>Latest work</h2>
      <div id="nx-car"></div>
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

  <section id="reviews" class="soft">
    <div class="nx-wrap" style="padding:0">
      <h2 data-decode>Customer reviews</h2>
      <div class="nx-score"><span id="nx-avg"></span><span><span class="nx-gold" id="nx-avgstars" aria-hidden="true"></span><br><small id="nx-count"></small></span></div>
      <div id="nx-reviews"><div class="nx-card sk-card" aria-hidden="true"><i class="sk sk-line" style="width:40%"></i><i class="sk sk-line"></i><i class="sk sk-line" style="width:65%"></i></div><div class="nx-card sk-card" aria-hidden="true"><i class="sk sk-line" style="width:40%"></i><i class="sk sk-line"></i><i class="sk sk-line" style="width:65%"></i></div></div>
      <form class="nx-form nx-card" id="nx-review" style="padding:18px">
        <fieldset class="nx-stars"><legend>Your rating</legend>
          <input type="radio" name="rating" id="s5" value="5" required><label for="s5" title="5 stars">&#9733;<span class="nx-sr">5 stars</span></label>
          <input type="radio" name="rating" id="s4" value="4"><label for="s4" title="4 stars">&#9733;<span class="nx-sr">4 stars</span></label>
          <input type="radio" name="rating" id="s3" value="3"><label for="s3" title="3 stars">&#9733;<span class="nx-sr">3 stars</span></label>
          <input type="radio" name="rating" id="s2" value="2"><label for="s2" title="2 stars">&#9733;<span class="nx-sr">2 stars</span></label>
          <input type="radio" name="rating" id="s1" value="1"><label for="s1" title="1 star">&#9733;<span class="nx-sr">1 star</span></label>
        </fieldset>
        <label>Your name<input name="name" maxlength="50" autocomplete="name" required></label>
        <label>Your review<textarea name="body" maxlength="600" required></textarea></label>
        <p class="note">Your name, rating and review will be public. See our <a href="#privacy">Privacy policy</a>.</p>
        <button class="btn btn-primary" type="submit">Post review</button>
      </form>
      <p class="nx-empty" id="nx-review-closed" hidden>Online reviews open soon.</p>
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
        <details><summary>How much will my project cost?</summary><p>Use our <a href="#calculator">price calculator</a> to get an instant estimate. You can download the quote as a PDF or send it to us on WhatsApp.</p></details>
        <details><summary>How do I start a project?</summary><p>Message us on WhatsApp or send the contact form below. Tell us what you need and we will reply with next steps.</p></details>
        <details><summary>What are your opening hours?</summary><p>Monday to Saturday: 9:00 am to 10:00 pm. Sunday: 9:00 am to 7:00 pm (Nigerian time).</p></details>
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
          <div class="row"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span><span><b>Hours</b><span><span data-hours></span></span></span></div>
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
  <section id="calculator" style="padding:0" aria-label="Pricing calculator">
  <div class="phead">
    <div class="wrap">
      <a class="back" href="#top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Back to home</a>
      <span class="pill"><i></i>Instant estimate</span>
      <h2>Price your <span class="gtext">design project.</span></h2>
      <p class="lead">Pick a design, choose a quality level and add any extras. Your estimate updates as you go, and you can send the quote to us on WhatsApp or save it as a PDF.</p>
    </div>
  </div>

  <section class="calc">
    <div class="wrap calc-grid">
      <form class="steps" id="calc" novalidate>
        <noscript><p class="nojs">The calculator needs JavaScript. Message us on WhatsApp and we will send you a quote.</p></noscript>

        <div class="panel">
          <div class="sh"><span class="n">01</span><h2>Client information</h2></div>
          <div class="fields">
            <div class="two">
              <label>Client or business name<input id="client" name="client" autocomplete="organization" maxlength="80" placeholder="Enter client name"></label>
              <label>Project or event name<input id="project" name="project" maxlength="80" placeholder="Enter project name"></label>
            </div>
            <label>Quotation date<input id="date" name="date" type="date"></label>
          </div>
        </div>

        <div class="panel">
          <div class="sh"><span class="n">02</span><h2>Design details</h2></div>
          <div class="stack">
            <fieldset>
              <legend>Design category</legend>
              <label class="cur">Currency<select id="currency"></select></label>
              <p class="status" id="cur-status" role="status"></p>
              <p class="hint">Prices update with the quality level you pick below.</p>
              <div class="opts c3" id="designs"></div>
            </fieldset>
            <fieldset>
              <legend>Design quality</legend>
              <p class="hint" id="fixed-note" hidden>This service has a fixed price, so the quality level does not change it.</p>
              <div class="opts c3 q3" id="qualities"></div>
            </fieldset>
            <div>
              <label for="qty">Number of designs delivered</label>
              <div class="qty" style="margin-top:7px">
                <button type="button" id="qty-minus" aria-label="Fewer designs">&minus;</button>
                <input id="qty" name="qty" type="number" inputmode="numeric" min="1" max="999" step="1" value="1">
                <button type="button" id="qty-plus" aria-label="More designs">+</button>
              </div>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="sh"><span class="n">03</span><h2>Additional services</h2></div>
          <div class="stack">
            <fieldset>
              <legend>Extras</legend>
              <p class="hint">Extras are a one-time charge for the whole project.</p>
              <div class="opts c2 sq" id="addons"></div>
            </fieldset>
            <fieldset>
              <legend>Revision package</legend>
              <div class="opts c3 q3" id="revisions"></div>
            </fieldset>
          </div>
        </div>

        <div class="panel">
          <div class="sh"><span class="n">04</span><h2>Notes</h2></div>
          <label>Anything we should know? (optional)<textarea id="notes" name="notes" maxlength="400" style="min-height:100px" placeholder="Colours, deadline, event date, reference designs..."></textarea></label>
        </div>
      </form>

      <aside class="sum" id="sum" aria-labelledby="sum-k">
        <span class="k" id="sum-k">Estimated project total</span>
        <div class="total gtext" id="total" aria-live="polite">&#8358;0</div>
        <ul class="items" id="items"></ul>
        <div class="acts">
          <a class="btn btn-primary" id="wa-btn" href="https://wa.me/2347083113927" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.3 7.9L3 21l1.2-4.5A9 9 0 1 1 21 12Z"/><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 .8c-.8-.4-1.4-1-1.8-1.8L12 10l-1-2-2 1Z"/></svg>
            Send this quote on WhatsApp</a>
          <button class="btn btn-ghost" type="button" id="share-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>
            Share PDF quotation</button>
          <button class="btn btn-ghost" type="button" id="pdf-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 10l5 5 5-5M5 20h14"/></svg>
            Download PDF</button>
        </div>
        <p class="status" id="status" role="status"></p>
        <p class="note">This is an estimate based on your selections. <span id="cur-note">Prices are in Nigerian naira (&#8358;).</span> FYB Face of the Week: over 50 designs 5% off, over 100 designs 10% off, rising 5% for every 50 more (25% maximum). <a id="rate-credit" href="https://www.exchangerate-api.com" target="_blank" rel="noopener" hidden>Rates By Exchange Rate API</a></p>
      </aside>
    </div>
  </section>
  </section>
  <section id="toolkit" style="padding:0" aria-label="DesignScape Toolkit">
  <div class="phead">
    <div class="wrap">
      <a class="back" href="#top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>Back to home</a>
      <span class="pill"><i></i>Free design tools</span>
      <h2>DesignScape <span class="gtext">Toolkit.</span></h2>
      <p class="lead">Your complete design measurement, sizing and print preparation workspace. Design smarter. Create without limits.</p>
    </div>
  </div>
  <div class="wrap tk">
    <div class="tk-tabs"><button type="button" class="active" data-tab="converter">Converter</button><button type="button" data-tab="ratio">Aspect Ratio</button><button type="button" data-tab="bleed">Bleed</button><button type="button" data-tab="resolution">Resolution</button><button type="button" data-tab="presets">Presets</button></div>
<div id="converter" class="tool active">
<div class="panel">
<div class="tk-h">01 / CANVA SIZE CONVERTER</div>
<div class="tk-grid">
<label class="field">Width<input id="cw" type="number" value="4" min="0" step="any"></label>
<label class="field">Height<input id="ch" type="number" value="8" min="0" step="any"></label>
<label class="field">Convert from<select id="fromUnit">
<option value="px">Pixels (PX)</option><option value="in">Inches (IN)</option><option value="ft" selected>Feet (FT)</option><option value="cm">Centimetres (CM)</option><option value="mm">Millimetres (MM)</option>
</select></label>
<label class="field">Convert to<select id="toUnit">
<option value="px">Pixels (PX)</option><option value="in" selected>Inches (IN)</option><option value="ft">Feet (FT)</option><option value="cm">Centimetres (CM)</option><option value="mm">Millimetres (MM)</option>
</select></label>
<label class="field">Resolution (DPI)<select id="converterDpi">
<option value="72">72 DPI</option><option value="96" selected>96 DPI</option><option value="150">150 DPI</option><option value="200">200 DPI</option><option value="300">300 DPI</option><option value="600">600 DPI</option><option value="custom">Custom DPI</option>
</select></label>
<label class="field" id="converterCustomDpiWrap" style="display:none">Custom DPI value<input id="converterCustomDpi" type="number" min="1" value="300"></label>
</div>
<div class="tk-acts"><button type="button" class="btn btn-primary" id="tk-convert">Convert size</button><button type="button" class="btn btn-ghost" id="tk-swap">Swap units</button><button type="button" class="btn btn-ghost" id="tk-reset">Reset</button></div>
</div>
<div class="panel"><div class="tk-h">02 / CONVERSION RESULT</div><div class="results" id="conversionOutput"><div class="result"><small>Converted width</small><strong id="outW">—</strong></div><div class="result"><small>Converted height</small><strong id="outH">—</strong></div></div><div class="tk-out" id="canvaStatus">Choose your source and target units, then convert.</div></div>
<div class="panel"><div class="tk-h">03 / CANVA SIZE LIMITS</div><div class="note tk-note">The converter checks the converted dimensions against these Canva ranges:</div>
<div class="results">
<div class="result"><small>Pixels</small><strong>40–8,000 PX</strong></div>
<div class="result"><small>Inches</small><strong>0.417–83.328 IN</strong></div>
<div class="result"><small>Millimetres</small><strong>10.583–2,116.664 MM</strong></div>
<div class="result"><small>Centimetres</small><strong>1.0583–211.6664 CM</strong></div>
</div><div class="note tk-note">Feet are also checked using their equivalent inch measurement. DPI controls conversion between pixels and physical units; it does not change Canva's stated unit limits. Canva may apply additional rules depending on design type and export workflow.</div></div>
</div>
<div id="ratio" class="tool"><div class="panel"><div class="tk-h">04 / ASPECT RATIO CALCULATOR</div><div class="tk-grid">
<label class="field">Original width<input id="rw" type="number" value="1920" min="0.000001"></label><label class="field">Original height<input id="rh" type="number" value="1080" min="0.000001"></label>
<label class="field">New width<input id="newW" type="number" value="1280" min="0.000001"></label><label class="field">New height<input id="newH" type="number" placeholder="Calculated" readonly></label>
<label class="field">Calculate using<select id="ratioMode"><option value="width">New width</option><option value="height">New height</option></select></label></div>
<div class="tk-acts"><button type="button" class="btn btn-primary" id="tk-ratio">Calculate ratio</button><button type="button" class="btn btn-ghost" id="tk-ratio-reset">Reset</button></div><div class="tk-out" id="ratioOutput">Your aspect ratio will appear here.</div></div></div>
<div id="bleed" class="tool"><div class="panel"><div class="tk-h">05 / PRINT BLEED CALCULATOR</div><div class="tk-grid">
<label class="field">Design width<input id="bw" type="number" value="8.5" min="0"></label><label class="field">Design height<input id="bh" type="number" value="11" min="0"></label>
<label class="field">Design unit<select id="bu"><option value="in">Inches</option><option value="mm">Millimetres</option><option value="cm">Centimetres</option><option value="ft">Feet</option></select></label>
<label class="field">Bleed per side<input id="bleedValue" type="number" value="3" min="0" step="any"></label>
<label class="field">Bleed unit<select id="bleedUnit"><option value="mm" selected>Millimetres</option><option value="in">Inches</option><option value="cm">Centimetres</option></select></label>
<label class="field">Output resolution (DPI)<input id="bdpi" type="number" value="300" min="1"></label></div>
<div class="tk-acts"><button type="button" class="btn btn-primary" id="tk-bleed">Calculate bleed</button></div><div class="tk-out" id="bleedOutput">Enter your print dimensions to calculate the final size.</div><div class="note tk-note">Bleed is added on all four edges. For example, 3 mm per side adds 6 mm to both width and height. Confirm bleed requirements with your printer.</div></div></div>
<div id="resolution" class="tool"><div class="panel"><div class="tk-h">06 / PRINT RESOLUTION CHECKER</div><div class="tk-grid">
<label class="field">Image width (PX)<input id="pw" type="number" value="3000" min="1"></label><label class="field">Image height (PX)<input id="ph" type="number" value="4500" min="1"></label>
<label class="field">Print width<input id="printW" type="number" value="10" min="0.000001"></label><label class="field">Print height<input id="printH" type="number" value="15" min="0.000001"></label>
<label class="field">Print measurement unit<select id="printUnit"><option value="in">Inches</option><option value="cm">Centimetres</option><option value="ft">Feet</option><option value="mm">Millimetres</option></select></label>
<label class="field">Target resolution<select id="targetDpi"><option value="72">72 DPI</option><option value="96">96 DPI</option><option value="150">150 DPI</option><option value="200">200 DPI</option><option value="300" selected>300 DPI</option><option value="600">600 DPI</option></select></label></div>
<div class="tk-acts"><button type="button" class="btn btn-primary" id="tk-res">Check resolution</button></div><div class="tk-out" id="resolutionOutput">Check whether your image is suitable for your intended print size.</div><div class="note tk-note">This estimates effective DPI from pixel dimensions and print size. It cannot inspect actual image quality or restore missing detail.</div></div></div>
<div id="presets" class="tool"><div class="panel"><div class="tk-h">07 / DESIGN SIZE PRESETS</div><label class="field">Search presets<input id="presetSearch" placeholder="Search banner, flyer, poster..."></label><div class="note tk-note">Select a preset to load its dimensions into the converter.</div><div class="preset-grid" id="presetGrid" style="margin-top:15px"></div></div></div>
  </div>
  </section>

  <section id="blog" class="nx-page" style="padding:0" aria-label="Our work blog">
    <div class="nx-wrap">
      <a class="back" href="#top">&larr; Back to home</a>
      <h2 data-decode>Our latest work</h2>
      <p class="lead">Like, comment and share the projects we have done.</p>
      <div id="nx-feed" aria-live="polite"><div class="nx-card sk-card" aria-hidden="true"><i class="sk sk-line" style="width:45%"></i><i class="sk sk-img"></i><i class="sk sk-line" style="width:70%"></i><i class="sk sk-line"></i></div><div class="nx-card sk-card" aria-hidden="true"><i class="sk sk-line" style="width:45%"></i><i class="sk sk-img"></i><i class="sk sk-line" style="width:70%"></i><i class="sk sk-line"></i></div></div>
    </div>
  </section>

  <section id="privacy" class="nx-page" style="padding:0">
    <div class="nx-wrap nx-legal">
      <a class="back" href="#top">&larr; Back to home</a>
      <h2>Privacy policy</h2>
      <p>Last updated: 31 December 2026. This explains how Nexoryn Tech handles your information, in line with the Nigeria Data Protection Act 2023.</p>
      <h3>What we collect</h3>
      <ul>
        <li><b>Comments and reviews:</b> the name, text and rating you submit. These are public.</li>
        <li><b>Likes:</b> a random ID made in your browser, so one browser counts once. It does not contain your name.</li>
        <li><b>Contact and quotes:</b> what you send us by email or WhatsApp. The contact form opens your own email app.</li>
      </ul>
      <h3>Why we use it</h3><p>To show your feedback, answer enquiries, prevent misuse and run the website. We do not sell your information and we do not use advertising trackers.</p>
      <h3>Who helps us</h3><p>Our website host and Supabase (database and image storage) process data for us. Fonts and the PDF tool load from Google Fonts and cdnjs, which receive your IP address. If prices are shown in a currency other than naira, exchange rates load from ExchangeRate-API, which also receives your IP address. We pick the currency from your device time zone and remember your choice on your device. We use GoatCounter to count visits without cookies. It receives details such as the page visited, the referring site, your browser, screen size and approximate country. WhatsApp, email and Pinterest have their own policies. Some of these providers may process data outside Nigeria.</p>
      <h3>How long we keep it</h3><p>Public posts, comments and reviews stay until removed by you on request or by us. Enquiries are kept only as long as needed for the work and our records.</p>
      <h3>Your rights</h3><p>You can ask to see, correct or delete your information, or object to its use. Email <a href="mailto:macyetp@gmail.com">macyetp@gmail.com</a>. You may also complain to the Nigeria Data Protection Commission.</p>
    </div>
  </section>

  <section id="terms" class="nx-page" style="padding:0">
    <div class="nx-wrap nx-legal">
      <a class="back" href="#top">&larr; Back to home</a>
      <h2>Terms &amp; conditions</h2>
      <p>Last updated: 25 December 2026. By using this website you agree to these terms.</p>
      <h3>Quotes and services</h3><p>Calculator results are estimates, not a binding offer. Price, delivery time, revisions, payment and ownership of finished work are those agreed with you for each project.</p>
      <h3>Design tools</h3><p>The toolkit is a free guide. Check sizes, bleed and resolution with your printer or platform before production.</p>
      <h3>Comments and reviews</h3><p>Be honest and respectful. Do not post unlawful, abusive, misleading or private information, spam, or content you have no right to share. You allow us to display what you submit on this website. We may remove content that breaks these rules.</p>
      <h3>Our content</h3><p>The Nexoryn Tech name, logo and work shown here may not be copied or reused without permission. Client marks belong to their owners.</p>
      <h3>Liability and law</h3><p>The website is provided as it is. To the extent the law allows, we are not liable for losses from relying on it. Nigerian law applies. Questions: <a href="mailto:macyetp@gmail.com">macyetp@gmail.com</a>.</p>
    </div>
  </section>

  <section id="cookies" class="nx-page" style="padding:0">
    <div class="nx-wrap nx-legal">
      <a class="back" href="#top">&larr; Back to home</a>
      <h2>Cookie policy</h2>
      <p>Last updated: 25 December 2026. We do not set advertising or tracking cookies. We use your browser's storage, which works in a similar way.</p>
      <h3>Essential</h3><ul><li>Your cookie choice.</li><li>A note that you have seen the welcome screen, until you close the tab.</li><li>A random ID and your liked posts, only if you like something.</li><li>Files the installed app saves so the site can load.</li></ul>
      <h3>Optional: preferences</h3><ul><li>Light or dark mode.</li><li>The name you typed on your last comment.</li></ul>
      <h3>Your choice</h3><p>Choose "Essential only" and we will not save preferences. You can change your choice at any time, or clear your browser's site data.</p>
      <p><button type="button" class="nx-btn" data-consent-open>Cookie settings</button></p>
    </div>
  </section>

</main>


<div class="mbar" id="mbar">
  <div><small>Estimated total</small><b id="mbar-total">&#8358;0</b></div>
  <a class="btn btn-primary" href="#sum">View quote</a>
</div>

<footer>
  <div class="wrap">
    <div class="foot">
      <a class="logo" href="#top"><svg class="mark" viewBox="0 0 991 784" aria-hidden="true"><use href="#xr"/></svg>Nexoryn Tech</a>
      <nav aria-label="Footer"><ul>
        <li><a class="link" href="#services">Services</a></li>
        <li><a class="link" href="#about">About</a></li>
        <li><a class="link" href="#calculator">Calculator</a></li>
        <li><a class="link" href="#toolkit">Toolkit</a></li>
        <li><a class="link" href="#blog">Blog</a></li>
        <li><a class="link" href="#gallery">Gallery</a></li>
        <li><a class="link" href="#reviews">Reviews</a></li>
        <li><a class="link" href="#faq">FAQ</a></li>
        <li><a class="link" href="#contact">Contact</a></li>
      </ul></nav>
    </div>
    <div class="nx-links"><a href="#privacy">Privacy</a><a href="#terms">Terms</a><a href="#cookies">Cookies</a><button type="button" data-consent-open>Cookie settings</button></div>
    <div class="copy"><span>&copy; 2026 Nexoryn Tech (formerly Spark Tech). All rights reserved.</span><span>Design by Renzy Design</span></div>
  </div>
</footer>

<div class="tip" id="tip" role="dialog" aria-live="polite"><b>Install Nexoryn Tech</b><span id="tip-text"></span><br><button type="button" id="tip-ok">Got it</button></div>

<a class="wa" href="https://wa.me/2347083113927" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 1-13.3 7.9L3 21l1.2-4.5A9 9 0 1 1 21 12Z"/><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 .8c-.8-.4-1.4-1-1.8-1.8L12 10l-1-2-2 1Z"/></svg></a>

<script>
// Nexoryn Tech: shared behaviour used by every page (header, theme, menu, reveal, install).
(function () {
  // header shadow on scroll
  var hd = document.querySelector('header');
  var onScroll = function () { hd.classList.toggle('scrolled', window.scrollY > 8); };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // light / dark toggle
  var root = document.documentElement, tbtn = document.querySelector('.theme');
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function paint() {
    var dark = root.getAttribute('data-theme') === 'dark';
    tbtn.setAttribute('aria-pressed', dark);
    tbtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeMeta.setAttribute('content', dark ? '#140d0a' : '#ffffff');
  }
  tbtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    var apply = function () { root.setAttribute('data-theme', next); paint(); };
    try { if (localStorage.getItem('nx-consent') === '"all"') localStorage.setItem('theme', next); } catch (e) {}
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    var r = tbtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    var far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(function () {
      root.animate({ clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + far + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 600, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' });
    });
  });
  paint();

  // mobile menu
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  function setMenu(o) { nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); }
  btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });

  // reveal on scroll
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

  // install as an app
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    // one-file site: remove any old saved copy so visitors always get the newest page
    navigator.serviceWorker.getRegistrations().then(function (list) { list.forEach(function (r) { var w = r.active || r.waiting || r.installing; if (!w || !/\/sw\.js$/.test(w.scriptURL)) r.unregister(); }); }).catch(function () {});
    if (window.caches) caches.keys().then(function (keys) { keys.forEach(function (k) { caches.delete(k); }); }).catch(function () {});
  }
  var ib = document.getElementById('install'), tip = document.getElementById('tip'), tipText = document.getElementById('tip-text');
  if (!ib || !tip) return;
  var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var deferred = null;
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; if (!standalone) ib.classList.add('show'); });
  addEventListener('appinstalled', function () { deferred = null; ib.classList.remove('show'); tip.classList.remove('show'); });
  if (ios && !standalone) ib.classList.add('show');
  ib.addEventListener('click', function () {
    if (deferred) {
      deferred.prompt();
      Promise.resolve(deferred.userChoice).catch(function () {}).then(function () { deferred = null; ib.classList.remove('show'); });
    } else {
      tipText.textContent = ios
        ? 'Tap the Share button in Safari, then choose "Add to Home Screen".'
        : 'Open your browser menu and choose "Install app" or "Add to Home screen".';
      tip.classList.add('show');
    }
  });
  document.getElementById('tip-ok').addEventListener('click', function () { tip.classList.remove('show'); });
})();

</script>
<script>
  // highlight the nav link for the section in view
  const links = [...document.querySelectorAll('header nav a.link')];
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), {rootMargin:'-45% 0px -50% 0px'});
  ['services','calculator','toolkit','latest','reviews','gallery','about','faq','contact'].forEach(id => so.observe(document.getElementById(id)));

  // contact form: opens the visitor's email app (swap for a form service for server-side delivery)
  document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = encodeURIComponent(f.get('message') + '\n\nFrom: ' + f.get('name') + ' (' + f.get('email') + ')');
    location.href = 'mailto:macyetp@gmail.com?subject=' + encodeURIComponent('Website enquiry from ' + f.get('name')) + '&body=' + body;
  });
</script>
<script>
(function () {
  /* ------------------------------------------------------------------
     PRICES: edit everything here. The page and the PDF both read this.
     ------------------------------------------------------------------ */
  var PRICING = window.NX_PRICING = {
    whatsapp: '2347083113927',
    designs: [
      { id: 'flyer', group: 'Graphics and branding', name: 'Flyer Design', price: 7000 },
      { id: 'invitation', group: 'Graphics and branding', name: 'Invitation Design', price: 6000 },
      { id: 'banner', group: 'Graphics and branding', name: 'Banner Design', price: 10000 },
      { id: 'social', group: 'Graphics and branding', name: 'Social Media Design', price: 9000 },
      { id: 'logo', group: 'Graphics and branding', name: 'Logo Design', price: 12000 },
      { id: 'brand', group: 'Graphics and branding', name: 'Brand Identity', price: 14000 },
      { id: 'event', group: 'Graphics and branding', name: 'Event Branding', price: 17000 },
      { id: 'menu', group: 'Graphics and branding', name: 'Menu Design', price: 12000 },
      { id: 'profile', group: 'Graphics and branding', name: 'Business Profile Design', price: 10000 },
      { id: 'confirm', group: 'Campus and re-design', name: 'Confirmation (re-design)', price: 1000, fixed: true },
      { id: 'fyb', group: 'Campus and re-design', name: 'FYB Face of the Week', price: 1000, fixed: true },
      { id: 'landing', group: 'Websites', name: 'Landing Page', price: 80000 },
      { id: 'portfolio', group: 'Websites', name: 'Portfolio Website', price: 100000 },
      { id: 'blog', group: 'Websites', name: 'Blog Website', price: 120000 },
      { id: 'business', group: 'Websites', name: 'Business / Company Website', price: 150000 },
      { id: 'school', group: 'Websites', name: 'School, Church or NGO Website', price: 200000 },
      { id: 'booking', group: 'Websites', name: 'Booking Website', price: 250000 },
      { id: 'shop', group: 'Websites', name: 'E-commerce Website', price: 300000 },
      { id: 'webapp', group: 'Websites', name: 'Web App / Dashboard', price: 500000 },
      { id: 'uiscreen', group: 'UI and UX design', name: 'UI Design (per screen)', price: 5000 },
      { id: 'uxwire', group: 'UI and UX design', name: 'UX Research and Wireframes', price: 40000 },
      { id: 'uimobile', group: 'UI and UX design', name: 'Mobile App UI/UX (up to 10 screens)', price: 100000 },
      { id: 'uiweb', group: 'UI and UX design', name: 'Web App UI/UX', price: 150000 }
    ],
    qualities: [
      { id: 'basic',   name: 'Basic',        note: 'Standard design', mult: 1 },
      { id: 'pro',     name: 'Professional', note: 'Enhanced design', mult: 1.5 },
      { id: 'premium', name: 'Premium',      note: 'Luxury design',   mult: 2 }
    ],
    addons: [
      { id: 'manipulation', name: 'Photo Manipulation', price: 3000 },
      { id: 'copywriting',  name: 'Copywriting',        price: 1500 },
      { id: 'source',       name: 'Editable Source File', price: 3000 },
      { id: 'urgent',       name: 'Urgent Delivery',    price: 3000 }
    ],
    revisions: [
      { id: 'r0', name: '1\u20132 minor revisions', note: 'Included', price: 0 },
      { id: 'r1', name: '3\u20134 revisions',       note: '',         price: 2000 },
      { id: 'r2', name: 'Unlimited revisions', note: '',         price: 4000 }
    ]
  };

  var PDF_LOGO = 'data:image/png;base64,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';

  var $ = function (id) { return document.getElementById(id); };

  /* ---------- currency: prices are set in naira and converted for visitors elsewhere ---------- */
  var CURRENCIES = { NGN: 'Nigerian naira', USD: 'US dollar', GBP: 'British pound', EUR: 'Euro', CAD: 'Canadian dollar',
    GHS: 'Ghanaian cedi', KES: 'Kenyan shilling', ZAR: 'South African rand', XOF: 'West African CFA franc',
    XAF: 'Central African CFA franc', EGP: 'Egyptian pound', RWF: 'Rwandan franc', UGX: 'Ugandan shilling',
    TZS: 'Tanzanian shilling', AED: 'UAE dirham', SAR: 'Saudi riyal', INR: 'Indian rupee', CNY: 'Chinese yuan',
    JPY: 'Japanese yen', AUD: 'Australian dollar', NZD: 'New Zealand dollar', CHF: 'Swiss franc', SEK: 'Swedish krona',
    NOK: 'Norwegian krone', DKK: 'Danish krone', PLN: 'Polish zloty', BRL: 'Brazilian real', MXN: 'Mexican peso' };
  var ZONES = { 'Africa/Lagos': 'NGN', 'Africa/Accra': 'GHS', 'Africa/Nairobi': 'KES', 'Africa/Johannesburg': 'ZAR',
    'Africa/Abidjan': 'XOF', 'Africa/Dakar': 'XOF', 'Africa/Porto-Novo': 'XOF', 'Africa/Lome': 'XOF', 'Africa/Niamey': 'XOF',
    'Africa/Douala': 'XAF', 'Africa/Libreville': 'XAF', 'Africa/Cairo': 'EGP', 'Africa/Kigali': 'RWF', 'Africa/Kampala': 'UGX',
    'Africa/Dar_es_Salaam': 'TZS', 'Europe/London': 'GBP', 'Europe/Zurich': 'CHF', 'Europe/Stockholm': 'SEK',
    'Europe/Oslo': 'NOK', 'Europe/Copenhagen': 'DKK', 'Europe/Warsaw': 'PLN', 'America/Toronto': 'CAD',
    'America/Vancouver': 'CAD', 'America/Edmonton': 'CAD', 'America/Winnipeg': 'CAD', 'America/Halifax': 'CAD',
    'America/Sao_Paulo': 'BRL', 'America/Mexico_City': 'MXN', 'Asia/Dubai': 'AED', 'Asia/Riyadh': 'SAR',
    'Asia/Kolkata': 'INR', 'Asia/Calcutta': 'INR', 'Asia/Shanghai': 'CNY', 'Asia/Tokyo': 'JPY', 'Pacific/Auckland': 'NZD' };
  function guessCurrency() {
    var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    if (ZONES[z]) return ZONES[z];
    if (z.indexOf('Europe/') === 0) return 'EUR';
    if (z.indexOf('Australia/') === 0) return 'AUD';
    return z ? 'USD' : 'NGN';
  }
  var wanted = guessCurrency();
  try { var saved = localStorage.getItem('nx-currency'); if (CURRENCIES[saved]) wanted = saved; } catch (e) {}
  var cur = 'NGN', rate = 1, rates = null, loading = null;

  function naira(n) { return (n < 0 ? '-' : '') + '\u20A6' + Math.round(Math.abs(n)).toLocaleString('en-NG'); }
  function money(n) {
    if (cur === 'NGN') return naira(n);
    var v = n * rate;
    try { return new Intl.NumberFormat('en', { style: 'currency', currency: cur }).format(v); }
    catch (e) { return cur + ' ' + v.toFixed(2); }
  }
  function pdfMoney(n) {
    var v = n * rate;
    return cur + ' ' + v.toLocaleString('en-NG', cur === 'NGN' ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function find(list, id) { return list.filter(function (x) { return x.id === id; })[0] || list[0]; }

  /* ---------- build the option cards ---------- */
  function card(type, name, value, title, sub, price, checked) {
    return '<label class="opt"><input type="' + type + '" name="' + name + '" value="' + value + '"' + (checked ? ' checked' : '') + '>' +
      '<span class="opt-body"><span class="opt-t">' + title + '</span>' +
      (sub ? '<span class="opt-s">' + sub + '</span>' : '') +
      (price ? '<span class="opt-p">' + price + '</span>' : '') + '</span></label>';
  }
  $('designs').innerHTML = PRICING.designs.map(function (d, i) {
    var head = i === 0 || PRICING.designs[i - 1].group !== d.group ? '<p class="grp">' + d.group + '</p>' : '';
    return head + card('radio', 'design', d.id, d.name, '', money(d.price), i === 0);
  }).join('');
  $('qualities').innerHTML = PRICING.qualities.map(function (q, i) {
    return card('radio', 'quality', q.id, q.name, q.note, q.mult === 1 ? 'Standard price' : q.mult + '\u00D7 price', i === 0);
  }).join('');
  $('addons').innerHTML = PRICING.addons.map(function (a) {
    return card('checkbox', 'addon', a.id, a.name, '', '+' + money(a.price), false);
  }).join('');
  $('revisions').innerHTML = PRICING.revisions.map(function (r, i) {
    return card('radio', 'revision', r.id, r.name, '', r.price ? '+' + money(r.price) : 'Included', i === 0);
  }).join('');

  // today's date in the visitor's own time zone
  var now = new Date();
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
  $('date').value = now.getFullYear() + '-' + p2(now.getMonth() + 1) + '-' + p2(now.getDate());

  /* ---------- read the form and work out the quote ---------- */
  function checked(name) { var el = document.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ''; }
  function qtyValue() { var n = parseInt($('qty').value, 10); return isNaN(n) ? 1 : Math.min(999, Math.max(1, n)); }

  function quote() {
    var design = find(PRICING.designs, checked('design'));
    var quality = find(PRICING.qualities, checked('quality'));
    var revision = find(PRICING.revisions, checked('revision'));
    var qty = qtyValue();
    var addons = PRICING.addons.filter(function (a) {
      var el = document.querySelector('input[name="addon"][value="' + a.id + '"]');
      return el && el.checked;
    });
    var designTotal = design.price * (design.fixed ? 1 : quality.mult) * qty;
    // FYB volume discount: over 50 designs 5%, over 100 10%, then 5% more per 50, up to 25%
    var off = design.id === 'fyb' && qty > 50 ? Math.min(25, Math.ceil(qty / 50) * 5 - 5) : 0;
    var discount = Math.round(designTotal * off / 100);
    var extras = addons.reduce(function (s, a) { return s + a.price; }, 0);
    var service = design.name + (design.fixed ? '' : ' (' + quality.name + ')') + ' x ' + qty;
    var lines = [{ label: service, amount: designTotal }];
    if (discount) lines.push({ label: 'Volume discount (' + off + '% off)', amount: -discount });
    addons.forEach(function (a) { lines.push({ label: a.name, amount: a.price }); });
    if (revision.price > 0) lines.push({ label: 'Revision package: ' + revision.name, amount: revision.price });
    return {
      design: design, quality: quality, revision: revision, qty: qty, addons: addons,
      designTotal: designTotal, extras: extras, lines: lines,
      total: designTotal - discount + extras + revision.price,
      client: $('client').value.trim(), project: $('project').value.trim(),
      date: $('date').value, notes: $('notes').value.trim()
    };
  }

  function waLink(q) {
    var t = ['Hello Nexoryn Tech, I would like to request this design quote.', ''];
    if (q.client) t.push('Client: ' + q.client);
    if (q.project) t.push('Project: ' + q.project);
    t.push('Service: ' + q.lines[0].label.replace(' x ', ' \u00D7 '));
    if (q.addons.length) t.push('Extras: ' + q.addons.map(function (a) { return a.name; }).join(', '));
    t.push('Revisions: ' + q.revision.name);
    if (q.lines[1] && q.lines[1].amount < 0) t.push(q.lines[1].label);
    t.push('Estimated total: ' + money(q.total) + (cur === 'NGN' ? '' : ' (' + naira(q.total) + ')'));
    if (q.notes) t.push('Notes: ' + q.notes);
    return 'https://wa.me/' + PRICING.whatsapp + '?text=' + encodeURIComponent(t.join('\n'));
  }

  /* ---------- paint the summary ---------- */
  function render() {
    var q = quote();
    $('total').textContent = money(q.total);
    $('mbar-total').textContent = money(q.total);
    var ul = $('items'); ul.textContent = '';
    q.lines.forEach(function (l) {
      var li = document.createElement('li');
      var a = document.createElement('span'), b = document.createElement('span');
      a.textContent = l.label.replace(' x ', ' \u00D7 '); b.textContent = money(l.amount);
      li.appendChild(a); li.appendChild(b); ul.appendChild(li);
    });
    // each design card shows its price at the chosen quality
    document.querySelectorAll('#designs .opt').forEach(function (el, i) {
      var d = PRICING.designs[i];
      el.querySelector('.opt-p').textContent = money(d.price * (d.fixed ? 1 : q.quality.mult));
    });
    document.querySelectorAll('#addons .opt-p').forEach(function (el, i) { el.textContent = '+' + money(PRICING.addons[i].price); });
    document.querySelectorAll('#revisions .opt-p').forEach(function (el, i) {
      var p = PRICING.revisions[i].price; el.textContent = p ? '+' + money(p) : 'Included';
    });
    document.querySelectorAll('[data-ngn]').forEach(function (el) { el.textContent = money(+el.getAttribute('data-ngn')); });
    $('fixed-note').hidden = !q.design.fixed;
    $('cur-note').textContent = cur === 'NGN' ? 'Prices are in Nigerian naira (\u20A6).'
      : 'Prices are set in naira and converted to ' + CURRENCIES[cur] + ' at a recent exchange rate, so the final amount may differ slightly.';
    $('rate-credit').hidden = cur === 'NGN';
    $('wa-btn').href = waLink(q);
    return q;
  }

  var pick = $('currency');
  pick.innerHTML = Object.keys(CURRENCIES).map(function (c) { return '<option value="' + c + '">' + c + ' - ' + CURRENCIES[c] + '</option>'; }).join('');
  function useCurrency(code) {
    wanted = code; pick.value = code;
    if (code === 'NGN') { cur = 'NGN'; rate = 1; $('cur-status').textContent = ''; render(); return; }
    if (!loading) loading = fetch('https://open.er-api.com/v6/latest/NGN').then(function (r) { return r.json(); })
      .then(function (d) { if (d.result !== 'success') throw new Error('no rates'); rates = d.rates; });
    $('cur-status').textContent = 'Getting the exchange rate...';
    loading.then(function () {
      if (wanted !== code) return;
      if (!rates[code]) throw new Error('no rate');
      cur = code; rate = rates[code]; $('cur-status').textContent = ''; render();
    }).catch(function () {
      if (wanted !== code) return;
      loading = null; cur = 'NGN'; rate = 1; pick.value = 'NGN';
      $('cur-status').textContent = 'The exchange rate could not load, so prices are shown in naira.'; render();
    });
  }
  pick.addEventListener('change', function () {
    try { localStorage.setItem('nx-currency', pick.value); } catch (e) {}
    useCurrency(pick.value);
  });

  var form = $('calc');
  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  $('qty').addEventListener('change', function () { $('qty').value = qtyValue(); render(); });
  $('qty-minus').addEventListener('click', function () { $('qty').value = Math.max(1, qtyValue() - 1); render(); });
  $('qty-plus').addEventListener('click', function () { $('qty').value = Math.min(999, qtyValue() + 1); render(); });

  /* ---------- PDF quotation ---------- */
  var statusEl = $('status');
  function say(msg, err) { statusEl.textContent = msg; statusEl.classList.toggle('err', !!err); }

  // the PDF's built-in font handles plain Latin text only, so strip accents and unsupported characters
  function pdfSafe(s) {
    return String(s)
      .replace(/[\u2013\u2014]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"')
      .replace(/\u2026/g, '...').replace(/\u20A6\s?/g, 'NGN ')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\x20-\x7E\u00A0-\u00FF]/g, '?');
  }
  function longDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return iso || '';
    return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function buildPdf() {
    if (!window.jspdf) { say('The PDF tool could not load. Check your connection, refresh the page and try again.', true); return null; }
    var q = render();
    var doc = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' });
    var INK = [29, 19, 16], MUTE = [106, 90, 83], BRAND = [184, 64, 15], TINT = [255, 233, 220], SOFT = [255, 247, 242], LINE = [238, 227, 220];
    var L = 18, R = 192;

    // header
    try { doc.addImage(PDF_LOGO, 'PNG', L, 14, 18, 14.3); } catch (e) {}
    doc.setFont('helvetica', 'bold'); doc.setFontSize(17); doc.setTextColor.apply(doc, INK);
    doc.text('Nexoryn Tech', 40, 23.5);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor.apply(doc, MUTE);
    doc.text('Graphic and web design', 40, 28.5);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(20); doc.setTextColor.apply(doc, BRAND);
    doc.text('QUOTATION', R, 25, { align: 'right' });
    doc.setDrawColor.apply(doc, BRAND); doc.setLineWidth(0.6); doc.line(L, 35, R, 35);

    // client details
    var client = pdfSafe(q.client || 'Client'), project = pdfSafe(q.project || 'Design project');
    function label(t, x, y) { doc.setFont('helvetica', 'bold'); doc.setFontSize(8); doc.setTextColor.apply(doc, MUTE); doc.text(t, x, y); }
    function value(t, x, y, w) {
      doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor.apply(doc, INK);
      var parts = doc.splitTextToSize(t, w); doc.text(parts, x, y); return parts.length;
    }
    label('CLIENT', L, 45); var n1 = value(client, L, 51, 80);
    label('PROJECT', 108, 45); var n2 = value(project, 108, 51, 84);
    var y2 = 51 + Math.max(n1, n2) * 5 + 6;
    label('DATE', L, y2); value(pdfSafe(longDate(q.date)), L, y2 + 6, 80);

    // table
    var y = y2 + 18;
    doc.setFillColor.apply(doc, TINT); doc.rect(L, y, R - L, 9, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5); doc.setTextColor.apply(doc, BRAND);
    doc.text('DESCRIPTION', L + 4, y + 6); doc.text('AMOUNT', R - 4, y + 6, { align: 'right' });
    y += 9;
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
    q.lines.forEach(function (l) {
      var parts = doc.splitTextToSize(pdfSafe(l.label), 128);
      doc.setTextColor.apply(doc, INK);
      doc.text(parts, L + 4, y + 7);
      doc.text(pdfMoney(l.amount), R - 4, y + 7, { align: 'right' });
      y += parts.length * 5 + 6;
      doc.setDrawColor.apply(doc, LINE); doc.setLineWidth(0.3); doc.line(L, y, R, y);
    });

    // total
    y += 8;
    doc.setFillColor.apply(doc, SOFT); doc.rect(L, y, R - L, 18, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor.apply(doc, MUTE);
    doc.text('ESTIMATED TOTAL', L + 4, y + 11);
    doc.setFontSize(17); doc.setTextColor.apply(doc, BRAND);
    doc.text(pdfMoney(q.total), R - 4, y + 12, { align: 'right' });
    y += 28;

    // notes
    if (q.notes) {
      label('NOTES', L, y);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor.apply(doc, INK);
      var nl = doc.splitTextToSize(pdfSafe(q.notes), R - L); doc.text(nl, L, y + 6);
      y += nl.length * 5 + 14;
    }
    doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor.apply(doc, INK);
    doc.text('Thank you for choosing Nexoryn Tech.', L, y);
    doc.setFontSize(8.5); doc.setTextColor.apply(doc, MUTE);
    doc.text(cur === 'NGN' ? 'This quotation is an estimate based on the selections above. All amounts are in Nigerian naira (NGN).'
      : 'This quotation is an estimate. Amounts are converted from naira; the total is NGN ' + Math.round(q.total).toLocaleString('en-NG') + '.', L, y + 6);

    // footer
    doc.setDrawColor.apply(doc, LINE); doc.line(L, 272, R, 272);
    doc.setFontSize(8.5); doc.setTextColor.apply(doc, MUTE);
    doc.text('WhatsApp +234 708 311 3927   |   macyetp@gmail.com', 105, 278, { align: 'center' });
    doc.text('Federal University Oye-Ekiti, Oye-Are Road, Oye, Nigeria', 105, 283, { align: 'center' });
    doc.setFont('helvetica', 'bold'); doc.setTextColor.apply(doc, BRAND);
    doc.text('Precision in design and code', 105, 289, { align: 'center' });
    return { doc: doc, name: fileName(q) };
  }

  function fileName(q) {
    var slug = pdfSafe(q.client).replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
    return 'Nexoryn-Tech-Quotation' + (slug ? '-' + slug : '') + '.pdf';
  }

  $('pdf-btn').addEventListener('click', function () {
    var r = buildPdf(); if (!r) return;
    r.doc.save(r.name); say('Your PDF quotation has been downloaded.', false);
  });

  $('share-btn').addEventListener('click', function () {
    var r = buildPdf(); if (!r) return;
    var file = null;
    try { file = new File([r.doc.output('blob')], r.name, { type: 'application/pdf' }); } catch (e) {}
    if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ title: 'Nexoryn Tech quotation', text: 'Please find the design quotation attached.', files: [file] })
        .then(function () { say('', false); })
        .catch(function (err) { if (err && err.name !== 'AbortError') say('Sharing did not work here. Use Download PDF instead.', true); });
    } else {
      r.doc.save(r.name);
      say('This device cannot share files directly, so the PDF was downloaded. Attach it in WhatsApp or email.', false);
    }
  });

  /* ---------- mobile total bar: show it while the summary is off screen ---------- */
  var bar = $('mbar'), sumSeen = false, calcIn = false;
  function updateBar() { bar.classList.toggle('on', calcIn && !sumSeen); }
  new IntersectionObserver(function (es) { sumSeen = es[0].isIntersecting; updateBar(); }).observe($('sum'));
  new IntersectionObserver(function (es) { calcIn = es[0].isIntersecting; updateBar(); }).observe($('calc'));
  addEventListener('scroll', updateBar, { passive: true });

  useCurrency(wanted);
  render();
})();
</script>

<div class="ipop" id="ipop" role="dialog" aria-modal="false" aria-labelledby="ipop-t" aria-hidden="true">
  <div class="ipop-card">
    <button class="ipop-x" type="button" id="ipop-x" aria-label="Close">&times;</button>
    <div class="ipop-icon"><svg viewBox="0 0 991 784" aria-hidden="true"><use href="#xr"/></svg></div>
    <h3 id="ipop-t">Install Nexoryn Tech</h3>
    <p>Add it to your home screen for one-tap access.</p>
    <ul><li>One tap away</li><li>Full screen</li><li>Instant quotes</li></ul>
    <div class="ipop-steps" id="ipop-steps"></div>
    <div class="ipop-act">
      <button class="btn btn-primary" type="button" id="ipop-install">Install app</button>
      <button class="btn btn-ghost" type="button" id="ipop-no">Not now</button>
    </div>
  </div>
</div>

<script>
// install pop-up: shown on every visit until the app is installed
(function(){
  var pop=document.getElementById('ipop'); if(!pop) return;
  var standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(standalone) return;
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var steps=document.getElementById('ipop-steps'),ok=document.getElementById('ipop-install'),no=document.getElementById('ipop-no'),x=document.getElementById('ipop-x');
  var root=document.documentElement;
  function open(){try{if(!sessionStorage.getItem('nx-session')){setTimeout(open,1000);return;}}catch(e){}pop.classList.add('show');pop.setAttribute('aria-hidden','false');setTimeout(function(){ok.focus({preventScroll:true});},350);}
  function close(){pop.classList.remove('show');pop.setAttribute('aria-hidden','true');}
  function showSteps(){
    steps.innerHTML=ios
      ?'<b>On iPhone or iPad</b><ol><li>Open this site in <b>Safari</b> and tap the <b>Share</b> button.</li><li>Choose <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol>'
      :'<b>Install from your browser</b><ol><li>Open the browser menu (&#8942; or share icon).</li><li>Choose <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Confirm to finish.</li></ol>';
    steps.classList.add('show');
  }
  ok.addEventListener('click',function(){
    var hb=document.getElementById('install');
    if(!ios&&hb&&hb.classList.contains('show')){hb.click();close();}   // browser install prompt is ready
    else showSteps();
  });
  no.addEventListener('click',close); x.addEventListener('click',close);
  pop.addEventListener('click',function(e){if(e.target===pop)close();});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&pop.classList.contains('show'))close();});
  addEventListener('appinstalled',close);
  function start(){
    var go=function(){setTimeout(open,1400);};
    if(navigator.getInstalledRelatedApps){navigator.getInstalledRelatedApps().then(function(a){if(!a||!a.length)go();},go);}else go();
  }
  function ready(){if(document.readyState==='complete')start();else addEventListener('load',start);}
  var chosen=false;try{chosen=!!localStorage.getItem('nx-consent');}catch(e){}
  if(chosen)ready();else document.addEventListener('nx-consent',ready,{once:true});
})();
</script>

<script>
(function(){
const $=id=>document.getElementById(id);
const unitNames={px:"PX",in:"IN",ft:"FT",cm:"CM",mm:"MM"};
// DPI controls the pixel-to-physical-size calculation.
// Canva's stated size limits are checked separately below.
function selectedDpi(){
 const choice=$("converterDpi").value;
 return choice==="custom"?Number($("converterCustomDpi").value):Number(choice);
}
function toInches(v,u,dpi){
 return ({px:v/dpi,in:v,ft:v*12,cm:v/2.54,mm:v/25.4})[u];
}
function fromInches(v,u,dpi){
 return ({px:v*dpi,in:v,ft:v/12,cm:v*2.54,mm:v*25.4})[u];
}
function fmt(v){if(!Number.isFinite(v))return "—";return Number(v.toFixed(4)).toLocaleString("en-US",{maximumFractionDigits:4})}
function convert(){
 const w=Number($("cw").value),h=Number($("ch").value),from=$("fromUnit").value,to=$("toUnit").value,dpi=selectedDpi();
 if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0||!Number.isFinite(dpi)||dpi<=0){$("canvaStatus").innerHTML='<span class="bad">Enter positive dimensions and a valid DPI.</span>';return}
 const outW=fromInches(toInches(w,from,dpi),to,dpi),outH=fromInches(toInches(h,from,dpi),to,dpi);
 $("outW").textContent=fmt(outW)+" "+unitNames[to];
 $("outH").textContent=fmt(outH)+" "+unitNames[to];
 const limits={px:[40,8000],in:[0.417,83.328],mm:[10.583,2116.664],cm:[1.0583,211.6664],ft:[0.417/12,83.328/12]};
 const [min,max]=limits[to];
 const widthOK=outW>=min-1e-9&&outW<=max+1e-9;
 const heightOK=outH>=min-1e-9&&outH<=max+1e-9;
 if(widthOK&&heightOK){
  $("canvaStatus").innerHTML='<span class="good"><b>Within the stated Canva size limits.</b></span><br>Both width and height are inside the allowed range for '+unitNames[to]+'.';
 }else{
  const issues=[];
  if(!widthOK)issues.push("Width ("+fmt(outW)+" "+unitNames[to]+")");
  if(!heightOK)issues.push("Height ("+fmt(outH)+" "+unitNames[to]+")");
  $("canvaStatus").innerHTML='<span class="bad"><b>Outside the stated Canva size limits.</b></span><br>'+issues.join(" and ")+' '+(issues.length===1?"is":"are")+' outside '+fmt(min)+"–"+fmt(max)+" "+unitNames[to]+'.';
 }
}
function swapUnits(){
 const from=$("fromUnit").value,to=$("toUnit").value;
 $("fromUnit").value=to;$("toUnit").value=from;convert();
}
function resetConverter(){
 $("cw").value=4;$("ch").value=8;$("fromUnit").value="ft";$("toUnit").value="in";$("converterDpi").value="96";$("converterCustomDpi").value=300;$("converterCustomDpiWrap").style.display="none";convert();
}
["cw","ch","fromUnit","toUnit","converterCustomDpi"].forEach(id=>$(id).addEventListener("input",convert));
$("converterDpi").addEventListener("change",()=>{$("converterCustomDpiWrap").style.display=$("converterDpi").value==="custom"?"block":"none";convert()});
function inch(v,u,d){return ({px:v/d,in:v,ft:v*12,cm:v/2.54,mm:v/25.4})[u]}
function convertFromInches(v,d){return {px:v*d,in:v,ft:v/12,cm:v*2.54,mm:v*25.4}}
function calcRatio(){const w=Number($("rw").value),h=Number($("rh").value);if(w<=0||h<=0){alert("Enter positive original dimensions.");return}const ratio=w/h;let nw,nh;if($("ratioMode").value==="width"){nw=Number($("newW").value);if(nw<=0)return;nh=nw/ratio;$("newH").value=fmt(nh)}else{nh=Number($("newH").value);if(nh<=0){alert("Enter the new height.");return}nw=nh*ratio;$("newW").value=fmt(nw)}const gcd=(a,b)=>b?gcd(b,a%b):a;const g=gcd(Math.round(w*10000),Math.round(h*10000));$("ratioOutput").innerHTML="<b>Aspect ratio: "+fmt(w/g*10000)+":"+fmt(h/g*10000)+"</b><br>New dimensions: <b>"+fmt(nw)+" × "+fmt(nh)+"</b><br>Original proportions preserved."}
function resetRatio(){$("rw").value=1920;$("rh").value=1080;$("newW").value=1280;$("newH").value="";$("ratioMode").value="width";calcRatio()}
function calcBleed(){const w=Number($("bw").value),h=Number($("bh").value),b=Number($("bleedValue").value),d=Number($("bdpi").value),u=$("bu").value,bu=$("bleedUnit").value;if(w<=0||h<=0||b<0||d<=0||![w,h,b,d].every(Number.isFinite)){alert("Enter valid dimensions, bleed and DPI.");return}const W=inch(w,u,d)+2*inch(b,bu,d),H=inch(h,u,d)+2*inch(b,bu,d),fw=convertFromInches(W,d),fh=convertFromInches(H,d);$("bleedOutput").innerHTML="<b>Original size:</b> "+fmt(w)+" × "+fmt(h)+" "+u.toUpperCase()+"<br><b>Bleed:</b> "+fmt(b)+" "+bu.toUpperCase()+" per side<br><br><b>Final size including bleed:</b><br>"+fmt(fw[u])+" × "+fmt(fh[u])+" "+u.toUpperCase()+"<br><b>Final pixel size:</b> "+fmt(fw.px)+" × "+fmt(fh.px)+" PX<br><b>Final size in mm:</b> "+fmt(fw.mm)+" × "+fmt(fh.mm)+" MM"}
function checkResolution(){const w=Number($("pw").value),h=Number($("ph").value),pw=Number($("printW").value),ph=Number($("printH").value),u=$("printUnit").value,t=Number($("targetDpi").value);if(w<=0||h<=0||pw<=0||ph<=0||t<=0){alert("Enter valid positive dimensions.");return}const dw=w/inch(pw,u,t),dh=h/inch(ph,u,t),eff=Math.min(dw,dh);let status,cls;if(eff>=t){status="Meets or exceeds target resolution.";cls="good"}else if(eff>=t*.75){status="Below target. May be acceptable depending on viewing distance and print process.";cls=""}else{status="Below target significantly. Consider a smaller print size or higher-resolution source.";cls="bad"}const maxW=w/t,maxH=h/t;$("resolutionOutput").innerHTML="<span class='"+cls+"'><b>"+status+"</b></span><br><br>Horizontal resolution: <b>"+fmt(dw)+" DPI</b><br>Vertical resolution: <b>"+fmt(dh)+" DPI</b><br>Limiting effective resolution: <b>"+fmt(eff)+" DPI</b><br>Target resolution: <b>"+t+" DPI</b><br><br>Maximum print size at target DPI: <b>"+fmt(maxW)+" × "+fmt(maxH)+" IN</b><br>Equivalent: <b>"+fmt(maxW*2.54)+" × "+fmt(maxH*2.54)+" CM</b>"}
const presets=[["A0 Poster",841,1189,"mm","Print"],["A1 Poster",594,841,"mm","Print"],["A2 Poster",420,594,"mm","Print"],["A3 Poster",297,420,"mm","Print"],["A4 Flyer",210,297,"mm","Print"],["A5 Flyer",148,210,"mm","Print"],["A6 Flyer",105,148,"mm","Print"],["Business Card",3.5,2,"in","Print"],["Square Flyer",12,12,"in","Print"],["Instagram Post",1080,1080,"px","Social"],["Instagram Portrait",1080,1350,"px","Social"],["Instagram Story",1080,1920,"px","Social"],["Facebook Cover",820,312,"px","Social"],["YouTube Thumbnail",1280,720,"px","Digital"],["YouTube Banner",2560,1440,"px","Digital"],["HD Video",1920,1080,"px","Digital"],["4K Video",3840,2160,"px","Digital"],["2 × 3 ft Banner",2,3,"ft","Large Format"],["3 × 6 ft Banner",3,6,"ft","Large Format"],["4 × 8 ft Banner",4,8,"ft","Large Format"],["5 × 10 ft Banner",5,10,"ft","Large Format"],["6 × 12 ft Banner",6,12,"ft","Large Format"],["8 × 8 ft Backdrop",8,8,"ft","Large Format"],["10 × 10 ft Backdrop",10,10,"ft","Large Format"],["12 × 8 ft Billboard",12,8,"ft","Large Format"],["20 × 10 ft Billboard",20,10,"ft","Large Format"]];
function showPresets(list=presets){$("presetGrid").innerHTML="";list.forEach(p=>{const btn=document.createElement("button");btn.className="preset";const name=document.createElement("b");name.textContent=p[0];const detail=document.createElement("small");detail.textContent=p[1]+" × "+p[2]+" "+p[3].toUpperCase()+" • "+p[4];btn.append(name,detail);btn.onclick=()=>{$("cw").value=p[1];$("ch").value=p[2];$("fromUnit").value=p[3];document.querySelector('[data-tab="converter"]').click();convert();document.querySelector(".tk-tabs").scrollIntoView({block:"center"})};$("presetGrid").appendChild(btn)})}
function filterPresets(){const q=$("presetSearch").value.toLowerCase();showPresets(presets.filter(p=>p.join(" ").toLowerCase().includes(q)))}
document.querySelectorAll(".tk-tabs button").forEach(btn=>btn.onclick=()=>{document.querySelectorAll(".tk-tabs button").forEach(b=>b.classList.remove("active"));document.querySelectorAll(".tool").forEach(t=>t.classList.remove("active"));btn.classList.add("active");$(btn.dataset.tab).classList.add("active")});
[["tk-convert",convert],["tk-swap",swapUnits],["tk-reset",resetConverter],["tk-ratio",calcRatio],["tk-ratio-reset",resetRatio],["tk-bleed",calcBleed],["tk-res",checkResolution]].forEach(([id,fn])=>$(id).addEventListener("click",fn));
$("presetSearch").addEventListener("input",filterPresets);
// fix: "New height" was read-only even when calculating from height
function syncRatioMode(){const byH=$("ratioMode").value==="height";$("newH").readOnly=!byH;$("newW").readOnly=byH;$("newH").placeholder=byH?"Enter height":"Calculated"}
$("ratioMode").addEventListener("change",syncRatioMode);
$("tk-ratio-reset").addEventListener("click",syncRatioMode);
convert();calcRatio();showPresets();
})();
</script>

<script>
// page routing: the calculator and toolkit are separate page views inside this one file
(function(){
  var body=document.body, home=document.title, links=[].slice.call(document.querySelectorAll('header nav a.link'));
  var views={'#calculator':['view-calc','Pricing Calculator','#calculator'],'#sum':['view-calc','Pricing Calculator','#calculator'],'#toolkit':['view-tool','DesignScape Toolkit','#toolkit']};
  function apply(first){
    var h=location.hash, v=views[h], was=body.classList.contains('view-calc')||body.classList.contains('view-tool');
    body.classList.toggle('view-calc',!!v&&v[0]==='view-calc');
    body.classList.toggle('view-tool',!!v&&v[0]==='view-tool');
    document.title=v?v[1]+' | Nexoryn Tech':home;
    if(v){
      links.forEach(function(l){l.classList.toggle('active',l.getAttribute('href')===v[2]);});
      if(h!=='#sum')window.scrollTo({top:0,behavior:'instant'});
    }else{
      if(was)links.forEach(function(l){l.classList.remove('active');});
      var t=h&&h.length>1?document.getElementById(h.slice(1)):null;
      if(t&&(was||first))t.scrollIntoView({behavior:'instant'});
      else if(!t&&(was||first))window.scrollTo({top:0,behavior:'instant'});
    }
  }
  addEventListener('hashchange',function(){apply(false);});
  apply(true);
})();
</script>
<script>
/* Nexoryn Tech holiday celebration.
   Shows balloons, confetti pops and a greeting for 5 seconds on
   December 25 and January 1, all day, Nigeria time (UTC+1).
   Preview any day: add ?celebrate=christmas or ?celebrate=newyear to your web address. */
(function () {
  var DURATION = 5000;
  var COLORS = ['#e2621c', '#b8400f', '#ffb27a', '#ffd166', '#2fa35b', '#d62839', '#6ce7f9'];
  var shown = '';
  var preview = (/[?&]celebrate=(christmas|newyear)/.exec(location.search) || [])[1];

  function today() {
    var d = new Date(Date.now() + 3600000); // Nigeria is UTC+1 all year
    var m = d.getUTCMonth(), day = d.getUTCDate(), y = d.getUTCFullYear();
    var type = preview || (m === 11 && day === 25 ? 'christmas' : m === 0 && day === 1 ? 'newyear' : '');
    if (!type) return null;
    var year = (type === 'newyear' && m === 11) ? y + 1 : y;
    return {
      key: type + year,
      title: type === 'christmas' ? '\uD83C\uDF84 Merry Christmas!' : '\uD83C\uDF86 Happy New Year ' + year + '!',
      text: type === 'christmas'
        ? 'Wishing you joy and peace, from all of us at Nexoryn Tech.'
        : 'Wishing you a bright and successful year, from all of us at Nexoryn Tech.'
    };
  }

  function rand(a, b) { return a + Math.random() * (b - a); }
  function pick() { return COLORS[Math.floor(Math.random() * COLORS.length)]; }

  function celebrate(info) {
    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:100;pointer-events:none;overflow:hidden;transition:opacity .6s';

    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';

    var card = document.createElement('div');
    card.setAttribute('role', 'status');
    card.style.cssText = 'position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);box-sizing:border-box;width:min(90%,440px);' +
      'text-align:center;padding:26px 22px;border-radius:26px;background:var(--card,#fff);color:var(--ink,#1d1310);' +
      'border:2px solid #e2621c;box-shadow:0 30px 70px -20px rgba(122,21,6,.6)';
    var h = document.createElement('div'), p = document.createElement('div');
    h.style.cssText = 'font:800 clamp(1.7rem,7vw,2.4rem)/1.15 var(--head,sans-serif)';
    p.style.cssText = 'margin-top:10px;font:500 1rem/1.5 var(--body,sans-serif)';
    card.appendChild(h); card.appendChild(p);

    wrap.appendChild(canvas); wrap.appendChild(card);
    document.body.appendChild(wrap);
    h.textContent = info.title; p.textContent = info.text;

    setTimeout(function () { wrap.style.opacity = '0'; }, DURATION - 600);
    setTimeout(function () { wrap.remove(); }, DURATION);

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; // greeting only

    var ctx = canvas.getContext('2d');
    var W = innerWidth, H = innerHeight, ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * ratio; canvas.height = H * ratio; ctx.scale(ratio, ratio);

    var balloons = [], bits = [], count = W < 600 ? 14 : 26;
    for (var i = 0; i < count; i++) {
      balloons.push({
        x: (i + rand(.2, .8)) * W / count, y: H + rand(20, H * .45), r: rand(18, 30),
        speed: rand(.28, .42) * H, phase: rand(0, 6.3), color: pick()
      });
    }

    function pop(x, y) {
      for (var i = 0; i < 60; i++) {
        var a = rand(0, 6.283), v = rand(60, 340);
        bits.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, life: rand(1.1, 2), size: rand(5, 10), spin: rand(0, 6.3), color: pick() });
      }
    }
    [0, 500, 1100, 1800, 2500, 3200, 3900].forEach(function (t) {
      setTimeout(function () { pop(rand(W * .1, W * .9), rand(H * .12, H * .6)); }, t);
    });

    var start = performance.now(), last = start;
    function frame(now) {
      var dt = Math.min((now - last) / 1000, .05), t = (now - start) / 1000;
      last = now;
      ctx.clearRect(0, 0, W, H);

      balloons.forEach(function (b) {
        b.y -= b.speed * dt;
        var x = b.x + Math.sin(t * 2 + b.phase) * 12;
        ctx.strokeStyle = 'rgba(120,90,80,.6)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x, b.y + b.r * 1.25);
        ctx.quadraticCurveTo(x + 10, b.y + b.r * 2.1, x - 4, b.y + b.r * 3); ctx.stroke();
        ctx.fillStyle = b.color;
        ctx.beginPath(); ctx.ellipse(x, b.y, b.r, b.r * 1.25, 0, 0, 6.283); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.4)';
        ctx.beginPath(); ctx.ellipse(x - b.r * .35, b.y - b.r * .45, b.r * .22, b.r * .38, .5, 0, 6.283); ctx.fill();
      });

      bits = bits.filter(function (c) { return (c.life -= dt) > 0; });
      bits.forEach(function (c) {
        c.vy += 320 * dt; c.vx *= .98;
        c.x += c.vx * dt; c.y += c.vy * dt; c.spin += 8 * dt;
        ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.spin);
        ctx.globalAlpha = Math.min(1, c.life); ctx.fillStyle = c.color;
        ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
        ctx.restore();
      });

      if (now - start < DURATION && wrap.isConnected) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function check() {
    if (document.hidden) return;
    try { if (!sessionStorage.getItem('nx-session')) return; } catch (e) {}
    var info = today();
    if (info && info.key !== shown) { shown = info.key; celebrate(info); }
  }

  check();
  setInterval(check, 1000); // also starts at midnight if the page is already open
  document.addEventListener('visibilitychange', check);
})();
</script>
<div class="nx-toasts" id="nx-toasts" role="status" aria-live="polite"></div>
<dialog class="nx-dlg" id="nx-login" aria-labelledby="nx-lt">
  <div class="lg" tabindex="-1" autofocus>
    <div class="nf-card">
      <div class="nf-ring"><span class="spin"><svg class="arc" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" pathLength="100"/></svg></span><span class="core"><svg viewBox="0 0 991 784" aria-hidden="true"><use href="#xr"/></svg></span></div>
      <h2 id="nx-lt" aria-label="Welcome back"><span aria-hidden="true" style="--i:0">W</span><span aria-hidden="true" style="--i:1">e</span><span aria-hidden="true" style="--i:2">l</span><span aria-hidden="true" style="--i:3">c</span><span aria-hidden="true" style="--i:4">o</span><span aria-hidden="true" style="--i:5">m</span><span aria-hidden="true" style="--i:6">e</span><span aria-hidden="true" style="--i:7">&nbsp;</span><span aria-hidden="true" style="--i:8">b</span><span aria-hidden="true" style="--i:9">a</span><span aria-hidden="true" style="--i:10">c</span><span aria-hidden="true" style="--i:11">k</span></h2>
    </div>
    <p class="nf-about">Design, brands &amp; websites.</p>
    <i class="nx-file" aria-hidden="true" style="left:2.0%;--d:-0.00s;--y:0px">HTML</i><i class="nx-file" aria-hidden="true" style="left:11.8%;--d:-0.35s;--y:34px">CSS</i><i class="nx-file" aria-hidden="true" style="left:21.6%;--d:-0.70s;--y:0px">JS</i><i class="nx-file" aria-hidden="true" style="left:31.4%;--d:-1.05s;--y:34px">PSD</i><i class="nx-file" aria-hidden="true" style="left:41.2%;--d:-1.40s;--y:0px">PNG</i><i class="nx-file" aria-hidden="true" style="left:51.0%;--d:-1.75s;--y:34px">JPEG</i><i class="nx-file" aria-hidden="true" style="left:60.8%;--d:-2.10s;--y:0px">PDF</i><i class="nx-file" aria-hidden="true" style="left:70.6%;--d:-2.45s;--y:34px">SVG</i><i class="nx-file" aria-hidden="true" style="left:80.4%;--d:-2.80s;--y:0px">AI</i><i class="nx-file" aria-hidden="true" style="left:90.2%;--d:-3.15s;--y:34px">FIG</i>
  </div>
  <span class="nf-cursor" aria-hidden="true"><i></i><svg viewBox="0 0 24 24"><path d="M5 2.5v17l4.6-4.2 3 6.7 3.2-1.4-3-6.6h6.3z"/></svg></span>
</dialog>
<div class="nx-consent" id="nx-consent" role="region" aria-label="Cookie consent" hidden>
  <b>Cookies and storage</b><br>We use essential storage to run the site. With your permission we also remember preferences such as dark mode. <a href="#cookies">Cookie policy</a>
  <div><button type="button" class="nx-btn main" data-consent="all">Accept all</button><button type="button" class="nx-btn main" data-consent="essential">Essential only</button></div>
</div>
<script>
/* ===== CONNECT YOUR DATABASE HERE (see SETUP-GUIDE.txt) ===== */
window.NX_CONFIG = {
  url: 'https://iswdjfxnnphqpmyyvjjq.supabase.co',        // Supabase Project URL
  key: 'sb_publishable_6ITFkzt3uLAj9QJ5J44KWw_X1qZSwdI',        // Supabase anon / publishable key (safe to be public, never use the secret key)
  adminEmail: 'macyetp@gmail.com', // email of the admin user you create in Supabase
  adminId: 'SP/NT/2021/AOE'
};
</script>
<script>
// Nexoryn Tech: blog, reviews, login, consent and motion
(function(){
  var C=window.NX_CONFIG, live=!!(C.url&&C.key), base=C.url.replace(/\/+$/,'');
  var $=function(id){return document.getElementById(id);};
  var calm=function(){return matchMedia('(prefers-reduced-motion: reduce)').matches;};
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
  function btn(cls,text,fn){var b=el('button',cls,text);b.type='button';b.onclick=fn;return b;}
  function get(s,k){try{return JSON.parse(window[s].getItem(k));}catch(e){return null;}}
  function set(s,k,v){try{if(v==null)window[s].removeItem(k);else window[s].setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
  var prefs=function(){return get('localStorage','nx-consent')==='all';};
  var posts=[],comments=[],reviews=[],carAt=0,loadFailed=false;

  /* toast stack + checkmark draw */
  function toast(msg,ok){
    var t=el('div','nx-toast');
    if(ok)t.insertAdjacentHTML('afterbegin','<svg class="nx-check" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5"/><path d="m7 12.5 3.5 3.5L17 9"/></svg>');
    t.appendChild(el('span','',msg));
    var box=$('nx-toasts');box.appendChild(t);
    while(box.children.length>4)box.firstChild.remove();
    setTimeout(function(){t.remove();},4500);
  }
  /* number odometer */
  function odo(host,value){
    var s=String(value),o=host.querySelector('.nx-odo');
    if(!o||o.dataset.shape!==s.replace(/\d/g,'0')){
      host.textContent='';o=el('span','nx-odo');o.dataset.shape=s.replace(/\d/g,'0');o.setAttribute('aria-hidden','true');
      s.split('').forEach(function(ch){
        if(!/\d/.test(ch)){o.appendChild(el('span','',ch));return;}
        var col=el('i');for(var n=0;n<10;n++)col.appendChild(el('b','',n));o.appendChild(col);
      });
      host.appendChild(o);host.appendChild(el('span','nx-sr',s));o.getBoundingClientRect();
    }
    host.querySelector('.nx-sr').textContent=s;
    s.split('').forEach(function(ch,i){if(/\d/.test(ch))o.children[i].style.transform='translateY(-'+ch*1.2+'em)';});
  }
  /* text decode */
  var dio=new IntersectionObserver(function(es){es.forEach(function(en){
    if(!en.isIntersecting)return;var h=en.target,text=h.textContent,i=0;dio.unobserve(h);
    if(calm())return;h.setAttribute('aria-label',text);
    var t=setInterval(function(){
      i+=.6;h.textContent=text.split('').map(function(c,n){return n<i||c===' '?c:'ABCDEFGHKNRSTXZ#%&'[Math.random()*18|0];}).join('');
      if(i>=text.length){clearInterval(t);h.textContent=text;h.removeAttribute('aria-label');}
    },35);
  });});
  document.querySelectorAll('[data-decode]').forEach(function(h){dio.observe(h);});
  /* delete collapse */
  function collapse(node){
    if(calm()||!node.animate)return Promise.resolve();
    node.style.overflow='hidden';
    return node.animate([{height:node.offsetHeight+'px',opacity:1},{height:'0px',opacity:0,marginBottom:'0px',paddingTop:'0px',paddingBottom:'0px',transform:'translateX(-30px)'}],{duration:380,easing:'ease-in',fill:'forwards'}).finished;
  }

  /* data: Supabase when connected, otherwise a preview kept on this device */
  function api(path,opt){
    opt=opt||{};
    var h={apikey:C.key};
    if(C.key.indexOf('eyJ')===0)h.Authorization='Bearer '+C.key;
    if(opt.json){h['Content-Type']='application/json';opt.body=JSON.stringify(opt.json);}
    for(var k in opt.headers||{})h[k]=opt.headers[k];
    return fetch(base+path,{method:opt.method||'GET',headers:h,body:opt.body}).then(function(r){
      return r.text().then(function(t){var d=null;try{d=t?JSON.parse(t):null;}catch(e){}
        if(!r.ok)throw new Error((d&&(d.message||d.error_description||d.msg))||'Request failed');return d;});
    });
  }
  var local=function(){return get('localStorage','nx-preview')||{posts:[],comments:[],reviews:[]};};
  function save(d){if(!set('localStorage','nx-preview',d))throw new Error('This browser is out of space. Connect the database to add more.');}
  var uid=function(){return (crypto.randomUUID?crypto.randomUUID():'10000000-1000-4000-8000-100000000000'.replace(/[018]/g,function(c){return (c^Math.random()*16>>c/4).toString(16);}));};
  function add(table,row){
    if(live)return api('/rest/v1/'+table,{method:'POST',json:row,headers:{Prefer:'return=minimal'}});
    return Promise.resolve().then(function(){var d=local();row.id=uid();row.created_at=new Date().toISOString();d[table].push(row);save(d);});
  }
  function load(){
    var p=live?Promise.all(['posts?select=*&order=position.desc','comments?select=*&order=created_at.asc','reviews?select=*&order=created_at.desc'].map(function(q){return api('/rest/v1/'+q);}))
      .then(function(r){return {posts:r[0],comments:r[1],reviews:r[2]};}):Promise.resolve(local());
    return p.then(function(d){
      loadFailed=false;
      posts=d.posts.sort(function(a,b){return b.position-a.position;});comments=d.comments;
      reviews=d.reviews.sort(function(a,b){return b.created_at<a.created_at?-1:1;});render();
    }).catch(function(e){loadFailed=true;render();toast('Could not load posts: '+e.message);});
  }
  /* rendering */
  var avatar=function(name){
    var h=2166136261,k=String(name||'?').trim().toLowerCase(),i;
    for(i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),16777619)>>>0;
    function pick(a,n){return a[(h>>>n)%a.length];}
    var hair=pick(['#2b1b12','#111','#6b3f1d','#a8551f','#3d2b6b'],3);
    var av=el('span','nx-av');av.setAttribute('aria-hidden','true');
    av.innerHTML='<svg viewBox="0 0 40 40" width="100%" height="100%"><rect width="40" height="40" fill="'+pick(['#f0552e','#2f7d6d','#3b5bdb','#c2255c','#e8a317','#6741d9','#1c7ed6','#5c940d'],0)+'"/>'
      +'<circle cx="20" cy="23" r="12" fill="'+pick(['#f5cba7','#d9a066','#a86b43','#7a4a2b','#5a3520'],6)+'"/>'
      +'<path fill="'+hair+'" d="'+pick(['M8 21C7 6 33 6 32 21 27 14 13 14 8 21Z','M7 27C4 3 36 3 33 27L29 16Q20 12 11 16Z','M9 18Q11 7 22 8T32 18Q24 17 20 13 17 18 9 18Z','M8 20a5 5 0 0 1 3-8 6 6 0 0 1 9-4 6 6 0 0 1 9 4 5 5 0 0 1 3 8Q20 11 8 20Z'],9)+'"/>'
      +'<circle cx="15.500" cy="22" r="1.600" fill="#111"/><circle cx="24.500" cy="22" r="1.600" fill="#111"/>'
      +'<path fill="none" stroke="#111" stroke-width="1.500" stroke-linecap="round" d="'+pick(['M15 28Q20 32 25 28','M16 29H24','M15 27Q20 35 25 27Z'],12)+'"/></svg>';
    return av;};
  var day=function(d){return new Date(d).toLocaleDateString('en-NG',{day:'numeric',month:'short',year:'numeric'});};
  var ICON={like:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z"/>',com:'<path d="M21 12a9 9 0 0 1-13 8l-5 1 1.500-4.500A9 9 0 1 1 21 12Z"/>',share:'<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"/>'};
  function act(icon,label){var b=btn('nx-act');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+ICON[icon]+'</svg>';b.appendChild(el('span','',label));return b;}
  function card(p){
    var a=el('article','nx-card');a.id='post-'+p.id;a.tabIndex=-1;
    var head=el('div','nx-head'),who=el('div');who.appendChild(el('b','','Nexoryn Tech'));who.appendChild(el('small','',day(p.created_at)));
    var me=el('span','nx-av nx-face');head.appendChild(me);head.appendChild(who);a.appendChild(head);
    if(p.image){var img=el('img');img.src=p.image;img.alt=p.alt||p.title;img.loading='lazy';a.appendChild(img);}
    var mine=comments.filter(function(c){return c.post_id===p.id;});
    var liked=(get('localStorage','nx-liked')||[]).indexOf(p.id)>-1;
    var acts=el('div','nx-acts'),like=act('like',''),n=like.lastChild;
    like.setAttribute('aria-pressed',liked);like.setAttribute('aria-label','Like');odo(n,p.likes||0);
    like.onclick=function(){toggleLike(p,like,n);};
    var panel=el('div');panel.hidden=true;panel.id='c-'+p.id;
    var cb=act('com',String(mine.length));cb.setAttribute('aria-label',mine.length+' comments');cb.setAttribute('aria-expanded','false');cb.setAttribute('aria-controls',panel.id);
    cb.onclick=function(){panel.hidden=!panel.hidden;cb.setAttribute('aria-expanded',!panel.hidden);};
    var sh=act('share','Share');sh.onclick=function(){share(p);};
    acts.appendChild(like);acts.appendChild(cb);acts.appendChild(sh);
    if(mine.length){ // avatar fan-out
      var names=mine.map(function(c){return c.name;}).filter(function(v,i,s){return s.indexOf(v)===i;}).slice(0,5);
      var fan=btn('nx-fan',null,function(){fan.classList.toggle('open');});fan.setAttribute('aria-label','Comments from '+names.join(', '));
      names.forEach(function(x){var av=avatar(x);av.title=x;fan.appendChild(av);});acts.appendChild(fan);
    }
    a.appendChild(acts);
    var body=el('div','nx-body');body.appendChild(el('h3','',p.title));body.firstChild.style.marginTop='4px';
    if(p.body)body.appendChild(el('p','',p.body));
    var ul=el('ul','nx-comments');
    mine.forEach(function(c){
      var li=el('li'),t=el('span','nx-t');li.dataset.id=c.id;li.appendChild(avatar(c.name));t.appendChild(el('b','',c.name+' '));t.appendChild(document.createTextNode(c.body));li.appendChild(t);
      ul.appendChild(li);
    });
    panel.appendChild(ul);
    if(live){
      var f=el('form','nx-form');
      f.innerHTML='<label>Your name<input name="name" maxlength="50" required></label><label>Comment<input name="body" maxlength="500" required></label><button type="submit" class="nx-btn main">Post comment</button>';
      f.elements.name.value=(prefs()&&get('localStorage','nx-name'))||'';
      f.onsubmit=function(e){e.preventDefault();
        var name=f.elements.name.value.trim(),text=f.elements.body.value.trim();if(!name||!text)return toast('Enter your name and comment.');
        busy(f,add('comments',{post_id:p.id,name:name,body:text}).then(function(){
          if(prefs())set('localStorage','nx-name',name);toast('Comment posted',true);
          return load().then(function(){var pn=$('c-'+p.id);if(pn){pn.hidden=false;pn.parentNode.parentNode.querySelector('[aria-controls]').setAttribute('aria-expanded','true');}});
        }));
      };
      panel.appendChild(f);
    } else panel.appendChild(el('p','note','Comments open soon.'));
    body.appendChild(panel);a.appendChild(body);return a;
  }
  function toggleLike(p,b,n){
    if(!live)return toast('Likes open soon.');
    var liked=get('localStorage','nx-liked')||[],on=liked.indexOf(p.id)<0,vid=get('localStorage','nx-visitor')||uid();
    set('localStorage','nx-visitor',vid);b.disabled=true;
    api('/rest/v1/rpc/set_like',{method:'POST',json:{p_post:p.id,p_visitor:vid,p_on:on}})
    .then(function(count){
      p.likes=count;liked=liked.filter(function(x){return x!==p.id;});if(on)liked.push(p.id);set('localStorage','nx-liked',liked);
      b.setAttribute('aria-pressed',on);odo(n,count);
    }).catch(function(e){toast(e.message);}).then(function(){b.disabled=false;});
  }
  function share(p){
    var url=location.href.split('#')[0].split('?')[0]+'#post-'+p.id;
    if(navigator.share)navigator.share({title:p.title+' | Nexoryn Tech',url:url}).catch(function(){});
    else if(navigator.clipboard)navigator.clipboard.writeText(url).then(function(){toast('Link copied',true);},function(){prompt('Copy this link',url);});
    else prompt('Copy this link',url);
  }
  function empty(text){return el('p','nx-empty',text);}
  function render(){
    var feed=$('nx-feed');feed.textContent='';
    if(!posts.length)feed.appendChild(empty(loadFailed?'Posts could not load. Please refresh.':'New work is coming soon.'));
    posts.forEach(function(p){feed.appendChild(card(p));});
    carousel();showReviews();
  }
  function showReviews(){
    var n=reviews.length,avg=n?reviews.reduce(function(s,r){return s+r.rating;},0)/n:0;
    odo($('nx-avg'),avg.toFixed(1));
    $('nx-avgstars').textContent='★★★★★'.slice(0,Math.round(avg))+'☆☆☆☆☆'.slice(Math.round(avg));
    $('nx-count').textContent=n?'Based on '+n+' review'+(n>1?'s':''):'No reviews yet';
    var box=$('nx-reviews');box.textContent='';
    reviews.forEach(function(r,i){
      var a=el('article','nx-card'),h=el('div','nx-head'),who=el('div');a.hidden=i>=5;a.dataset.id=r.id;
      who.appendChild(el('b','',r.name));who.appendChild(el('small','',day(r.created_at)));
      var st=el('span','nx-gold','★★★★★'.slice(0,r.rating));st.setAttribute('role','img');st.setAttribute('aria-label',r.rating+' out of 5 stars');who.appendChild(st);
      h.appendChild(avatar(r.name));h.appendChild(who);a.appendChild(h);
      var b=el('div','nx-body');b.appendChild(el('p','',r.body));
      a.appendChild(b);box.appendChild(a);
    });
    if(n>5)box.appendChild(btn('nx-btn','Show all reviews',function(){box.querySelectorAll('article').forEach(function(a){a.hidden=false;});this.remove();}));
    $('nx-review').hidden=!live;$('nx-review-closed').hidden=live;
  }
  /* carousel depth */
  function carousel(){
    var host=$('nx-car'),list=posts.slice(0,6);host.textContent='';
    if(!list.length){host.appendChild(empty('New work is coming soon.'));return;}
    var car=el('div','nx-car'),nav=el('div','nx-center');carAt=Math.min(carAt,list.length-1);
    var slides=list.map(function(p,i){
      var s=btn('nx-slide',null,function(){if(Math.abs(startX-endX)>40)return;if(i===carAt)location.hash='#post-'+p.id;else go(i);});
      s.setAttribute('aria-label',p.title);
      if(p.image){var im=el('img');im.src=p.image;im.alt=p.alt||p.title;s.appendChild(im);}
      s.appendChild(el('b','',p.title));car.appendChild(s);return s;
    });
    function go(i){
      carAt=(i+list.length)%list.length;
      slides.forEach(function(s,n){var d=n-carAt,a=Math.abs(d);
        s.style.transform='translateX('+d*46+'%) translateZ('+(-a*170)+'px) rotateY('+(-Math.sign(d)*24)+'deg)';
        s.style.opacity=a>2?0:1-a*.2;s.style.filter=a?'brightness(.7)':'none';s.style.zIndex=10-a;
        s.style.pointerEvents=a>2?'none':'';s.tabIndex=d?-1:0;s.setAttribute('aria-hidden',d!==0);});
    }
    var startX=0,endX=0;
    car.onpointerdown=function(e){startX=endX=e.clientX;};
    car.onpointerup=function(e){endX=e.clientX;if(Math.abs(endX-startX)>40)go(carAt+(endX<startX?1:-1));};
    car.onkeydown=function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(carAt+(e.key==='ArrowRight'?1:-1));slides[carAt].focus();}};
    var prev=btn('nx-btn','‹ Previous',function(){go(carAt-1);}),next=btn('nx-btn','Next ›',function(){go(carAt+1);});
    var all=el('a','nx-btn main','See all work');all.href='#blog';all.style.textDecoration='none';
    nav.appendChild(prev);nav.appendChild(all);nav.appendChild(next);
    host.appendChild(car);host.appendChild(nav);go(carAt);
  }
  $('nx-review').onsubmit=function(e){
    e.preventDefault();var f=e.target,r=+f.elements.rating.value,name=f.elements.name.value.trim(),text=f.elements.body.value.trim();
    if(!r||!name||!text)return toast('Choose a rating and fill in your name and review.');
    busy(f,add('reviews',{name:name,rating:r,body:text}).then(function(){f.reset();toast('Thank you for your review!',true);return load();}));
  };

  /* welcome screen: shows each time the site opens, then a cursor drags it away from the right edge */
  var dlg=$('nx-login');
  function seen(){set('sessionStorage','nx-session',{role:'guest'});}
  function welcome(){
    var ring=dlg.querySelector('.nf-ring'),done=false;
    function close(){if(done)return;done=true;seen();if(dlg.open)dlg.close();}
    dlg.addEventListener('close',function(){done=true;seen();});
    dlg.showModal();
    ring.getBoundingClientRect();
    ring.style.setProperty('--o',1);ring.style.setProperty('--p',100);
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){setTimeout(close,2000);return;}
    setTimeout(function(){dlg.classList.add('cur-in');},1100);
    setTimeout(function(){dlg.classList.add('cur-press');},1600);
    setTimeout(function(){dlg.classList.add('drag');},1800);
    setTimeout(close,2650);
  }
  /* cookie consent */
  var bar=$('nx-consent');
  function consent(v){set('localStorage','nx-consent',v);bar.hidden=true;
    if(v==='all'){set('localStorage','theme',null);try{localStorage.setItem('theme',document.documentElement.getAttribute('data-theme'));}catch(e){}}
    else{try{localStorage.removeItem('theme');localStorage.removeItem('nx-name');}catch(e){}}
    document.dispatchEvent(new Event('nx-consent'));}
  document.addEventListener('click',function(e){
    var c=e.target.closest('[data-consent]');if(c)consent(c.dataset.consent);
    if(e.target.closest('[data-consent-open]')){bar.hidden=false;bar.querySelector('button').focus();}
  });
  bar.hidden=!!get('localStorage','nx-consent');

  /* pages */
  function route(){
    var h=location.hash,post=h.indexOf('#post-')===0,page=post?'blog':h.slice(1),on=false;
    document.querySelectorAll('.nx-page').forEach(function(s){var me=s.id===page;s.classList.toggle('on',me);on=on||me;});
    document.body.classList.toggle('view-page',on);
    if(!on)return;
    document.body.classList.remove('view-calc','view-tool');
    document.title={blog:'Our Work',privacy:'Privacy Policy',terms:'Terms & Conditions',cookies:'Cookie Policy'}[page]+' | Nexoryn Tech';
    document.querySelectorAll('header nav a.link').forEach(function(l){l.classList.toggle('active',l.getAttribute('href')==='#'+page);});
    scrollTo({top:0,behavior:'instant'});
    if(page==='blog'){
      if(post){var t=$(h.slice(1));if(t){t.scrollIntoView({behavior:'instant',block:'start'});t.focus({preventScroll:true});}}
    }
  }
  addEventListener('hashchange',route);
  /* stay fresh without closing the app */
  function typing(){
    var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return true;
    return [].some.call(document.querySelectorAll('textarea,input:not([type]),input[type=text],input[type=file]'),function(i){return i.value&&i.offsetParent&&!i.closest('#nx-login');});
  }
  var stamp=null,stale=false,busyCheck=false,lastData=Date.now();
  function newVersion(){
    if(!/^https?:$/.test(location.protocol)||busyCheck)return;busyCheck=true;
    fetch(location.pathname+location.search,{method:'HEAD',cache:'no-store'}).then(function(r){
      var v=r.ok&&(r.headers.get('etag')||r.headers.get('last-modified'));
      if(!v)return;if(stamp&&stamp!==v)stale=true;stamp=v;
      if(stale&&!typing()&&!dlg.open&&Date.now()-(get('sessionStorage','nx-reloaded')||0)>300000){set('sessionStorage','nx-reloaded',Date.now());location.reload();}
    }).catch(function(){}).then(function(){busyCheck=false;});
  }
  function refresh(){
    if(document.hidden)return;newVersion();
    if(Date.now()-lastData>15000&&!typing()){lastData=Date.now();load();}
  }
  addEventListener('online',function(){if(!typing())load();});
  /* installed app: pull down from the top to refresh */
  if(matchMedia('(display-mode: standalone)').matches||navigator.standalone){
    var y0=null;
    addEventListener('touchstart',function(e){y0=scrollY<=0&&!document.querySelector('dialog[open]')&&e.touches.length===1?e.touches[0].clientY:null;},{passive:true});
    addEventListener('touchend',function(e){if(y0!==null&&scrollY<=0&&e.changedTouches[0].clientY-y0>160&&!typing())location.reload();y0=null;},{passive:true});
  }
  render();route();
  welcome();
  load().then(function(){if(location.hash.indexOf('#post-')===0)route();});
})();
</script>
<script>
(function(){
  var b=document.getElementById('about-btn'),m=document.getElementById('about-more');
  b.addEventListener('click',function(){
    var open=m.hidden; m.hidden=!open;
    b.setAttribute('aria-expanded',open); b.textContent=open?'Show less':'See more about us';
    if(!open) document.getElementById('about').scrollIntoView();
  });
})();
</script>
<!-- NEXORYN OWNER LOGIN: paste this whole block just above </body> -->
<style>
#nx-acct{width:46px;height:46px;flex:none;border-radius:50%;border:1.5px solid var(--line);background:var(--card);color:var(--ink);display:grid;place-items:center;cursor:pointer;font:800 1rem var(--head)}
.nx-av{overflow:hidden}
#nx-acct{padding:0}
.nx-anon{width:90px;height:90px;justify-self:center;display:grid;place-items:center;border:1.5px solid var(--line);border-radius:50%}
#nx-menu>.nx-face{width:96px;height:96px;justify-self:center;border-radius:50%}
#nx-menu[hidden],#nx-make[hidden]{display:none}
#nx-make{display:block;margin:16px auto}
#nx-feed .nx-comments li>.nx-av{width:32px;height:32px}
.nx-comments .nx-t{flex:1;min-width:0}
.nx-replyform{flex-basis:100%;width:100%}
.nx-tools{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.nx-tools[hidden]{display:none}
.sk{display:block;border-radius:8px;background:linear-gradient(90deg,var(--line) 30%,var(--tint) 50%,var(--line) 70%) 0 0/300% 100%;animation:sk 1.4s linear infinite}
.sk-card{padding:18px;display:grid;gap:12px;margin-bottom:16px}
.sk-line{height:14px}.sk-img{aspect-ratio:4/3}.sk-num{height:20px;width:36px;margin:0 auto 4px;display:block}.sk-tile{aspect-ratio:1}
#nx-pavg .sk{display:inline-block;width:100px}
@keyframes sk{from{background-position:100% 0}to{background-position:0 0}}
@media (prefers-reduced-motion:reduce){.sk{animation:none}}
#nx-admin #nx-menu{max-width:640px;margin:0 auto;width:100%;text-align:center}
#nx-admin #nx-menu[hidden]{display:none}
.nx-top{display:flex;justify-content:space-between;align-items:center;width:100%}
#nx-menu .nx-top .nx-btn{display:inline-flex;align-items:center;gap:6px;width:auto;margin:0}
.nx-pair{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%}
#nx-menu>.nx-face{width:130px;height:130px;align-self:center;border:3px solid var(--brand)}
#nx-menu .nx-role,#nx-menu .nx-rating{margin:0;text-align:center}
#nx-menu .nx-gold{font-size:1.5rem}
.nx-stats{display:grid;grid-template-columns:repeat(4,1fr);list-style:none;margin:6px 0;padding:12px 0;border-block:1px solid var(--line);font-size:.8rem}
.nx-stats b{display:block;font-size:1.3rem}
#nx-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
#nx-grid a{aspect-ratio:1;overflow:hidden;background:var(--tint);display:grid;place-items:center;font-size:.8rem;color:inherit}
#nx-grid img{width:100%;height:100%;object-fit:cover}
#nx-acct.on{border:2.5px solid var(--brand)}
#nx-admin.nx-dlg{position:fixed;inset:0;margin:0;width:100%;max-width:100%;height:100%;height:100dvh;max-height:100%;border:0;border-radius:0;padding:24px;overflow:auto}
#nx-admin[open]{display:flex;flex-direction:column}
#nx-admin .nx-form{width:100%;max-width:440px;margin:auto}
#nx-admin h3{text-align:center;margin:0}
#nx-in>.nx-face{width:110px;height:110px;justify-self:center;border-radius:50%}
.nx-reply{display:flex;gap:10px;align-items:flex-start}
.nx-reply[hidden]{display:none}
.nx-reply>.nx-face{width:34px;height:34px;flex:none;border-radius:50%}
#nx-admin .nx-form input,#nx-admin .nx-form textarea{border-color:var(--line)}
.nx-reply{margin:8px 0 0;padding:8px 12px;border-left:3px solid var(--brand);background:var(--tint);border-radius:8px;flex-basis:100%;white-space:pre-line}
#nx-feed .nx-comments li{flex-wrap:wrap;justify-content:flex-start}
@media (max-width:1400px){header .install.show{display:none}}
@media (max-width:480px){#nx-acct{width:40px;height:40px}}
</style>
<dialog class="nx-dlg" id="nx-admin" aria-label="Nexoryn Tech account">
  <form class="nx-form" id="nx-in">
    <span class="nx-anon"><svg viewBox="0 0 24 24" width="55%" height="55%" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg></span>
    <h3>Nexoryn Tech login</h3>
    <label>Nexoryn Tech ID<input name="id" autocomplete="username" required></label>
    <label>Password<input name="pw" type="password" autocomplete="current-password" required></label>
    <p class="note" role="alert"></p>
    <button class="nx-btn main">Log in</button><button type="button" class="nx-btn" data-x>Close</button>
  </form>
  <div class="nx-form" id="nx-menu" hidden>
    <div class="nx-top"><button type="button" class="nx-btn" id="nx-push" aria-label="Enable notifications"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 22h4"/></svg><span>Off</span></button><button type="button" class="nx-btn" data-x id="nx-exit">✕ Exit</button></div>
    <span class="nx-face" role="img" aria-label="Nexoryn Tech"></span>
    <h3>Nexoryn Tech</h3>
    <p class="nx-role">Admin</p>
    <p class="nx-rating"><span class="nx-gold" id="nx-pstars"></span> <span id="nx-pavg"></span></p>
    <ul class="nx-stats"><li><b id="nx-sp">–</b>Posts</li><li><b id="nx-sl">–</b>Likes</li><li><b id="nx-sc">–</b>Comments</li><li><b id="nx-sr">–</b>Reviews</li></ul>
    <div class="nx-pair"><button type="button" class="nx-btn main" id="nx-upload">Upload a post</button><button type="button" class="nx-btn" data-go="reviews">Reviews</button></div>
    <p class="note" id="nx-push-note" role="status"></p>
    <div id="nx-grid"></div>
    <button type="button" class="nx-btn danger" id="nx-out">Log out</button>
  </div>
  <form class="nx-form" id="nx-new" hidden>
    <h3>New blog post</h3>
    <label>Title<input name="title" maxlength="120" required></label>
    <label>Text<textarea name="body" maxlength="3000"></textarea></label>
    <label>Picture (optional)<input name="pic" type="file" accept="image/*"></label>
    <p class="note" role="alert"></p>
    <button class="nx-btn main">Publish post</button><button type="button" class="nx-btn" data-x>Close</button>
  </form>
</dialog>
<script>
// the page calls busy() but never defines it, which stops comments and reviews posting
window.busy = window.busy || function (f, p) {
  var b = f.querySelector('[type=submit],button'); b.disabled = true;
  p.catch(function (e) { alert(e.message); }).then(function () { b.disabled = false; });
};
(function () {
  var C = window.NX_CONFIG, base = C.url.replace(/\/+$/, ''), KEY = 'nx-owner';
  var $ = function (id) { return document.getElementById(id); };
  var data = { comments: [], reviews: [] };
  // profile picture: the About photo, cropped to the face
  var photo = document.querySelector('.about .photo img'), css = document.createElement('style');
  if (photo) css.textContent = '.nx-face{background:#fff url("' + photo.src + '") 52% 53%/173% no-repeat!important;color:transparent!important}';
  document.head.appendChild(css);
  function session() {
    try { var s = JSON.parse(sessionStorage.getItem(KEY)); return s && s.exp > Date.now() ? s : null; } catch (e) { return null; }
  }
  function call(path, o) {
    o = o || {}; var s = session(), h = { apikey: C.key };
    if (s) h.Authorization = 'Bearer ' + s.token;
    if (o.json) { h['Content-Type'] = 'application/json'; o.body = JSON.stringify(o.json); }
    for (var k in o.headers || {}) h[k] = o.headers[k];
    return fetch(base + path, { method: o.method || 'GET', headers: h, body: o.body }).then(function (r) {
      return r.json().catch(function () { return null; }).then(function (d) {
        if (!r.ok) throw new Error((d && (d.message || d.msg || d.error_description)) || 'Request failed');
        return d;
      });
    });
  }

  var btn = document.createElement('button');
  btn.id = 'nx-acct'; btn.type = 'button';
  var menu = document.querySelector('.menu-btn'); menu.parentNode.insertBefore(btn, menu);
  var dlg = $('nx-admin'), inF = $('nx-in'), newF = $('nx-new');
  var make = document.createElement('button');
  make.type = 'button'; make.className = 'nx-btn main'; make.id = 'nx-make'; make.textContent = 'Create post';
  $('nx-feed').parentNode.insertBefore(make, $('nx-feed'));
  make.onclick = function () { paint(); $('nx-menu').hidden = true; newF.hidden = false; dlg.showModal(); };
  dlg.addEventListener('click', function (e) {
    var to = e.target.getAttribute('data-go'); if (!to) return;
    dlg.close(); location.hash = '#' + to;
    setTimeout(function () { (to === 'blog' ? make : $('reviews')).scrollIntoView({ block: 'start' }); }, 80);
  });
  function profile() {
    ['nx-sp', 'nx-sl', 'nx-sc', 'nx-sr', 'nx-pavg'].forEach(function (id) { $(id).innerHTML = '<i class="sk sk-num"></i>'; });
    $('nx-grid').innerHTML = new Array(7).join('<i class="sk sk-tile"></i>');
    $('nx-upload').onclick = function () { $('nx-menu').hidden = true; newF.hidden = false; };
    Promise.all([
      call('/rest/v1/posts?select=id,title,image,likes&order=position.desc'),
      call('/rest/v1/comments?select=id'),
      call('/rest/v1/reviews?select=rating')
    ]).then(function (r) {
      var posts = r[0], n = r[2].length, avg = n ? r[2].reduce(function (t, x) { return t + x.rating; }, 0) / n : 0;
      $('nx-sp').textContent = posts.length;
      $('nx-sl').textContent = posts.reduce(function (t, x) { return t + (x.likes || 0); }, 0);
      $('nx-sc').textContent = r[1].length; $('nx-sr').textContent = n;
      $('nx-pstars').textContent = '★★★★★'.slice(0, Math.round(avg)) + '☆☆☆☆☆'.slice(Math.round(avg));
      $('nx-pavg').textContent = n ? avg.toFixed(1) + ' out of 5' : 'No reviews yet';
      var grid = $('nx-grid'); grid.textContent = '';
      posts.forEach(function (x) {
        var a = document.createElement('a'); a.href = '#post-' + x.id; a.setAttribute('aria-label', x.title);
        a.onclick = function () { dlg.close(); };
        if (x.image) { var i = document.createElement('img'); i.src = x.image; i.alt = x.title; i.loading = 'lazy'; a.appendChild(i); }
        else a.textContent = x.title;
        grid.appendChild(a);
      });
    }).catch(function () { ['nx-sp', 'nx-sl', 'nx-sc', 'nx-sr'].forEach(function (id) { $(id).textContent = '–'; }); $('nx-grid').textContent = ''; $('nx-pavg').textContent = 'Could not load your status. Log in again.'; });
  }
  function paint() {
    var on = !!session();
    if (on) profile();
    btn.className = on ? 'nx-face on' : '';
    btn.innerHTML = on ? '' : '<svg viewBox="0 0 24 24" width="55%" height="55%" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>';
    btn.setAttribute('aria-label', on ? 'Nexoryn Tech account' : 'Log in');
    inF.hidden = on; $('nx-menu').hidden = !on; newF.hidden = true;
    make.hidden = !on;
  }
  btn.onclick = function () { paint(); dlg.showModal(); };
  dlg.addEventListener('click', function (e) { if (e.target.hasAttribute('data-x')) dlg.close(); });
  $('nx-out').onclick = function () { sessionStorage.removeItem(KEY); location.reload(); };

  inF.onsubmit = function (e) {
    e.preventDefault();
    var id = inF.elements.id.value.trim(), note = inF.querySelector('.note');
    if (id.toUpperCase() !== C.adminId.toUpperCase() && id.toLowerCase() !== C.adminEmail.toLowerCase()) {
      note.textContent = 'That is not the Nexoryn Tech ID.'; return;
    }
    note.textContent = 'Checking…';
    call('/auth/v1/token?grant_type=password', { method: 'POST', json: { email: C.adminEmail, password: inF.elements.pw.value } })
      .then(function (d) {
        sessionStorage.setItem(KEY, JSON.stringify({ token: d.access_token, exp: Date.now() + d.expires_in * 1000 }));
        inF.reset(); note.textContent = ''; paint(); redraw();
      }).catch(function (err) { note.textContent = err.message; });
  };

  newF.onsubmit = function (e) {
    e.preventDefault();
    var f = newF.elements, note = newF.querySelector('.note'), pic = f.pic.files[0];
    if (!session()) { paint(); return; }
    note.textContent = 'Publishing…';
    var upload = Promise.resolve(null);
    if (pic) {
      var name = Date.now() + '.' + (pic.type.split('/')[1] || 'jpg');
      upload = call('/storage/v1/object/work/' + name, { method: 'POST', body: pic, headers: { 'Content-Type': pic.type } })
        .then(function () { return base + '/storage/v1/object/public/work/' + name; });
    }
    upload.then(function (url) {
      var title = f.title.value.trim();
      return call('/rest/v1/posts', { method: 'POST', json: { title: title, body: f.body.value.trim(), image: url, alt: title, position: Date.now() } });
    }).then(function () { location.hash = '#blog'; location.reload(); })
      .catch(function (err) { note.textContent = 'Not published: ' + err.message; });
  };

  // show replies to everyone, and Reply buttons to the owner
  function decorate(host, table, item) {
    if (host.dataset.nx) return; host.dataset.nx = 1;
    var box = document.createElement('div'); box.className = 'nx-reply';
    function show() {
      var face = document.createElement('span'), text = document.createElement('span'), name = document.createElement('b');
      face.className = 'nx-face'; name.textContent = 'Nexoryn Tech ';
      text.appendChild(name); text.appendChild(document.createTextNode(item.reply || ''));
      box.textContent = ''; box.appendChild(face); box.appendChild(text); box.hidden = !item.reply;
    }
    show(); host.appendChild(box);
    if (!session()) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'nx-btn'; b.textContent = 'Reply';
    b.onclick = function () {
      var f = document.createElement('form'); f.className = 'nx-form nx-replyform';
      f.innerHTML = '<label>Your reply<textarea name="reply" maxlength="500"></textarea></label><button type="submit" class="nx-btn main">Post reply</button><button type="button" class="nx-btn">Cancel</button>';
      var t = f.elements.reply; t.value = item.reply || '';
      function done() { f.remove(); b.hidden = false; }
      f.lastChild.onclick = done;
      f.onsubmit = function (e) {
        e.preventDefault(); var text = t.value.trim();
        busy(f, call('/rest/v1/' + table + '?id=eq.' + item.id, { method: 'PATCH', json: { reply: text || null }, headers: { Prefer: 'return=representation' } })
          .then(function (rows) {
            if (!rows || !rows.length) throw new Error('Reply not saved. Log in again, and check the database setup.');
            item.reply = text; show(); done();
          }));
      };
      b.hidden = true; host.appendChild(f); t.focus();
    };
    host.appendChild(b);
  }
  // owner tools: edit or delete a post, delete a review
  function change(method, table, id, json) {
    return call('/rest/v1/' + table + '?id=eq.' + id, { method: method, json: json, headers: { Prefer: 'return=representation' } })
      .then(function (rows) { if (!rows || !rows.length) throw new Error('Not saved. Log in again.'); location.reload(); })
      .catch(function (e) { alert(e.message); });
  }
  function button(label, kind, run) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'nx-btn' + kind; b.textContent = label; b.onclick = run; return b;
  }
  function editPost(card, id, tools) {
    var body = card.querySelector('.nx-body'), p = body.querySelector(':scope > p');
    var f = document.createElement('form'); f.className = 'nx-form';
    f.innerHTML = '<label>Title<input name="title" maxlength="120" required></label><label>Text<textarea name="body" maxlength="3000"></textarea></label><button type="submit" class="nx-btn main">Save changes</button>';
    f.elements.title.value = body.querySelector('h3').textContent; f.elements.body.value = p ? p.textContent : '';
    f.appendChild(button('Cancel', '', function () { f.remove(); tools.hidden = false; }));
    f.onsubmit = function (e) {
      e.preventDefault(); var t = f.elements.title.value.trim(); if (!t) return;
      change('PATCH', 'posts', id, { title: t, alt: t, body: f.elements.body.value.trim() });
    };
    tools.hidden = true; body.insertBefore(f, tools);
  }
  function tools() {
    if (!session()) return;
    document.querySelectorAll('#nx-feed article, #nx-reviews article').forEach(function (card) {
      if (card.querySelector('.nx-tools')) return;
      var box = document.createElement('div'); box.className = 'nx-tools';
      var post = card.id.indexOf('post-') === 0, id = post ? card.id.slice(5) : card.dataset.id;
      if (!id) return;
      if (post) box.appendChild(button('Edit post', '', function () { editPost(card, id, box); }));
      box.appendChild(button(post ? 'Delete post' : 'Delete review', ' danger', function () {
        if (confirm(post ? 'Delete this post with its comments and likes? This cannot be undone.' : 'Delete this review? This cannot be undone.'))
          change('DELETE', post ? 'posts' : 'reviews', id);
      }));
      card.querySelector('.nx-body').appendChild(box);
    });
  }
  function apply() {
    tools();
    data.comments.forEach(function (c) {
      var post = $('post-' + c.post_id); if (!post) return;
      var li = post.querySelector('.nx-comments li[data-id="' + c.id + '"]');
      if (li && session()) {
        var panel = $('c-' + c.post_id);
        if (!li.dataset.nx) { panel.hidden = false; post.querySelector('[aria-controls]').setAttribute('aria-expanded', 'true'); }
      }
      if (li) decorate(li, 'comments', c);
    });
    data.reviews.forEach(function (r) {
      var card = document.querySelector('#nx-reviews article[data-id="' + r.id + '"]');
      if (card) decorate(card.querySelector('.nx-body'), 'reviews', r);
    });
  }
  var watch = new MutationObserver(function () {
    watch.disconnect();
    fetchReplies();
  });
  function observe() { ['nx-feed', 'nx-reviews'].forEach(function (id) { watch.observe($(id), { childList: true }); }); }
  function fetchReplies() {
    return Promise.all([
      call('/rest/v1/comments?select=*&order=created_at.asc'),
      call('/rest/v1/reviews?select=*&order=created_at.desc')
    ]).then(function (r) { data.comments = r[0]; data.reviews = r[1]; apply(); })
      .catch(function () {}).then(observe);
  }
  function redraw() {
    document.querySelectorAll('#nx-feed [data-nx], #nx-reviews [data-nx]').forEach(function (h) {
      h.querySelectorAll(':scope > .nx-reply, :scope > .nx-replyform, :scope > button.nx-btn').forEach(function (x) { x.remove(); });
      delete h.dataset.nx;
    });
    apply();
  }
  paint(); fetchReplies();
})();
</script>
<script data-goatcounter="https://nexoryntech.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<!-- NEXORYN CHAT ASSISTANT: automated answers, edit the list in FAQ -->
<style>
#nxb-open{position:fixed;right:20px;bottom:90px;z-index:25;width:58px;height:58px;border:0;border-radius:50%;background:var(--brand);color:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.25)}
#nxb{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:1000;width:min(340px,calc(100% - 24px));height:min(440px,65vh);box-sizing:border-box;overflow:hidden;display:flex;flex-direction:column;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:18px;box-shadow:0 16px 50px rgba(0,0,0,.3)}
#nxb[hidden],#nxb-open[hidden]{display:none}
#nxb #nxb-x{min-height:44px;padding:10px 18px;font-weight:700}
#nxb header{position:static;display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid var(--line);background:none}
#nxb-log{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}
#nxb-log p{margin:0;padding:9px 13px;border-radius:14px;max-width:88%;white-space:pre-line;background:var(--tint);align-self:flex-start}
#nxb-log p.me{align-self:flex-end;background:var(--brand);color:#fff}
#nxb-log p a{display:block;margin-top:6px;font-weight:700;color:inherit;text-decoration:underline}
#nxb-chips{display:flex;gap:6px;overflow-x:auto;padding:8px 12px;flex:none}
#nxb-chips button{flex:none;border:1px solid var(--line);border-radius:999px;background:none;color:inherit;padding:7px 12px;font:inherit;font-size:.85rem;cursor:pointer}
#nxb form{display:flex;gap:8px;padding:0 12px 12px}
#nxb input{flex:1;min-width:0;border:1px solid var(--line);border-radius:10px;padding:10px;background:none;color:inherit;font:inherit;font-size:16px}
#nxb form button,#nxb-x{border:0;border-radius:10px;background:var(--brand);color:#fff;padding:8px 14px;font:inherit;cursor:pointer}
</style>
<button type="button" id="nxb-open" aria-label="Ask the chat bot"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 8V4.5M2 13v3M22 13v3M9.5 17h5"/><circle cx="12" cy="3.5" r="1.2"/><circle cx="9" cy="13" r="1.3" fill="currentColor"/><circle cx="15" cy="13" r="1.3" fill="currentColor"/></svg></button>
<div id="nxb" role="dialog" aria-label="Nexoryn Tech assistant" hidden>
  <header><b>Nexoryn assistant (automated)</b><button type="button" id="nxb-x" aria-label="Exit chat">✕ Exit</button></header>
  <div id="nxb-log" aria-live="polite"></div>
  <div id="nxb-chips"></div>
  <form><input aria-label="Your question" placeholder="Type your question" maxlength="200"><button>Send</button></form>
</div>
<script>
(function () {
  var WA = ['Chat on WhatsApp', 'https://wa.me/2347083113927'], CALC = ['Open the price calculator', '#calculator'];
  // each entry: keywords, answer, link
  var FAQ = [
    ['hello hi hey morning afternoon evening', 'Hello! Ask me about our services, prices or how to start a project.'],
    ['thank thanks', 'You are welcome!'],
    ['service services offer', 'We offer graphic design and branding, websites, UI/UX design and campus designs (Confirmation re-designs and FYB Face of the Week).', ['See services', '#services']],
    ['website websites web app ecommerce booking', 'We build landing pages, portfolios, blogs, business, school, church and NGO websites, booking sites, e-commerce and web apps.', CALC],
    ['graphic graphics flyer logo brand branding banner invitation menu', 'We design flyers, invitations, banners, social media designs, logos, brand identity, event branding, menus and business profiles under the Renzy Design name.', CALC],
    ['ui ux interface wireframe screen mobile', 'We do screen design, research, wireframes, and mobile and web app interfaces.', CALC],
    ['start order hire begin project work', '1. Pick a service in the calculator.\n2. Add extras and choose your revisions.\n3. Send the quote on WhatsApp or save it as a PDF.', WA],
    ['contact reach whatsapp phone number call email mail', 'WhatsApp: +234 708 311 3927\nEmail: macyetp@gmail.com', WA],
    ['where location located address based visit', 'Federal University Oye-Ekiti, Oye-Are Road, Oye, Nigeria.'],
    ['hour hours open opening close time', 'Monday to Saturday: 9:00 am to 10:00 pm.\nSunday: 9:00 am to 7:00 pm.', WA],
    ['revision revisions change changes correction', '1–2 minor revisions are included. 3–4 revisions cost ₦2,000 extra and unlimited revisions ₦4,000.', CALC],
    ['extra extras addon urgent source copywriting manipulation', 'Extras: photo manipulation ₦3,000, copywriting ₦1,500, editable source file ₦3,000, urgent delivery ₦3,000.', CALC],
    ['about who nexoryn company', 'Nexoryn Tech is a creative and digital technology brand. We started in 2020 as Spark Tech.', ['About us', '#about']],
    ['founder owner founded ceo adetayo', 'Nexoryn Tech was founded by Adetayo Olamide, who also founded Tech Spire Academy (TSA).', ['About us', '#about']],
    ['spark', 'Yes, Spark Tech was our original name. We renamed to Nexoryn Tech as the brand grew.'],
    ['renzy', 'Renzy Design is the design arm of Nexoryn Tech, behind our branding, logos, flyers and graphics.'],
    ['emdav studio', 'EMDAV Studio is a partnership owned by Nexoryn Tech and Pi Tech.'],
    ['academy tsa spire learn training class', 'Tech Spire Academy (TSA) was founded by our founder to empower people ready to dive into tech. Message us to ask about classes.', WA],
    ['portfolio gallery sample samples previous pinterest', 'You can browse our designs in the gallery and on our blog.', ['See the gallery', '#gallery']],
    ['review reviews rate rating feedback comment', 'You can leave a star rating and review, or comment on any blog post.', ['Go to reviews', '#reviews']],
    ['toolkit designscape size convert bleed resolution', 'The DesignScape Toolkit converts units, checks aspect ratio, adds bleed, tests resolution and loads common sizes.', ['See the toolkit', '#toolkit']]
  ];
  function naira(n) { return '₦' + n.toLocaleString('en-NG'); }
  function answer(q) {
    var words = q.toLowerCase().replace(/e-commerce/g, 'ecommerce').split(/[^a-z0-9]+/).filter(Boolean);
    var has = function (list) { return list.split(' ').filter(function (k) { return words.indexOf(k) > -1; }).length; };
    var P = window.NX_PRICING;
    if (P && has('price prices cost costs much fee charge charges amount pay')) {
      var found = P.designs.filter(function (d) {
        return d.name.toLowerCase().split(/[^a-z]+/).some(function (w) {
          return w.length > 1 && ' design website page per screen and or up to the of app screens '.indexOf(' ' + w + ' ') < 0 && words.indexOf(w) > -1;
        }) || (d.id === 'shop' && has('ecommerce shop store')) || (d.id === 'webapp' && has('dashboard'));
      });
      if (!found.length && has('website websites')) found = P.designs.filter(function (d) { return d.group === 'Websites'; });
      if (found.length) return ['Starting estimates:\n' + found.map(function (d) { return d.name + ': ' + naira(d.price); }).join('\n') + '\n\nQuality level and extras can change the total.', CALC];
      if (!has('revision revisions extra extras urgent source copywriting manipulation')) return ['Prices depend on the service. Flyers start at ₦7,000, logos at ₦12,000 and landing pages at ₦80,000. Ask "How much is a logo?" or use the calculator.', CALC];
    }
    var best = null, score = 0;
    FAQ.forEach(function (f) { var n = has(f[0]); if (n > score) { best = f; score = n; } });
    return best ? [best[1], best[2]] : ['I don’t have an answer for that yet. Please ask us directly on WhatsApp.', WA];
  }
  var box = document.getElementById('nxb'), open = document.getElementById('nxb-open'), log = document.getElementById('nxb-log'), form = box.querySelector('form'), input = form.querySelector('input');
  function say(text, me, link) {
    var p = document.createElement('p'); p.textContent = text; if (me) p.className = 'me';
    if (link) {
      var a = document.createElement('a'); a.textContent = link[0]; a.href = link[1];
      if (link[1].charAt(0) === '#') a.onclick = function () { show(false); }; else { a.target = '_blank'; a.rel = 'noopener'; }
      p.appendChild(a);
    }
    log.appendChild(p); log.scrollTop = log.scrollHeight;
  }
  function ask(q) { say(q, true); var r = answer(q); say(r[0], false, r[1]); }
  function show(on) { box.hidden = !on; open.hidden = on; if (on && !log.firstChild) say('Hi! I give automated answers about Nexoryn Tech. Tap a question or type your own.'); }
  ['What services do you offer?', 'How much is a logo?', 'How much is a website?', 'How do I start a project?', 'What are your opening hours?', 'How many revisions do I get?', 'Where are you located?', 'How can I contact you?'].forEach(function (q) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = function () { ask(q); };
    document.getElementById('nxb-chips').appendChild(b);
  });
  open.onclick = function () { show(true); };
  document.getElementById('nxb-x').onclick = function () { show(false); };
  form.onsubmit = function (e) { e.preventDefault(); var q = input.value.trim(); if (q) { ask(q); input.value = ''; } };
})();
</script>
<script>
// open or closed right now, by Nigerian time (UTC+1)
(function () {
  function paint() {
    var t = new Date(Date.now() + 3600000), h = t.getUTCHours();
    var open = h >= 9 && h < (t.getUTCDay() === 0 ? 19 : 22);
    document.querySelectorAll('[data-hours]').forEach(function (e) {
      e.textContent = open ? 'Open' : 'Closed';
      var dot = e.parentNode.querySelector('i');
      if (dot) { dot.style.background = open ? '#2fa35b' : '#c0392b'; dot.style.boxShadow = 'none'; }
    });
  }
  paint(); setInterval(paint, 30000);
})();
</script>
<script>
// phone notifications for the admin
(function () {
  var C = window.NX_CONFIG, btn = document.getElementById('nx-push'), note = document.getElementById('nx-push-note');
  var can = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  if (can) navigator.serviceWorker.register('sw.js').catch(function () {});
  function bytes(t) {
    var r = atob(t.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((t.length + 3) % 4));
    return Uint8Array.from(r, function (c) { return c.charCodeAt(0); });
  }
  // fail with a clear message instead of waiting forever
  function limit(p, msg) {
    return Promise.race([p, new Promise(function (_, no) { setTimeout(function () { no(new Error(msg)); }, 20000); })]);
  }
  function worker() {
    return navigator.serviceWorker.register('sw.js').catch(function (e) {
      throw new Error('Could not load sw.js. Check that it is on GitHub beside index.html. (' + e.message + ')');
    }).then(function () { return limit(navigator.serviceWorker.ready, 'sw.js did not start. Close the app fully, reopen it and try again.'); });
  }
  function mark(on) {
    btn.querySelector('span').textContent = on ? 'On' : 'Off';
    btn.classList.toggle('main', on);
    btn.setAttribute('aria-label', on ? 'Notifications are on' : 'Enable notifications');
  }
  // remember after a refresh: ask the phone whether it is already registered
  if (can && Notification.permission === 'granted') {
    navigator.serviceWorker.ready.then(function (r) { return r.pushManager.getSubscription(); }).then(function (sub) { mark(!!sub); }).catch(function () {});
  }
  btn.onclick = function () {
    if (!can) { note.textContent = 'On iPhone, first add this site to your Home Screen (Share, then Add to Home Screen), open it from that icon and try again.'; return; }
    var owner = JSON.parse(sessionStorage.getItem('nx-owner') || 'null');
    if (!owner || owner.exp < Date.now()) { note.textContent = 'Log out and log in again first.'; return; }
    var asked = Notification.requestPermission();
    btn.disabled = true; note.textContent = 'Setting up…';
    asked.then(function (p) {
      if (p !== 'granted') throw new Error('Notifications are blocked. Allow them in your phone settings.');
      return Promise.all([worker(), limit(fetch(C.url + '/functions/v1/notify').then(function (r) { return r.json(); }), 'No answer from the server. Check your internet and retry.')]);
    }).then(function (r) {
      note.textContent = 'Registering this phone…';
      return limit(r[0].pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(r[1].key) }), 'The phone did not finish registering. Restart the phone and try again.');
    }).then(function (sub) {
      return fetch(C.url + '/rest/v1/push_subs?on_conflict=endpoint', { method: 'POST',
        headers: { apikey: C.key, Authorization: 'Bearer ' + owner.token, 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates,return=minimal' },
        body: JSON.stringify({ endpoint: sub.endpoint, sub: sub.toJSON() }) });
    }).then(function (r) {
      if (!r.ok) throw new Error('Could not save this phone. Log in again and retry.');
      mark(true); note.textContent = 'Notifications are on for this phone.';
    }).catch(function (e) { note.textContent = e.message; }).then(function () { btn.disabled = false; });
  };
})();
</script>
<style>.hero .sub{white-space:nowrap;max-width:none;font-size:clamp(.78rem,3.9vw,1.15rem)}</style>

<style>
header .menu-btn,header #install,header #nx-acct{display:none!important}
#nx-dock{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom,0px));width:min(420px,calc(100% - 24px));height:64px;padding:6px;box-sizing:border-box;border-radius:999px;background:#17161a;display:flex;z-index:900;box-shadow:0 14px 30px -10px rgba(0,0,0,.5)}
#nx-dock button{position:relative;flex:1 1 0;min-width:0;border:0;background:none;color:#fff;display:flex;align-items:center;justify-content:center;gap:6px;padding:0;cursor:pointer;transition:flex-grow .45s,color .3s}
#nx-dock svg{width:23px;height:23px;flex:none}
#nx-dock em{font:700 .82rem var(--head);max-width:0;overflow:hidden;opacity:0;white-space:nowrap;transition:max-width .45s,opacity .3s}
#nx-dock button.on{flex-grow:2.2;color:#17161a}
#nx-dock .on em{max-width:70px;opacity:1}
#nx-dock .on svg{animation:hop .5s}
#nx-dock .pill2{position:absolute;top:6px;bottom:6px;left:calc(6px + (100% - 12px) * var(--i,0) / 6.2);width:calc((100% - 12px) * 2.2 / 6.2);background:#fff;border-radius:999px;transition:left .45s cubic-bezier(.3,1.4,.5,1)}
#nx-dock img{width:26px;height:26px;border-radius:50%}
@keyframes hop{40%{transform:translateY(-6px) scale(1.15)}}
body{padding-bottom:90px}
.wa{bottom:calc(90px + env(safe-area-inset-bottom,0px))!important}
#nxb-open{bottom:calc(160px + env(safe-area-inset-bottom,0px))!important}
.nx-consent{bottom:90px!important}
.theme::after{transition:transform .6s cubic-bezier(.3,1.7,.4,1),width .2s!important;animation:glow 2.4s ease-in-out infinite}
.theme .sun{animation:spin2 8s linear infinite}
.theme .moon{animation:rock 2.5s ease-in-out infinite}
@keyframes glow{50%{box-shadow:0 0 12px 3px rgba(255,170,80,.75)}}
@keyframes spin2{to{transform:rotate(360deg)}}
@keyframes rock{50%{transform:rotate(-25deg) scale(1.15)}}
#nx-login .lg{position:relative;overflow:hidden}
#nx-login .lg>:not(.nx-file){position:relative;z-index:1}
#nx-login .nf-about{white-space:nowrap;font-size:.95rem}
.nx-file{position:absolute;width:42px;height:52px;border-radius:6px 16px 6px 6px;background:var(--c);display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px;box-sizing:border-box;font-style:normal;opacity:.85;pointer-events:none;animation:drift 5s var(--d) ease-in-out infinite}
.nx-file::before{content:"";position:absolute;right:0;top:0;width:14px;height:14px;background:rgba(255,255,255,.55);border-radius:0 14px 0 6px}
.nx-file b{color:#fff;font:700 .65rem sans-serif}
@keyframes drift{0%,100%{transform:translateY(0) rotate(-8deg)}50%{transform:translateY(-18px) rotate(8deg)}}
@media (prefers-reduced-motion:reduce){.nx-file,.theme::after,.theme svg,#nx-dock svg{animation:none!important}}
</style>
<div id="nx-dock" role="navigation" aria-label="Quick menu"><span class="pill2"></span><button type="button" aria-label="Home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g fill="currentColor" opacity=".28" stroke="none"><path d="M5 10.5 12 4.5l7 6V20H5z"/></g><path d="M3 11l9-8 9 8M5 9.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9.5M10 21v-4a2 2 0 0 1 4 0v4"/></svg><em>Home</em></button><button type="button" aria-label="Services"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g fill="currentColor" opacity=".28" stroke="none"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></g><path d="M11 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 16v5M16.500 18.500h5"/></svg><em>Services</em></button><button type="button" aria-label="Posts"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g fill="currentColor" opacity=".28" stroke="none"><rect x="3" y="3" width="18" height="18" rx="5"/></g><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="8.500" cy="8.500" r="1.500"/><path d="M21 15l-5-5L5 21"/></svg><em>Posts</em></button><button type="button" aria-label="Prices"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g fill="currentColor" opacity=".28" stroke="none"><path d="M3 12V4h8l10 10-7 7z"/></g><path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9zM8 8h.01M11 14l4-4"/></svg><em>Prices</em></button><button type="button" aria-label="More"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g fill="currentColor" opacity=".28" stroke="none"><circle cx="17.500" cy="17.500" r="3.500"/></g><circle cx="6.500" cy="6.500" r="3.500"/><circle cx="17.500" cy="6.500" r="3.500"/><circle cx="6.500" cy="17.500" r="3.500"/><circle cx="17.500" cy="17.500" r="3.500"/></svg><em>More</em></button><button type="button" aria-label="Profile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g fill="currentColor" opacity=".28" stroke="none"><circle cx="12" cy="8" r="4.500"/><path d="M4 21c0-4 4-6.500 8-6.500s8 2.500 8 6.500z"/></g><circle cx="12" cy="8" r="4.500"/><path d="M4 21c0-4 4-6.500 8-6.500s8 2.500 8 6.500"/></svg><em>Profile</em></button></div>
<script>
(function () {
  var dock = document.getElementById('nx-dock'), all = dock.querySelectorAll('button'), pill = dock.firstChild;
  function pick(i) { pill.style.setProperty('--i', i); all.forEach(function (b, n) { b.classList.toggle('on', n === i); }); }
  function fromPage() { var h = location.hash; pick(h === '#services' ? 1 : h === '#blog' || h.indexOf('#post-') === 0 ? 2 : h === '#calculator' || h === '#sum' ? 3 : !h || h === '#top' ? 0 : 4); }
  all.forEach(function (b, i) {
    b.onclick = function (e) {
      e.stopPropagation(); pick(i);
      if (i === 4) { var sh = document.getElementById('nx-sheet'); sh.hidden = !sh.hidden; return; }
      if (i === 5) { var acct = document.getElementById('nx-acct'); if (acct) acct.click(); return; }
      location.hash = ['#top', '#services', '#blog', '#calculator'][i];
      if (i === 0) scrollTo({ top: 0, behavior: 'smooth' });
    };
  });
  addEventListener('hashchange', fromPage);
  var d = document.getElementById('nx-admin'); if (d) d.addEventListener('close', fromPage);
  fromPage();
})();
</script>
<style>
header nav{display:none!important}
.pg-off{display:none!important}
#nx-sheet{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(86px + env(safe-area-inset-bottom,0px));width:min(420px,calc(100% - 24px));box-sizing:border-box;z-index:950;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px;border-radius:22px;background:#17161a;box-shadow:0 14px 30px -10px rgba(0,0,0,.5);animation:rise .3s}
#nx-sheet[hidden]{display:none}
#nx-sheet a{color:#fff;text-decoration:none;text-align:center;padding:13px;border-radius:14px;background:rgba(255,255,255,.08);font:700 .9rem var(--head)}
@keyframes rise{from{opacity:0;translate:0 20px}}
#nx-login .lg{padding-bottom:120px}
#nx-login .nx-file{top:auto;bottom:calc(20px + var(--y));width:26px;height:32px;padding:0 0 4px;border:1px solid var(--brand);border-radius:4px 10px 4px 4px;background:none;color:var(--brand);font:700 .45rem sans-serif;display:flex;align-items:flex-end;justify-content:center;opacity:.45;animation:wave 3.2s var(--d) ease-in-out infinite}
.nx-file::before{display:none}
@keyframes wave{0%,100%{transform:translateY(9px) rotate(-6deg)}50%{transform:translateY(-9px) rotate(6deg)}}
@media (prefers-reduced-motion:reduce){#nx-login .nx-file{animation:none}}
</style>
<div id="nx-sheet" hidden><a href="#about">About</a><a href="#gallery">Gallery</a><a href="#reviews">Reviews</a><a href="#toolkit">Toolkit</a><a href="#faq">FAQ</a><a href="#contact">Contact</a><a href="https://wa.me/2347083113927">Start a project</a></div>
<script>
// each menu item opens its own page
(function () {
  var pages = { home: '.hero,.strip,#story,#latest', services: '#services,#pricing', blog: '#blog', calculator: '#calculator', toolkit: '#toolkit', about: '#about', gallery: '#gallery', reviews: '#reviews', faq: '#faq', contact: '#contact', privacy: '#privacy', terms: '#terms', cookies: '#cookies' };
  var sheet = document.getElementById('nx-sheet'), main = document.getElementById('main');
  function show() {
    var h = location.hash.slice(1), pg = h.indexOf('post-') === 0 ? 'blog' : h === 'sum' ? 'calculator' : h;
    if (!pages[pg]) {
      var el = pg && document.getElementById(pg);
      while (el && el.parentNode !== main) el = el.parentNode;
      pg = el && pages[el.id] ? el.id : 'home';
    }
    [].forEach.call(main.children, function (c) { c.classList.toggle('pg-off', !c.matches(pages[pg])); });
    var foot = document.querySelector('footer'); if (foot) foot.classList.toggle('pg-off', pg !== 'contact');
    sheet.hidden = true;
    if (h.indexOf('post-') !== 0 && h !== 'sum') setTimeout(function () { scrollTo({ top: 0, behavior: 'instant' }); }, 0);
  }
  addEventListener('hashchange', show);
  document.addEventListener('click', function (e) { if (!sheet.contains(e.target)) sheet.hidden = true; });
  show();
})();
</script>
<style>
#nx-dock{top:auto!important;height:70px;padding:5px;border-radius:999px;background:color-mix(in srgb,var(--card) 55%,transparent);border:1px solid color-mix(in srgb,var(--ink) 16%,transparent);-webkit-backdrop-filter:blur(18px) saturate(180%);backdrop-filter:blur(18px) saturate(180%);box-shadow:inset 0 1px 1px rgba(255,255,255,.5),0 14px 34px -10px rgba(0,0,0,.45)}
#nx-dock button,#nx-dock button.on{flex:1 1 0;flex-direction:column;gap:3px;color:var(--ink)}
#nx-dock button.on{color:#fff}
#nx-dock em,#nx-dock .on em{max-width:none;opacity:1;font-size:.66rem}
#nx-dock svg{width:21px;height:21px}
#nx-dock .pill2{top:4px;bottom:4px;left:calc(5px + (100% - 10px) * var(--i,0) / 6);width:calc((100% - 10px) / 6);background:linear-gradient(160deg,#ff9a4d,var(--brand));box-shadow:inset 0 2px 2px rgba(255,255,255,.55),0 6px 16px -4px var(--brand);transition:left .5s cubic-bezier(.3,1.5,.5,1);animation:liquid 4s ease-in-out infinite}
@keyframes liquid{0%,100%{border-radius:48% 52% 50% 50%/55% 55% 45% 45%}50%{border-radius:52% 48% 46% 54%/45% 48% 52% 55%}}
#nx-sheet{bottom:calc(92px + env(safe-area-inset-bottom,0px));background:color-mix(in srgb,var(--card) 70%,transparent);border:1px solid color-mix(in srgb,var(--ink) 16%,transparent);-webkit-backdrop-filter:blur(18px) saturate(180%);backdrop-filter:blur(18px) saturate(180%)}
#nx-sheet a{color:var(--ink);background:color-mix(in srgb,var(--ink) 7%,transparent)}
.wa{bottom:calc(96px + env(safe-area-inset-bottom,0px))!important}
#nxb-open{bottom:calc(166px + env(safe-area-inset-bottom,0px))!important}
@media (prefers-reduced-motion:reduce){#nx-dock .pill2{animation:none}}
</style>
<style>
/* compact sizes */
@media (max-width:820px){
html{font-size:15px}
.hero h1{font-size:clamp(1.9rem,8.5vw,2.4rem)!important}
main h2{font-size:clamp(1.35rem,6vw,1.8rem)!important}
.hero .btn{padding:11px 18px;font-size:.9rem}
header .logo{font-size:1.05rem}
}
#nx-dock{height:58px;width:min(370px,calc(100% - 28px));padding:4px}
#nx-dock svg{width:20px;height:20px}
#nx-dock button,#nx-dock button.on{gap:1px}
#nx-dock em,#nx-dock .on em{font-size:.6rem}
#nx-dock .pill2{left:calc(4px + (100% - 8px) * var(--i,0) / 6);width:calc((100% - 8px) / 6)}
#nx-sheet{bottom:calc(78px + env(safe-area-inset-bottom,0px));gap:6px;padding:9px}
#nx-sheet a{padding:10px;font-size:.82rem}
.wa,#nxb-open{width:46px!important;height:46px!important;right:16px!important}
.wa svg,#nxb-open svg{width:23px!important;height:23px!important}
.wa{bottom:calc(82px + env(safe-area-inset-bottom,0px))!important}
#nxb-open{bottom:calc(136px + env(safe-area-inset-bottom,0px))!important}
</style>
<style>
/* cinematic home */
main>.hero{position:relative;overflow:hidden;min-height:calc(100svh - 74px);display:flex;align-items:center;padding:40px 0 150px;background:radial-gradient(120% 80% at 50% 100%,#3a1506,#0b0706 70%);color:#fff6ef;text-align:center}
main>.hero::before{content:"";position:absolute;inset:-30%;background:radial-gradient(closest-side,rgba(240,90,30,.55),transparent) 20% 30%/55% 45% no-repeat,radial-gradient(closest-side,rgba(255,170,60,.35),transparent) 80% 70%/60% 50% no-repeat;animation:aurora 12s ease-in-out infinite alternate}
main>.hero::after{content:"";position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(1.5px 1.5px at 20% 30%,#ffd2ab 50%,transparent),radial-gradient(1px 1px at 70% 60%,#fff 50%,transparent),radial-gradient(2px 2px at 45% 85%,#ffab66 50%,transparent);background-size:170px 210px,130px 170px,230px 290px;opacity:.55;animation:embers 18s linear infinite}
.hero .hero-grid{position:relative;z-index:1;display:block;width:100%}
.hero .stage{position:absolute;inset:0;z-index:-1;opacity:.13;display:grid;place-items:center;animation:zoom 14s ease-out both}
.hero .stage .disc{display:none}
.hero h1{color:#fff6ef;font-size:clamp(2.6rem,13vw,5.6rem)!important;line-height:1.02;margin:18px 0}
main>.hero .sub{color:#f3ddd0!important;opacity:1;margin-inline:auto}
.hero .gtext{background:linear-gradient(90deg,#ff7a2f,#ffc07a);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero .pill{background:rgba(255,255,255,.08);color:#fff6ef;border-color:rgba(255,255,255,.2)}
.hero .cta{justify-content:center}
.hero .btn-ghost{background:rgba(255,255,255,.08);color:#fff6ef;border-color:rgba(255,255,255,.25)}
.hero .hero-grid>div:first-child>*{animation:reveal 1.1s cubic-bezier(.2,.8,.2,1) both}
.hero .hero-grid>div:first-child>h1{animation-delay:.25s}.hero .sub{animation-delay:.6s!important}.hero .cta{animation-delay:.9s!important}
#story{padding:0;background:#0b0706;color:#fff6ef}
#story .scene{display:flex;flex-direction:column;justify-content:center;min-height:62svh;padding:40px 28px;text-decoration:none;color:inherit;background:radial-gradient(90% 70% at 85% 20%,rgba(240,90,30,.38),transparent);border-top:1px solid rgba(255,255,255,.1)}
#story .scene:nth-child(even){text-align:right;background:radial-gradient(90% 70% at 10% 80%,rgba(255,150,40,.3),transparent)}
#story small{font:800 clamp(4rem,24vw,9rem)/1 var(--head);color:transparent;-webkit-text-stroke:1px rgba(255,160,100,.6)}
#story h2{color:#fff6ef;margin:10px 0;font-size:clamp(1.9rem,9vw,3.6rem)!important}
#story p{color:#d9bfb0;margin:0 0 14px}#story .scene span{color:#ff9a4d;font-weight:700}
.finale{padding:80px 24px;text-align:center}
@supports (animation-timeline:view()){#story .scene>*,.finale>*{animation:reveal linear both;animation-timeline:view();animation-range:entry 0% cover 30%}}
@keyframes aurora{to{transform:translate(8%,-6%) scale(1.15)}}
@keyframes embers{to{background-position:0 -420px,0 -340px,0 -580px}}
@keyframes zoom{from{transform:scale(1.6)}}
@keyframes reveal{from{opacity:0;transform:translateY(40px);filter:blur(10px)}}
@media (prefers-reduced-motion:reduce){.hero,.hero *,.hero::before,.hero::after,#story *{animation:none!important}}
</style>
</body>
</html>