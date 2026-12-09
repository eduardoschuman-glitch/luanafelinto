/* Home · Luana Felinto Beauty Clinic
   GSAP + ScrollTrigger para as dobras, Lenis para a rolagem suave no computador. */
(function () {
  'use strict';

  var WHATSAPP = '5551993734545';
  var MSG = 'Olá! Vim pelo site e quero agendar minha avaliação na Luana Felinto Beauty Clinic.';
  var MIDIA = 'https://eduardoschuman-glitch.github.io/luanafelinto-midia/videos/procedimentos/';

  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fino = window.matchMedia('(pointer: fine)').matches;
  var temGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  var body = document.body;

  /* ---------- WhatsApp em todos os botões ---------- */
  var zapUrl = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(MSG);
  document.querySelectorAll('.js-zap').forEach(function (a) { a.href = zapUrl; });

  /* ---------- Sem animação: mostra tudo e sai ---------- */
  if (!temGsap) {
    document.documentElement.classList.remove('js');
    body.classList.remove('carregando');
    var l = document.querySelector('.loader'); if (l) l.remove();
    basicos(null);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  if (!location.hash) window.scrollTo(0, 0);

  /* ---------- Rolagem suave (só mouse/trackpad) ---------- */
  var lenis = null;
  if (fino && !reduz && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, easing: function (t) { return 1 - Math.pow(1 - t, 4); }, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }

  basicos(lenis);

  /* ---------- Abertura: monograma e cortina ---------- */
  var jaViu = false;
  try { jaViu = sessionStorage.getItem('lf-abertura') === '1'; sessionStorage.setItem('lf-abertura', '1'); } catch (e) {}

  var abertura = gsap.timeline({ defaults: { ease: 'expo.inOut' } });
  if (!jaViu) {
    abertura
      .to('.loader-mono', { opacity: 1, y: 0, duration: .9, ease: 'power3.out' }, .1)
      .fromTo('.loader-mono', { y: 18, filter: 'blur(6px)' }, { filter: 'blur(0px)', duration: .9, ease: 'power3.out' }, .1)
      .to('.loader-linha i', { scaleX: 1, duration: 1.1 }, .35)
      .to('.loader-txt', { opacity: 1, duration: .7, ease: 'power2.out' }, .6)
      .to(['.loader-mono', '.loader-txt', '.loader-linha'], { opacity: 0, y: -10, duration: .5, ease: 'power2.in', stagger: .04 }, 1.55);
  }
  abertura
    .to('.loader-a', { yPercent: -101, duration: 1.15 }, jaViu ? 0 : 1.85)
    .to('.loader-b', { yPercent: 101, duration: 1.15 }, '<')
    .add(function () {
      body.classList.remove('carregando');
      if (lenis) lenis.start();
    }, '<.35')
    .add(heroEntrada(), '<.1')
    .add(function () { var l = document.querySelector('.loader'); if (l) l.remove(); });

  function heroEntrada() {
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.fromTo('.hero-img', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.7, ease: 'expo.inOut' }, 0)
      .fromTo('.hero-img img', { scale: 1.35 }, { scale: 1, duration: 2.6 }, 0)
      .fromTo('.hero-moldura', { opacity: 0, x: -10, y: -10 }, { opacity: 1, x: 0, y: 0, duration: 1.6 }, .7)
      .from('.hero-rotulo', { opacity: 0, y: 14, duration: 1 }, .25)
      .to('.hero-titulo .ln > span', { y: 0, duration: 1.5, stagger: .12 }, .35)
      .from('.hero-apoio', { opacity: 0, y: 18, duration: 1.2 }, .8)
      .from('.hero-acoes > *', { opacity: 0, y: 16, duration: 1.1, stagger: .08 }, .95)
      .from('.hero-tec li', { opacity: 0, y: 10, duration: .9, stagger: .06 }, 1.1)
      .from('.hero-legenda, .hero-rolar', { opacity: 0, duration: 1 }, 1.3);
    return tl;
  }

  /* ---------- Hero: o palco recua quando a dobra do manifesto sobe ---------- */
  gsap.to('.hero-palco', {
    yPercent: 22, scale: .93, opacity: .35, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  if (fino) {
    var foto = document.querySelector('.hero-img img');
    var mx = gsap.quickTo(foto, 'xPercent', { duration: 1.2, ease: 'power3' });
    var my = gsap.quickTo(foto, 'yPercent', { duration: 1.2, ease: 'power3' });
    document.querySelector('.hero').addEventListener('mousemove', function (e) {
      mx((e.clientX / innerWidth - .5) * -2.4);
      my((e.clientY / innerHeight - .5) * -2.4);
    });
  }

  /* ---------- Manifesto: as palavras acendem com a rolagem ---------- */
  var mt = document.querySelector('[data-palavras]');
  if (mt) {
    mt.innerHTML = mt.textContent.trim().split(/\s+/).map(function (w) { return '<span class="w">' + w + '</span>'; }).join(' ');
    gsap.to(mt.querySelectorAll('.w'), {
      opacity: 1, stagger: .08, ease: 'none',
      scrollTrigger: { trigger: mt, start: 'top 78%', end: 'bottom 42%', scrub: true }
    });
    gsap.to('.manifesto-script > span', {
      clipPath: 'inset(0 0% 0 0)', ease: 'none',
      scrollTrigger: { trigger: '.manifesto-script', start: 'top 88%', end: 'top 52%', scrub: true }
    });
    gsap.from('.manifesto-script', {
      y: 40, ease: 'none',
      scrollTrigger: { trigger: '.manifesto-script', start: 'top bottom', end: 'top 50%', scrub: true }
    });
  }

  /* ---------- Títulos por linha e blocos que sobem ---------- */
  document.querySelectorAll('[data-linhas]').forEach(function (h) {
    gsap.to(h.querySelectorAll('.ln > span'), {
      y: 0, duration: 1.4, ease: 'expo.out', stagger: .1,
      scrollTrigger: { trigger: h, start: 'top 88%', once: true }
    });
  });
  ScrollTrigger.batch('.rv', {
    start: 'top 90%', once: true,
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .08 }); }
  });

  /* ---------- Categorias ---------- */
  gsap.set('.cat-media', { clipPath: 'inset(100% 0% 0% 0%)' });
  gsap.set('.cat-corpo', { opacity: 0, y: 24 });
  ScrollTrigger.batch('.cat', {
    start: 'top 88%', once: true,
    onEnter: function (els) {
      els.forEach(function (el, i) {
        var d = i * .12;
        gsap.to(el.querySelector('.cat-media'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', delay: d });
        gsap.fromTo(el.querySelector('.cat-media img'), { scale: 1.3 }, { scale: 1, duration: 2, ease: 'expo.out', delay: d, clearProps: 'transform' });
        gsap.to(el.querySelector('.cat-corpo'), { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', delay: d + .35 });
      });
    }
  });

  /* ---------- Clínica: a foto abre até a tela inteira ---------- */
  var celular = window.matchMedia('(max-width: 700px)').matches;
  var tlc = gsap.timeline({
    scrollTrigger: { trigger: '.clinica-palco', start: 'top top', end: 'bottom bottom', scrub: .6 }
  });
  tlc.fromTo('.clinica-janela',
      { clipPath: celular ? 'inset(24% 12% 24% 12% round 8px)' : 'inset(20% 33% 20% 33% round 8px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut', duration: 1 }, 0)
    .fromTo('.clinica-janela img', { scale: 1.35 }, { scale: 1, ease: 'power2.inOut', duration: 1 }, 0)
    .to('.clinica-num', { opacity: 0, scale: .8, ease: 'power2.in', duration: .45 }, 0)
    .to('.clinica-veu', { opacity: 1, duration: .4 }, .55)
    .fromTo('.clinica-txt', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .4 }, .62)
    .fromTo('.clinica-txt .ln > span', { yPercent: 110 }, { yPercent: 0, stagger: .06, duration: .35 }, .64)
    .to({}, { duration: .3 });

  document.querySelectorAll('.g').forEach(function (g) {
    var v = parseFloat(g.getAttribute('data-vel')) || 6;
    gsap.fromTo(g, { yPercent: v }, {
      yPercent: -v, ease: 'none',
      scrollTrigger: { trigger: g, start: 'top bottom', end: 'bottom top', scrub: true }
    });
    gsap.fromTo(g.querySelector('img'), { clipPath: 'inset(0% 0% 100% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut',
      scrollTrigger: { trigger: g, start: 'top 90%', once: true }
    });
  });

  /* ---------- Por que: o bloco café se abre de ponta a ponta ---------- */
  gsap.fromTo('.porque', { clipPath: 'inset(0% 3.5% 0% 3.5% round 44px)' }, {
    clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
    scrollTrigger: { trigger: '.porque', start: 'top bottom', end: 'top 25%', scrub: true }
  });
  ScrollTrigger.batch('.dif', {
    start: 'top 86%', once: true,
    onEnter: function (els) {
      gsap.fromTo(els, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: .12 });
    }
  });
  gsap.set('.dif', { opacity: 0 });
  gsap.fromTo('.porque-foto figure', { clipPath: 'inset(0% 0% 100% 0%)' }, {
    clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut',
    scrollTrigger: { trigger: '.porque-foto', start: 'top 80%', once: true }
  });
  gsap.fromTo('.porque-foto img', { yPercent: -8 }, {
    yPercent: 0, ease: 'none',
    scrollTrigger: { trigger: '.porque', start: 'top bottom', end: 'bottom top', scrub: true }
  });
  gsap.from('.citacao', { opacity: 0, y: 20, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.citacao', start: 'top 92%', once: true } });

  document.querySelectorAll('[data-conta]').forEach(function (el) {
    var alvo = parseFloat(el.getAttribute('data-conta'));
    var pre = el.getAttribute('data-pre') || '';
    var suf = el.getAttribute('data-suf') || '';
    var semPonto = el.hasAttribute('data-sem-ponto');
    var o = { v: semPonto ? alvo - 40 : 0 };
    var fmt = function (n) { n = Math.round(n); return pre + (semPonto ? String(n) : n.toLocaleString('pt-BR')) + (suf ? '<small>' + suf + '</small>' : ''); };
    el.innerHTML = fmt(o.v);
    gsap.to(o, {
      v: alvo, duration: 2.2, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: function () { el.innerHTML = fmt(o.v); }
    });
  });
  gsap.from('.numeros li', { opacity: 0, y: 30, duration: 1.2, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.numeros', start: 'top 90%', once: true } });

  /* ---------- Resultados ---------- */
  gsap.from('.res', { opacity: 0, x: 120, duration: 1.4, ease: 'expo.out', stagger: .1, scrollTrigger: { trigger: '.res-trilho', start: 'top 85%', once: true } });

  /* ---------- Clubes ---------- */
  gsap.from('.clube', { opacity: 0, y: 60, duration: 1.3, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.clubes-grade', start: 'top 85%', once: true } });

  /* ---------- Contato e final ---------- */
  gsap.fromTo('.contato-fachada img', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.contato', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.final-fundo img', { scale: 1.25, yPercent: -6 }, { scale: 1, yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.final-mono', { opacity: 0, y: 20, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.final', start: 'top 70%', once: true } });

  /* botão magnético no final e no hero */
  if (fino) {
    document.querySelectorAll('.final-btn, .hero-acoes .btn-vinho').forEach(function (b) {
      var bx = gsap.quickTo(b, 'x', { duration: .6, ease: 'power3' });
      var by = gsap.quickTo(b, 'y', { duration: .6, ease: 'power3' });
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        bx((e.clientX - r.left - r.width / 2) * .25);
        by((e.clientY - r.top - r.height / 2) * .35);
      });
      b.addEventListener('mouseleave', function () { bx(0); by(0); });
    });
  }

  window.addEventListener('load', function () { ScrollTrigger.refresh(); });

  /* =================================================================
     Comportamentos que valem com ou sem animação
     ================================================================= */
  function basicos(lenis) {
    /* cabeçalho */
    var topo = document.querySelector('.topo');
    var zap = document.querySelector('.zap');
    var ultimo = 0;
    function aoRolar() {
      var y = window.scrollY || window.pageYOffset;
      topo.classList.toggle('solido', y > 40);
      var desce = y > ultimo && y > 700 && !body.classList.contains('menu-aberto');
      topo.classList.toggle('some', desce);
      if (zap) zap.classList.toggle('on', y > window.innerHeight * .75);
      ultimo = y;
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
        if (lenis) lenis.scrollTo(alvo, { offset: id === '#inicio' ? 0 : -20, duration: 1.6 });
        else alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    /* cards de categoria: por enquanto o clique não leva a lugar nenhum */
    var cursor = document.querySelector('.cursor');
    var cx = null, cy = null;
    if (cursor && fino && window.gsap) {
      cx = gsap.quickTo(cursor, 'x', { duration: .5, ease: 'power3' });
      cy = gsap.quickTo(cursor, 'y', { duration: .5, ease: 'power3' });
      window.addEventListener('mousemove', function (e) { cx(e.clientX); cy(e.clientY); }, { passive: true });
    }

    document.querySelectorAll('.cat').forEach(function (cat) {
      cat.addEventListener('click', function (e) { e.preventDefault(); });
      var nome = cat.getAttribute('data-video');
      var media = cat.querySelector('.cat-media');
      var video = null;
      function garanteVideo() {
        if (video || !nome) return video;
        video = document.createElement('video');
        video.muted = true; video.loop = true; video.playsInline = true;
        video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
        video.preload = 'auto';
        video.src = MIDIA + nome + '.mp4';
        media.appendChild(video);
        return video;
      }
      function tocar() {
        var v = garanteVideo(); if (!v) return;
        var p = v.play(); if (p && p.catch) p.catch(function () {});
        v.addEventListener('playing', function () { cat.classList.add('tocando'); }, { once: true });
        if (!v.paused) cat.classList.add('tocando');
      }
      function parar() { cat.classList.remove('tocando'); if (video) video.pause(); }

      if (fino) {
        cat.addEventListener('mouseenter', function () { tocar(); if (cursor) cursor.classList.add('on'); });
        cat.addEventListener('mouseleave', function () { parar(); if (cursor) cursor.classList.remove('on'); });
      } else if ('IntersectionObserver' in window && nome) {
        new IntersectionObserver(function (ents) {
          ents.forEach(function (en) { en.isIntersecting ? tocar() : parar(); });
        }, { threshold: .7 }).observe(media);
      }
    });

    /* resultados: arrastar, setas e barra de progresso */
    var trilho = document.querySelector('.res-trilho');
    var barra = document.querySelector('.res-barra i');
    if (trilho) {
      var arrasta = false, x0 = 0, s0 = 0, moveu = 0;
      trilho.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse') return;
        arrasta = true; moveu = 0; x0 = e.clientX; s0 = trilho.scrollLeft;
      });
      window.addEventListener('pointermove', function (e) {
        if (!arrasta) return;
        var dx = e.clientX - x0; moveu = Math.abs(dx);
        if (moveu > 4) trilho.classList.add('arrastando');
        trilho.scrollLeft = s0 - dx;
      });
      window.addEventListener('pointerup', function () {
        if (!arrasta) return;
        arrasta = false; trilho.classList.remove('arrastando');
      });
      function passo() { var f = trilho.querySelector('.res'); return f ? f.getBoundingClientRect().width + 24 : 400; }
      document.querySelector('.seta-prox').addEventListener('click', function () { trilho.scrollBy({ left: passo(), behavior: 'smooth' }); });
      document.querySelector('.seta-ant').addEventListener('click', function () { trilho.scrollBy({ left: -passo(), behavior: 'smooth' }); });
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
