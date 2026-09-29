/* Motion Lab — интерактив сайта: навигация, демо, формы.
   Зависимости: jQuery + Semantic UI (компоненты), GSAP + ScrollTrigger (анимации). */
(function () {
  'use strict';

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';
  var hasJq = typeof window.jQuery !== 'undefined' && window.jQuery.fn && window.jQuery.fn.accordion;

  doc.classList.add('js');

  function $all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function on(el, event, handler) {
    if (el) {
      el.addEventListener(event, handler);
    }
  }

  /* ---------- Бургер-меню ---------- */
  function initNav() {
    var burger = document.querySelector('.site-header__burger');
    var nav = document.getElementById('site-nav');
    if (!burger || !nav) {
      return;
    }
    on(burger, 'click', function () {
      var open = nav.classList.toggle('site-nav--open');
      burger.setAttribute('aria-expanded', String(open));
      burger.querySelector('.icon').className = open ? 'close icon' : 'bars icon';
      if (open && hasGsap && !reduceMotion) {
        gsap.from(nav.querySelectorAll('.item'), { x: -20, opacity: 0, duration: 0.35, stagger: 0.04, ease: 'power2.out' });
      }
    });
    on(document, 'keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('site-nav--open')) {
        burger.click();
        burger.focus();
      }
    });
  }

  /* ---------- Индикатор прокрутки и кнопка «наверх» ---------- */
  function initScrollUi() {
    var bar = document.querySelector('.progress-bar');
    var toTop = document.querySelector('.to-top');
    var ticking = false;

    function update() {
      var max = doc.scrollHeight - window.innerHeight;
      var progress = max > 0 ? window.scrollY / max : 0;
      if (bar) {
        bar.style.transform = 'scaleX(' + progress.toFixed(4) + ')';
      }
      if (toTop) {
        toTop.classList.toggle('to-top--visible', window.scrollY > 600);
      }
      ticking = false;
    }

    on(window, 'scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    });
    on(toTop, 'click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
    update();
  }

  /* ---------- Подсветка пунктов оглавления ---------- */
  function initToc() {
    var links = $all('.toc a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) {
      return;
    }
    var map = {};
    links.forEach(function (link) {
      map[link.getAttribute('href').slice(1)] = link;
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && map[entry.target.id]) {
          links.forEach(function (l) { l.classList.remove('toc__link--active'); });
          map[entry.target.id].classList.add('toc__link--active');
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    Object.keys(map).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    });
  }

  /* ---------- Появление блоков при прокрутке ---------- */
  function initReveal() {
    var items = $all('.js-reveal');
    if (!items.length) {
      return;
    }
    if (reduceMotion || !hasGsap || typeof window.ScrollTrigger === 'undefined') {
      items.forEach(function (el) { el.style.opacity = 1; });
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    items.forEach(function (el) {
      gsap.fromTo(el, { opacity: 0, y: 40 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });
  }

  /* ---------- Вступительная анимация hero ---------- */
  function initHero() {
    var hero = document.querySelector('.hero');
    if (!hero || !hasGsap || reduceMotion) {
      return;
    }
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from(hero.querySelector('.hero__media img'), { scale: 1.15, duration: 1.6, ease: 'power2.out' })
      .from(hero.querySelectorAll('.hero__eyebrow, .breadcrumb'), { y: 20, opacity: 0, duration: 0.5 }, 0.2)
      .from(hero.querySelector('.hero__title'), { y: 40, opacity: 0, duration: 0.8 }, 0.3)
      .from(hero.querySelector('.hero__lead'), { y: 30, opacity: 0, duration: 0.7 }, 0.5)
      .from(hero.querySelectorAll('.hero__actions .button'), { y: 20, opacity: 0, duration: 0.5, stagger: 0.12 }, 0.7);
  }

  /* ---------- Счётчики на главной ---------- */
  function initCounters() {
    $all('[data-count]').forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var suffix = el.getAttribute('data-suffix') || '';
      if (!hasGsap || reduceMotion || typeof window.ScrollTrigger === 'undefined') {
        el.textContent = target + suffix;
        return;
      }
      var state = { value: 0 };
      gsap.to(state, {
        value: target,
        duration: 1.8,
        ease: 'power1.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        onUpdate: function () {
          el.textContent = Math.round(state.value) + suffix;
        }
      });
    });
  }

  /* ---------- Компоненты Semantic UI ---------- */
  function initSemantic() {
    if (!hasJq) {
      return;
    }
    var $ = window.jQuery;
    $('.ui.accordion').accordion();
    $('.ui.dropdown').dropdown();
    $('.ui.checkbox').checkbox();
    $('.tabular.menu .item').tab();
    $('[data-content]').popup({ position: 'top center' });
    $('.message .close').on('click', function () {
      $(this).closest('.message').transition('fade');
    });

    $('.subscribe-form').each(function () {
      var $form = $(this);
      $form.form({
        fields: {
          email: {
            identifier: 'email',
            rules: [
              { type: 'empty', prompt: 'Введите e-mail' },
              { type: 'email', prompt: 'Проверьте формат e-mail' }
            ]
          }
        },
        inline: true,
        onSuccess: function (event) {
          event.preventDefault();
          $form.addClass('success').find('.ui.success.message').transition('fade in');
          $form.find('input').val('');
          return false;
        }
      });
    });

    $('.contact-form').form({
      fields: {
        name: { identifier: 'name', rules: [{ type: 'minLength[2]', prompt: 'Имя — минимум 2 символа' }] },
        email: { identifier: 'email', rules: [{ type: 'email', prompt: 'Введите корректный e-mail' }] },
        topic: { identifier: 'topic', rules: [{ type: 'empty', prompt: 'Выберите тему обращения' }] },
        message: { identifier: 'message', rules: [{ type: 'minLength[10]', prompt: 'Сообщение — минимум 10 символов' }] },
        agree: { identifier: 'agree', rules: [{ type: 'checked', prompt: 'Необходимо согласие на обработку данных' }] }
      },
      onSuccess: function (event) {
        event.preventDefault();
        var $form = $(this);
        $form.addClass('success');
        $form.find('.ui.success.message').transition('fade in');
        $form.find('input[type="text"], input[type="email"], textarea').val('');
        return false;
      }
    });
  }

  /* ---------- Демо: CSS transitions ---------- */
  function initTransitionsDemo() {
    var demo = document.querySelector('[data-demo="transitions"]');
    if (!demo) {
      return;
    }
    var grid = demo.querySelector('.tr-demo');
    var range = demo.querySelector('.demo__range');
    var output = demo.querySelector('.demo__output');
    var select = demo.querySelector('[name="tr-easing"]');
    on(demo.querySelector('[data-action="toggle"]'), 'click', function () {
      grid.classList.toggle('tr-demo--active');
    });
    on(range, 'input', function () {
      demo.style.setProperty('--tr-duration', range.value + 'ms');
      output.textContent = 'transition-duration: ' + range.value + 'ms';
    });
    on(select, 'change', function () {
      $all('.tr-demo__box', demo).forEach(function (box) {
        box.style.transitionTimingFunction = select.value;
      });
    });

    var acc = document.querySelector('[data-demo="height-auto"]');
    if (acc) {
      var btn = acc.querySelector('button');
      var panel = acc.querySelector('.accordion-demo');
      on(btn, 'click', function () {
        var open = panel.classList.toggle('accordion-demo--open');
        btn.setAttribute('aria-expanded', String(open));
      });
    }
  }

  /* ---------- Демо: keyframes (пауза) ---------- */
  function initKeyframesDemo() {
    var demo = document.querySelector('[data-demo="keyframes"]');
    if (!demo) {
      return;
    }
    var grid = demo.querySelector('.kf-demo');
    var btn = demo.querySelector('[data-action="pause"]');
    on(btn, 'click', function () {
      var paused = grid.classList.toggle('kf-demo--paused');
      btn.innerHTML = paused ? '<i class="play icon"></i> Продолжить' : '<i class="pause icon"></i> Пауза';
    });
  }

  /* ---------- Демо: requestAnimationFrame ---------- */
  function initRafDemo() {
    var demo = document.querySelector('[data-demo="raf"]');
    if (!demo) {
      return;
    }
    var ball = demo.querySelector('.track__ball');
    var track = demo.querySelector('.track');
    var output = demo.querySelector('.demo__output');
    var running = false;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    on(demo.querySelector('[data-action="run"]'), 'click', function () {
      if (running) {
        return;
      }
      running = true;
      var distance = track.clientWidth - ball.offsetWidth - 12;
      var duration = 1500;
      var start = null;
      var frames = 0;

      function step(now) {
        if (start === null) {
          start = now;
        }
        frames += 1;
        var t = Math.min((now - start) / duration, 1);
        var p = t < 0.5 ? easeInOutCubic(t * 2) : easeInOutCubic((1 - t) * 2);
        ball.style.transform = 'translateX(' + (p * distance).toFixed(1) + 'px)';
        output.textContent = 'progress: ' + t.toFixed(2) + ' · кадров: ' + frames;
        if (t < 1) {
          window.requestAnimationFrame(step);
        } else {
          var fps = Math.round(frames / (duration / 1000));
          output.textContent = 'Готово: ' + frames + ' кадров за ' + duration + ' мс (~' + fps + ' FPS)';
          running = false;
        }
      }
      window.requestAnimationFrame(step);
    });
  }

  /* ---------- Демо: Web Animations API ---------- */
  function initWaapiDemo() {
    var demo = document.querySelector('[data-demo="waapi"]');
    if (!demo) {
      return;
    }
    var box = demo.querySelector('.waapi-box');
    var output = demo.querySelector('.demo__output');
    if (!box.animate) {
      output.textContent = 'Ваш браузер не поддерживает Web Animations API.';
      return;
    }
    var animation = box.animate([
      { transform: 'translateX(-120px) rotate(0)', borderRadius: '16px' },
      { transform: 'translateX(0) rotate(180deg) scale(1.3)', borderRadius: '50%', offset: 0.5 },
      { transform: 'translateX(120px) rotate(360deg)', borderRadius: '16px' }
    ], { duration: 2000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    animation.pause();

    function status() {
      output.textContent = 'playState: ' + animation.playState + ' · playbackRate: ' + animation.playbackRate;
    }
    $all('[data-waapi]', demo).forEach(function (btn) {
      on(btn, 'click', function () {
        var action = btn.getAttribute('data-waapi');
        if (action === 'play') { animation.play(); }
        if (action === 'pause') { animation.pause(); }
        if (action === 'reverse') { animation.reverse(); }
        if (action === 'faster') { animation.updatePlaybackRate(animation.playbackRate * 2); }
        if (action === 'slower') { animation.updatePlaybackRate(animation.playbackRate / 2); }
        status();
      });
    });
    status();
  }

  /* ---------- Демо: IntersectionObserver ---------- */
  function initObserverDemo() {
    var items = $all('.reveal-list__item');
    if (!items.length) {
      return;
    }
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('reveal-list__item--visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var index = items.indexOf(entry.target);
          entry.target.style.transitionDelay = (index * 120) + 'ms';
          entry.target.classList.add('reveal-list__item--visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Демо: GSAP timeline ---------- */
  function initGsapDemo() {
    var demo = document.querySelector('[data-demo="gsap-timeline"]');
    if (!demo) {
      return;
    }
    var output = demo.querySelector('.demo__output');
    if (!hasGsap) {
      output.textContent = 'GSAP не загрузился — проверьте подключение к сети.';
      return;
    }
    var progress = demo.querySelector('.demo__progress');
    var tl = gsap.timeline({
      paused: true,
      onUpdate: function () {
        progress.value = Math.round(tl.progress() * 100);
        output.textContent = 'time: ' + tl.time().toFixed(2) + 's / ' + tl.duration().toFixed(2) + 's';
      }
    });
    tl.to('.gsap-stage__shape--a', { y: -50, rotation: 180, duration: 0.6, ease: 'back.out(2)' })
      .to('.gsap-stage__shape--b', { scale: 1.6, backgroundColor: '#6435c9', duration: 0.6, ease: 'elastic.out(1, 0.4)' }, '-=0.2')
      .to('.gsap-stage__shape--c', { x: -40, borderRadius: '50%', duration: 0.6, ease: 'power2.inOut' }, '<')
      .to('.gsap-stage__shape', { y: 0, rotation: 360, scale: 1, duration: 0.8, stagger: 0.1, ease: 'bounce.out' });

    $all('[data-tl]', demo).forEach(function (btn) {
      on(btn, 'click', function () {
        var action = btn.getAttribute('data-tl');
        if (action === 'restart') {
          tl.restart();
        } else {
          tl[action]();
        }
      });
    });
    on(progress, 'input', function () {
      tl.pause();
      tl.progress(progress.value / 100);
    });
    output.textContent = 'time: 0.00s / ' + tl.duration().toFixed(2) + 's';
  }

  function initStaggerDemo() {
    var demo = document.querySelector('[data-demo="gsap-stagger"]');
    if (!demo || !hasGsap) {
      return;
    }
    var grid = demo.querySelector('.stagger-grid');
    for (var i = 0; i < 40; i += 1) {
      var cell = document.createElement('span');
      cell.className = 'stagger-grid__cell';
      grid.appendChild(cell);
    }
    $all('[data-from]', demo).forEach(function (btn) {
      on(btn, 'click', function () {
        gsap.fromTo(grid.children, { scale: 1, backgroundColor: '#6435c9' }, {
          scale: 0.2,
          backgroundColor: '#00b5ad',
          duration: 0.5,
          yoyo: true,
          repeat: 1,
          ease: 'power1.inOut',
          stagger: { each: 0.05, grid: [5, 8], from: btn.getAttribute('data-from') }
        });
      });
    });
  }

  function initScrollTriggerDemo() {
    var el = document.querySelector('[data-demo="scrolltrigger"] .gsap-stage__shape');
    if (!el || !hasGsap || typeof window.ScrollTrigger === 'undefined' || reduceMotion) {
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(el, { x: -120, rotation: 0 }, {
      x: 120,
      rotation: 360,
      ease: 'none',
      scrollTrigger: { trigger: el.parentNode, start: 'top 85%', end: 'bottom 25%', scrub: 0.6 }
    });
  }

  /* ---------- Демо: гонка easing-функций ---------- */
  function initEasingRace() {
    var demo = document.querySelector('[data-demo="easing-race"]');
    if (!demo) {
      return;
    }
    var balls = $all('.track__ball', demo);
    var custom = demo.querySelector('[name="custom-bezier"]');
    var output = demo.querySelector('.demo__output');
    var atEnd = false;

    on(demo.querySelector('[data-action="race"]'), 'click', function () {
      atEnd = !atEnd;
      balls.forEach(function (ball) {
        var track = ball.parentNode;
        var distance = track.clientWidth - ball.offsetWidth - 12;
        var easing = ball.getAttribute('data-easing');
        if (easing === 'custom') {
          easing = 'cubic-bezier(' + custom.value + ')';
        }
        ball.style.transition = 'transform 1.6s ' + easing;
        ball.style.transform = atEnd ? 'translateX(' + distance + 'px)' : 'translateX(0)';
      });
    });
    on(custom, 'input', function () {
      var valid = /^\s*-?\d*\.?\d+\s*,\s*-?\d*\.?\d+\s*,\s*-?\d*\.?\d+\s*,\s*-?\d*\.?\d+\s*$/.test(custom.value);
      custom.parentNode.classList.toggle('error', !valid);
      output.textContent = valid ? 'cubic-bezier(' + custom.value + ')' : 'Формат: x1, y1, x2, y2';
    });
  }

  function initGsapEase() {
    var demo = document.querySelector('[data-demo="gsap-ease"]');
    if (!demo || !hasGsap) {
      return;
    }
    var ball = demo.querySelector('.track__ball');
    var select = demo.querySelector('[name="gsap-ease"]');
    on(demo.querySelector('[data-action="run"]'), 'click', function () {
      var distance = ball.parentNode.clientWidth - ball.offsetWidth - 12;
      gsap.fromTo(ball, { x: 0 }, { x: distance, duration: 1.6, ease: select.value });
    });
  }

  /* ---------- Демо: производительность ---------- */
  function initPerfDemo() {
    var demo = document.querySelector('[data-demo="perf"]');
    if (!demo) {
      return;
    }
    var lane = demo.querySelector('.perf-demo__lane');
    var output = demo.querySelector('.demo__output');
    var heavy = false;

    function setLane() {
      demo.style.setProperty('--lane-w', lane.clientWidth + 'px');
    }
    setLane();
    on(window, 'resize', setLane);

    on(demo.querySelector('[data-action="pause"]'), 'click', function () {
      demo.classList.toggle('perf-demo--paused');
    });
    on(demo.querySelector('[data-action="heavy"]'), 'click', function (e) {
      heavy = !heavy;
      e.currentTarget.classList.toggle('active', heavy);
    });

    var last = performance.now();
    var frames = 0;
    function loop(now) {
      frames += 1;
      if (heavy) {
        var until = performance.now() + 30;
        while (performance.now() < until) { /* имитация тяжёлого JS в главном потоке */ }
      }
      if (now - last >= 500) {
        output.textContent = 'FPS главного потока: ' + Math.round(frames * 1000 / (now - last)) +
          (heavy ? ' — главный поток перегружен: красный квадрат (left) дёргается, зелёный (transform) — нет' : '');
        frames = 0;
        last = now;
      }
      window.requestAnimationFrame(loop);
    }
    window.requestAnimationFrame(loop);
  }

  /* ---------- Галерея: фильтры и модальное окно ---------- */
  function initGallery() {
    var gallery = document.querySelector('.gallery');
    if (!gallery) {
      return;
    }
    var items = $all('.gallery__item', gallery);
    var counter = document.querySelector('[data-gallery-count]');

    $all('[data-filter]').forEach(function (btn) {
      on(btn, 'click', function () {
        var filter = btn.getAttribute('data-filter');
        $all('[data-filter]').forEach(function (b) {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        var visible = [];
        items.forEach(function (item) {
          var show = filter === 'all' || item.getAttribute('data-category') === filter;
          item.classList.toggle('gallery__item--hidden', !show);
          if (show) {
            visible.push(item);
          }
        });
        if (counter) {
          counter.textContent = visible.length;
        }
        if (hasGsap && !reduceMotion) {
          gsap.fromTo(visible, { opacity: 0, y: 24, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' });
        }
      });
    });

    if (!hasJq) {
      return;
    }
    var $ = window.jQuery;
    var $modal = $('.gallery-modal');
    $all('.gallery__button', gallery).forEach(function (btn) {
      on(btn, 'click', function () {
        var img = btn.querySelector('img');
        $modal.find('.header').text(btn.getAttribute('data-title'));
        $modal.find('.gallery-modal__image')
          .attr('src', img.getAttribute('data-full'))
          .attr('alt', img.getAttribute('alt'));
        $modal.find('.gallery-modal__text').text(btn.getAttribute('data-text'));
        $modal.modal({ blurring: true }).modal('show');
      });
    });
  }

  /* ---------- Запуск ---------- */
  function init() {
    initNav();
    initScrollUi();
    initToc();
    initSemantic();
    initHero();
    initReveal();
    initCounters();
    initTransitionsDemo();
    initKeyframesDemo();
    initRafDemo();
    initWaapiDemo();
    initObserverDemo();
    initGsapDemo();
    initStaggerDemo();
    initScrollTriggerDemo();
    initEasingRace();
    initGsapEase();
    initPerfDemo();
    initGallery();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
