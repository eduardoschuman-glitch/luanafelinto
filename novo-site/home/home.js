/* Home v2 · Luana Felinto Beauty Clinic
   Movimento inspirado na Amperos: entrada com desfoque, página que troca de
   café para areia com a rolagem, lista fixa das categorias, passos no cartão escuro.
   GSAP + ScrollTrigger; Lenis só para mouse e trackpad. */
(function () {
  'use strict';

  var WHATSAPP = '5551993734545';
  var MSG = 'Olá! Vim pelo site e quero agendar minha avaliação na Luana Felinto Beauty Clinic.';
  var MIDIA = 'https://eduardoschuman-glitch.github.io/luanafelinto-midia/videos/procedimentos/';

  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fino = window.matchMedia('(pointer: fine)').matches;
  var desk = window.matchMedia('(min-width: 901px)');
  var temGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var body = document.body;
  var topo = document.querySelector('.topo');
  var metaCor = document.querySelector('meta[name="theme-color"]');

  /* ---------- WhatsApp em todos os botões ---------- */
  var zapUrl = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(MSG);
  document.querySelectorAll('.js-zap').forEach(function (a) {
    var assunto = a.getAttribute('data-assunto');
    a.href = assunto ? 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Olá! Vim pelo site e quero saber mais sobre ' + assunto + '.') : zapUrl;
  });

  /* ---------- Sem GSAP: mostra tudo e sai ---------- */
  if (!temGsap) {
    document.documentElement.classList.remove('js');
    body.classList.remove('carregando');
    var l0 = document.querySelector('.loader'); if (l0) l0.remove();
    basicos(null);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) window.scrollTo(0, 0);

  var lenis = null;
  if (fino && !reduz && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, easing: function (t) { return 1 - Math.pow(1 - t, 4); }, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }

  basicos(lenis);

  /* =================================================================
     TEMA: a página inteira vira de café para areia (e volta)
     ================================================================= */
  var sobreEscuro = 0;
  function pintaTopo() {
    var claro = body.getAttribute('data-tema') === 'claro' && sobreEscuro === 0;
    topo.classList.toggle('claro', claro);
  }
  function tema(t) {
    if (body.getAttribute('data-tema') === t) return;
    body.setAttribute('data-tema', t);
    if (metaCor) metaCor.setAttribute('content', t === 'claro' ? '#FAF7F2' : '#3B2A22');
    pintaTopo();
  }
  document.querySelectorAll('main section[data-tema], footer[data-tema]').forEach(function (s) {
    ScrollTrigger.create({
      trigger: s, start: 'top 58%', end: 'bottom 58%',
      onToggle: function (self) { if (self.isActive) tema(s.getAttribute('data-tema')); }
    });
  });
  document.querySelectorAll('[data-cabecalho="escuro"]').forEach(function (el) {
    ScrollTrigger.create({
      trigger: el, start: 'top 44px', end: 'bottom 44px',
      onToggle: function (self) { sobreEscuro += self.isActive ? 1 : -1; if (sobreEscuro < 0) sobreEscuro = 0; pintaTopo(); }
    });
  });

  /* =================================================================
     ABERTURA: a página abre direto, só com a entrada do cartão
     ================================================================= */
  body.classList.remove('carregando');
  if (lenis) lenis.start();
  heroEntrada();

  function desfoca(alvos, extra) {
    return Object.assign({ opacity: 0, filter: 'blur(12px)', y: 22 }, extra || {});
  }
  function heroEntrada() {
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    var celular = !desk.matches;
    tl.fromTo('.hero-cartao', { clipPath: 'inset(6% 5% 6% 5% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.6, ease: 'expo.inOut', clearProps: 'clipPath' }, 0)
      .fromTo('.hero-img img', { scale: 1.28 }, { scale: 1.06, duration: 2.8, ease: 'expo.out' }, 0)
      .fromTo('.hero-foto', celular ? { opacity: 0, y: 60, clipPath: 'inset(22% 0% 0% 0%)' } : { opacity: 0 },
        celular ? { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: 2.2, ease: 'expo.out', clearProps: 'clipPath' } : { opacity: 1, duration: 2, ease: 'expo.out' }, celular ? .9 : .1)
      .fromTo('.hero-txt > :not(.hero-titulo)', desfoca(), { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1.3, stagger: .1, clearProps: 'filter' }, .55)
      .fromTo('.hero-titulo .ln', { opacity: 0, filter: 'blur(14px)', y: 26 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1.4, stagger: .12, clearProps: 'filter' }, .7)
      .add(respira, 2.6);
    return tl;
  }
  /* a foto "respira" devagar, como o vídeo de abertura da referência */
  function respira() {
    gsap.to('.hero-img img', { scale: 1, duration: 16, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }


  /* a foto do hero desce um pouco mais devagar que a página */
  gsap.to('.hero-img picture', {
    yPercent: 10, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  if (fino) {
    var pic = document.querySelector('.hero-img picture');
    var mx = gsap.quickTo(pic, 'x', { duration: 1.4, ease: 'power3' });
    document.querySelector('.hero').addEventListener('mousemove', function (e) { mx((e.clientX / innerWidth - .5) * -18); });
  }

  /* =================================================================
     REVELAÇÃO COM DESFOQUE (padrão da referência)
     ================================================================= */
  ScrollTrigger.batch('[data-rv]', {
    start: 'top 90%', once: true,
    onEnter: function (els) {
      gsap.to(els, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1.15, ease: 'power3.out', stagger: .09,
        onComplete: function () { els.forEach(function (el) { el.classList.add('visto'); el.style.filter = ''; el.style.transform = ''; el.style.opacity = ''; }); } });
    }
  });

  /* manifesto: as palavras acendem com a rolagem */
  var mt = document.querySelector('[data-palavras]');
  if (mt) {
    mt.innerHTML = mt.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    gsap.to(mt.querySelectorAll('.w'), {
      opacity: 1, stagger: .08, ease: 'none',
      scrollTrigger: { trigger: mt, start: 'top 80%', end: 'bottom 45%', scrub: true }
    });
  }

  /* cartões empilhados das linhas */
  document.querySelectorAll('[data-pilha]').forEach(function (p) {
    var card = p.querySelector('.vcard');
    var fant = p.querySelectorAll('.fantasma');
    var itens = card.querySelectorAll('li, .vc-faixa, .vc-rodape, .vcard-faixa');
    gsap.set(card, { opacity: 0, y: 70, filter: 'blur(14px)' });
    gsap.set(fant, { opacity: 0, y: 40 });
    gsap.set(itens, { opacity: 0, y: 10, filter: 'blur(6px)' });
    ScrollTrigger.create({
      trigger: p, start: 'top 82%', once: true,
      onEnter: function () {
        var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.to(fant, { opacity: 1, y: 0, duration: 1.2, stagger: -.12 }, 0)
          .to(card, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.3, clearProps: 'filter' }, .15)
          .to(itens, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .8, stagger: .08, clearProps: 'filter' }, .55);
      }
    });
    gsap.fromTo(p, { y: 40 }, { y: -40, ease: 'none', scrollTrigger: { trigger: p, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  gsap.from('.ccard', { opacity: 0, x: 120, filter: 'blur(10px)', duration: 1.3, ease: 'power3.out', stagger: .09, clearProps: 'filter',
    scrollTrigger: { trigger: '.clinica-trilho', start: 'top 85%', once: true } });

  /* =================================================================
     FUNDADORA: assinatura que se escreve, foto que abre
     ================================================================= */
  gsap.fromTo('.assina-script span', { clipPath: 'inset(-20% 100% -20% 0)' }, {
    clipPath: 'inset(-20% 0% -20% 0)', duration: 2, ease: 'power2.inOut',
    scrollTrigger: { trigger: '.assina', start: 'top 88%', once: true }
  });
  gsap.fromTo('.depo-foto', { clipPath: 'inset(12% 8% 12% 8% round 24px)' }, {
    clipPath: 'inset(0% 0% 0% 0% round 14px)', ease: 'none',
    scrollTrigger: { trigger: '.depo-foto', start: 'top 95%', end: 'top 35%', scrub: true }
  });
  gsap.fromTo('.depo-foto img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.depo-foto', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* =================================================================
     CATEGORIAS
     ================================================================= */

  var cats = gsap.utils.toArray('.cat');
  var catAtual = 0;
  var ccBarra = document.querySelector('.cc-barra i');
  function videoDa(cat) {
    var nome = cat.getAttribute('data-video');
    if (!nome) return null;
    var v = cat.querySelector('video');
    if (v) return v;
    v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    v.preload = 'auto'; v.src = MIDIA + nome + '.mp4';
    v.addEventListener('playing', function () { cat.classList.add('tocando'); });
    cat.querySelector('.cat-quadro').appendChild(v);
    return v;
  }
  function toca(cat) { var v = videoDa(cat); if (!v) return; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function pausa(cat) { var v = cat.querySelector('video'); cat.classList.remove('tocando'); if (v) v.pause(); }
  function escolhe(n) {
    if (n === catAtual && cats[n].classList.contains('ativo')) return;
    cats.forEach(function (c, i) { c.classList.toggle('ativo', i === n); if (i !== n) pausa(c); });
    catAtual = n;
    toca(cats[n]);
  }

  var mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', function () {
      var st = ScrollTrigger.create({
        trigger: '.cats-palco', start: 'top top', end: 'bottom bottom',
        onUpdate: function (s) {
          escolhe(Math.min(cats.length - 1, Math.floor(s.progress * cats.length)));
          if (ccBarra) ccBarra.style.width = (s.progress * 100) + '%';
        },
        onEnter: function () { toca(cats[catAtual]); },
        onEnterBack: function () { toca(cats[catAtual]); },
        onLeave: function () { pausa(cats[catAtual]); },
        onLeaveBack: function () { pausa(cats[catAtual]); }
      });
      cats.forEach(function (c, i) {
        c.querySelector('.cat-nome').addEventListener('click', function () {
          var y = st.start + (st.end - st.start) * ((i + .5) / cats.length);
          if (lenis) lenis.scrollTo(y, { duration: 1.2 }); else window.scrollTo({ top: y, behavior: 'smooth' });
        });
      });
      gsap.from('.cats-grade', { opacity: 0, y: 60, filter: 'blur(12px)', duration: 1.3, ease: 'power3.out', clearProps: 'filter',
        scrollTrigger: { trigger: '.cats-palco', start: 'top 75%', once: true } });
  });
  mm.add('(max-width: 900px)', function () {
      cats.forEach(function (c) { c.classList.add('ativo'); });
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (ents) {
          ents.forEach(function (en) { var c = en.target.closest('.cat'); en.isIntersecting ? toca(c) : pausa(c); });
        }, { threshold: .6 });
        cats.forEach(function (c) { if (c.getAttribute('data-video')) io.observe(c.querySelector('.cat-quadro')); });
      }
      cats.forEach(function (c) {
        gsap.from(c.querySelector('.cat-midia'), { opacity: 0, y: 50, filter: 'blur(12px)', duration: 1.2, ease: 'power3.out', clearProps: 'filter',
          scrollTrigger: { trigger: c, start: 'top 85%', once: true } });
      });
  });

  /* =================================================================
     RESULTADOS
     ================================================================= */
  gsap.from('.res', { opacity: 0, x: 120, filter: 'blur(10px)', duration: 1.3, ease: 'power3.out', stagger: .09, clearProps: 'filter',
    scrollTrigger: { trigger: '.res-trilho', start: 'top 85%', once: true } });

  /* =================================================================
     COMO COMEÇA: os passos avançam com a rolagem
     ================================================================= */
  var passos = gsap.utils.toArray('.passo');
  var cenas = gsap.utils.toArray('.vcena');
  function passo(n) {
    passos.forEach(function (p, i) { p.classList.toggle('ativo', i === n); });
    cenas.forEach(function (c, i) { c.classList.toggle('ativo', i === n); });
  }
  mm.add('(min-width: 901px)', function () {
      var st = ScrollTrigger.create({
        trigger: '.visita-palco', start: 'top top', end: 'bottom bottom',
        onUpdate: function (s) { passo(Math.min(passos.length - 1, Math.floor(s.progress * passos.length))); }
      });
      passos.forEach(function (p, i) {
        p.querySelector('button').addEventListener('click', function () {
          var y = st.start + (st.end - st.start) * ((i + .5) / passos.length);
          if (lenis) lenis.scrollTo(y, { duration: 1 }); else window.scrollTo({ top: y, behavior: 'smooth' });
        });
      });
      gsap.fromTo('.visita-cartao', { scale: .94, borderRadius: 28 }, { scale: 1, borderRadius: 14, ease: 'none',
        scrollTrigger: { trigger: '.visita-palco', start: 'top bottom', end: 'top top', scrub: true } });
  });

  /* =================================================================
     RODAPÉ: o nome sobe do papel
     ================================================================= */
  gsap.fromTo('.rod-gigante', { yPercent: 35, opacity: 0 }, { yPercent: 0, opacity: 1, ease: 'none',
    scrollTrigger: { trigger: '.rod-gigante', start: 'top bottom', end: 'bottom 92%', scrub: true } });

  /* botão magnético */
  if (fino) {
    document.querySelectorAll('.final-btn, .hero-acoes .btn-claro').forEach(function (b) {
      var bx = gsap.quickTo(b, 'x', { duration: .6, ease: 'power3' });
      var by = gsap.quickTo(b, 'y', { duration: .6, ease: 'power3' });
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        bx((e.clientX - r.left - r.width / 2) * .22);
        by((e.clientY - r.top - r.height / 2) * .32);
      });
      b.addEventListener('mouseleave', function () { bx(0); by(0); });
    });
  }

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });

  /* =================================================================
     Comportamentos que valem com ou sem animação
     ================================================================= */
  function basicos(lenis) {
    var zap = document.querySelector('.zap');
    function aoRolar() {
      var y = window.scrollY || window.pageYOffset;
      if (zap) zap.classList.toggle('on', y > window.innerHeight * .75);
    }
    window.addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();

    /* menu do celular */
    var burger = document.querySelector('.burger');
    var gaveta = document.querySelector('.gaveta');
    function fechar() {
      body.classList.remove('menu-aberto');
      burger.setAttribute('aria-expanded', 'false');
      gaveta.setAttribute('aria-hidden', 'true');
      if (lenis) lenis.start();
    }
    burger.addEventListener('click', function () {
      var abre = !body.classList.contains('menu-aberto');
      body.classList.toggle('menu-aberto', abre);
      burger.setAttribute('aria-expanded', String(abre));
      gaveta.setAttribute('aria-hidden', String(!abre));
      if (lenis) { abre ? lenis.stop() : lenis.start(); }
    });

    /* âncoras internas */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var alvo = document.querySelector(id);
        if (!alvo) return;
        e.preventDefault();
        fechar();
        if (lenis) lenis.scrollTo(alvo, { offset: id === '#inicio' ? 0 : -10, duration: 1.6 });
        else alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });


    /* a história da Luana: abre e fecha pelo botão do bloco da fundadora */
    var hBtn = document.querySelector('.hist-abre');
    var hist = document.querySelector('.historia');
    if (hBtn && hist) {
      var hTxt = hBtn.querySelector('span');
      function historia(abre) {
        hist.classList.toggle('aberta', abre);
        hBtn.setAttribute('aria-expanded', String(abre));
        hTxt.textContent = abre ? 'Fechar a história' : 'Conhecer a história da Luana';
        if (abre) {
          hist.removeAttribute('inert');
          if (window.gsap) gsap.fromTo(hist.querySelectorAll('.hist-cab, .hist-linha li, .hist-fim'),
            { opacity: 0, y: 18, filter: 'blur(6px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: .9, stagger: .07, delay: .15, ease: 'power3.out', clearProps: 'filter' });
        } else {
          hist.setAttribute('inert', '');
          var y = hBtn.getBoundingClientRect().top + (window.scrollY || window.pageYOffset) - window.innerHeight * .45;
          if (lenis) lenis.scrollTo(y, { duration: 1.1 }); else window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
      hBtn.addEventListener('click', function () { historia(!hist.classList.contains('aberta')); });
      document.querySelector('.hist-fecha').addEventListener('click', function () { historia(false); });
      hist.addEventListener('transitionend', function (e) {
        if (e.target === hist && window.ScrollTrigger) ScrollTrigger.refresh();
      });
    }

    /* trilhos: arrastar com o mouse */
    function arrastavel(trilho) {
      if (!trilho) return;
      var arrasta = false, x0 = 0, s0 = 0;
      trilho.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse') return;
        arrasta = true; x0 = e.clientX; s0 = trilho.scrollLeft;
      });
      window.addEventListener('pointermove', function (e) {
        if (!arrasta) return;
        var dx = e.clientX - x0;
        if (Math.abs(dx) > 4) trilho.classList.add('arrastando');
        trilho.scrollLeft = s0 - dx;
      });
      window.addEventListener('pointerup', function () { if (!arrasta) return; arrasta = false; trilho.classList.remove('arrastando'); });
    }
    arrastavel(document.querySelector('.clinica-trilho'));

    /* setas: andam um cartão por vez no trilho indicado */
    document.querySelectorAll('[data-trilho]').forEach(function (box) {
      var t = document.querySelector(box.getAttribute('data-trilho'));
      if (!t) return;
      function passo() { var f = t.firstElementChild; return f ? f.getBoundingClientRect().width + 18 : 400; }
      box.querySelector('.seta-prox').addEventListener('click', function () { t.scrollBy({ left: passo(), behavior: 'smooth' }); });
      box.querySelector('.seta-ant').addEventListener('click', function () { t.scrollBy({ left: -passo(), behavior: 'smooth' }); });
    });

    var trilho = document.querySelector('.res-trilho');
    var barra = document.querySelector('.res-barra i');
    if (trilho) {
      arrastavel(trilho);
      function prog() {
        var max = trilho.scrollWidth - trilho.clientWidth;
        var vis = trilho.clientWidth / trilho.scrollWidth;
        var p = max > 0 ? trilho.scrollLeft / max : 0;
        barra.style.width = (vis * 100) + '%';
        barra.style.left = (p * (100 - vis * 100)) + '%';
      }
      trilho.addEventListener('scroll', prog, { passive: true });
      window.addEventListener('resize', prog);
      window.addEventListener('load', prog);
      prog();
    }
  }
})();
