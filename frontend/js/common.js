(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var ico = HV.ico;

  var PAGE_LIST = [
    { label: 'Home', href: 'index.html', icon: 'spark', kind: 'Page' },
    { label: 'All Hobbies', href: 'hobbies.html', icon: 'hiking', kind: 'Page' },
    { label: 'Guides & Tutorials', href: 'guides.html', icon: 'book', kind: 'Page' },
    { label: 'Experiences', href: 'experiences.html', icon: 'chat', kind: 'Page' },
    { label: 'Activity Roadmap', href: 'roadmap.html', icon: 'flag', kind: 'Page' },
    { label: 'About', href: 'about.html', icon: 'bulb', kind: 'Page' },
    { label: 'Contact', href: 'contact.html', icon: 'users', kind: 'Page' }
  ];

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function qs(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function qsa(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function qparam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function fmtDate(iso) {
    if (!iso) {
      return '';
    }
    var date = new Date(iso);
    if (isNaN(date.getTime())) {
      return '';
    }
    return date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function toast(message, type) {
    var host = document.getElementById('toasts');
    if (!host) {
      host = document.createElement('div');
      host.id = 'toasts';
      host.setAttribute('aria-live', 'polite');
      document.body.appendChild(host);
    }
    var item = document.createElement('div');
    item.className = 'toast ' + (type === 'error' ? 'err' : 'ok');
    item.textContent = message;
    host.appendChild(item);
    window.setTimeout(function () {
      item.classList.add('out');
      item.addEventListener('animationend', function () { item.remove(); }, { once: true });
      window.setTimeout(function () { item.remove(); }, 600);
    }, 4200);
  }

  var revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('on');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  function observeReveals(root) {
    qsa('.rv:not(.on)', root || document).forEach(function (el, index) {
      if (el.dataset.rvBound === '1') {
        return;
      }
      el.dataset.rvBound = '1';
      el.style.setProperty('--rv-delay', (index % 4) * 70 + 'ms');
      if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add('on');
      }
    });
  }

  function animateCounters(root) {
    var nodes = qsa('.cn:not(.dn)', root || document);
    if (!nodes.length) {
      return;
    }
    function run(el) {
      if (el.dataset.counting === '1') {
        return;
      }
      el.dataset.counting = '1';
      el.classList.add('dn');
      var target = Number(el.dataset.n) || 0;
      var start = performance.now();
      var duration = 1400;
      function tick(now) {
        var progress = clamp((now - start) / duration, 0, 1);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    }
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(run);
      return;
    }
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          counterObserver.unobserve(entry.target);
          run(entry.target);
        }
      });
    }, { threshold: 0.3 });
    nodes.forEach(function (el) { counterObserver.observe(el); });
  }

  function experienceCard(exp) {
    var rating = clamp(Number(exp.rating) || 0, 0, 5);
    var author = String(exp.authorName || '?').trim();
    var initial = esc((author.charAt(0) || '?').toUpperCase());
    var tip = exp.tip ? '<p class="tip">' + ico('bulb') + ' ' + esc(exp.tip) + '</p>' : '';
    var date = fmtDate(exp.createdAt);
    return '<article class="box st rv">' +
      '<div class="who">' +
        '<span class="avt" aria-hidden="true">' + initial + '</span>' +
        '<div><b>' + esc(exp.authorName) + '</b><small>' + esc(exp.city) + ' · ' + esc(exp.hobbyName) + '</small></div>' +
        '<span class="stars" role="img" aria-label="' + rating + ' out of 5 stars">' + '★'.repeat(rating) + '☆'.repeat(5 - rating) + '</span>' +
      '</div>' +
      '<p>' + esc(exp.story) + '</p>' +
      tip +
      (date ? '<small class="st-date">Posted ' + esc(date) + '</small>' : '') +
    '</article>';
  }

  function errorState(container, message, retry) {
    if (!container) {
      return;
    }
    container.innerHTML = '<div class="box state"><h3>Something went wrong</h3><p>' + esc(message) + '</p>' +
      (retry ? '<button type="button" class="btn state-retry">Try again</button>' : '') + '</div>';
    var button = container.querySelector('.state-retry');
    if (button && retry) {
      button.addEventListener('click', retry);
    }
  }

  function skeleton(count, extraClass) {
    var cls = 'box skel' + (extraClass ? ' ' + extraClass : '');
    var html = '';
    for (var i = 0; i < count; i++) {
      html += '<div class="' + cls + '" aria-hidden="true"></div>';
    }
    return html;
  }

  var hobbiesPromise = null;

  function loadHobbies(force) {
    if (!hobbiesPromise || force) {
      hobbiesPromise = HV.api.getHobbies();
      hobbiesPromise.catch(function () {});
    }
    return hobbiesPromise;
  }

  var scrollTasks = [];
  var scrollFrame = null;

  function updateScrollBar() {
    var bar = document.getElementById('bar');
    if (!bar) {
      return;
    }
    var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    bar.style.width = (clamp(window.scrollY / max, 0, 1) * 100) + '%';
  }

  function runScroll() {
    scrollFrame = null;
    updateScrollBar();
    scrollTasks.forEach(function (task) {
      try {
        task();
      } catch (err) {
        console.error(err);
      }
    });
  }

  function scheduleScroll() {
    if (scrollFrame !== null) {
      return;
    }
    scrollFrame = window.requestAnimationFrame(runScroll);
  }

  function onScroll(task) {
    scrollTasks.push(task);
    task();
  }

  function hydrateIcons(root) {
    qsa('[data-icon]', root || document).forEach(function (el) {
      if (el.dataset.iconDone === '1') {
        return;
      }
      el.dataset.iconDone = '1';
      el.innerHTML = ico(el.dataset.icon);
    });
  }

  function markActiveNav() {
    var map = {
      home: 'index.html',
      hobbies: 'hobbies.html',
      hobby: 'hobbies.html',
      guides: 'guides.html',
      experiences: 'experiences.html',
      roadmap: 'roadmap.html',
      about: 'about.html',
      contact: 'contact.html'
    };
    var current = map[document.body.dataset.page] || '';
    qsa('#nv a').forEach(function (link) {
      var active = link.getAttribute('href') === current;
      link.classList.toggle('on', active);
      if (active) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function initThemeToggle() {
    var button = document.getElementById('tg');
    if (!button) {
      return;
    }
    button.addEventListener('click', function () {
      var root = document.documentElement;
      var next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try {
        localStorage.setItem('hv_theme', next);
      } catch (err) {
      }
    });
  }

  function initPalette() {
    var pal = document.createElement('div');
    pal.id = 'pal';
    pal.setAttribute('role', 'dialog');
    pal.setAttribute('aria-modal', 'true');
    pal.setAttribute('aria-label', 'Search HobbyVerse');
    pal.innerHTML =
      '<div class="pal-box">' +
        '<input id="pi" type="search" placeholder="Search hobbies and pages..." autocomplete="off" aria-label="Search hobbies and pages">' +
        '<div id="pr"></div>' +
        '<div class="pal-hint"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></div>' +
      '</div>';
    document.body.appendChild(pal);

    var input = pal.querySelector('#pi');
    var results = pal.querySelector('#pr');
    var items = [];
    var active = 0;
    var hobbyItems = [];
    var hobbiesRequested = false;

    function staticItems() {
      return PAGE_LIST.map(function (page) {
        return { label: page.label, kind: page.kind, href: page.href, icon: ico(page.icon) };
      });
    }

    function render() {
      var query = input.value.trim().toLowerCase();
      items = staticItems().concat(hobbyItems).filter(function (item) {
        return !query || (item.label + ' ' + item.kind).toLowerCase().indexOf(query) !== -1;
      });
      if (!items.length) {
        results.innerHTML = '<div class="pal-empty">No matches for “' + esc(input.value.trim()) + '”. Try “hiking”, “guides” or “roadmap”.</div>';
        return;
      }
      if (active >= items.length) {
        active = 0;
      }
      results.innerHTML = items.map(function (item, index) {
        return '<a href="' + item.href + '" data-idx="' + index + '"' + (index === active ? ' class="act"' : '') + '>' +
          item.icon + '<span>' + esc(item.label) + '</span><small>' + esc(item.kind) + '</small></a>';
      }).join('');
    }

    function open() {
      pal.classList.add('o');
      input.value = '';
      active = 0;
      render();
      if (!hobbiesRequested) {
        hobbiesRequested = true;
        HV.loadHobbies().then(function (hobbies) {
          hobbyItems = hobbies.map(function (hobby) {
            return {
              label: hobby.name,
              kind: 'Hobby',
              href: 'hobby.html?id=' + encodeURIComponent(hobby.id),
              icon: HV.hobbyIcon(hobby)
            };
          });
          if (pal.classList.contains('o')) {
            render();
          }
        }).catch(function () {});
      }
      window.setTimeout(function () { input.focus(); }, 30);
    }

    function close() {
      pal.classList.remove('o');
    }

    function setActive(next) {
      if (!items.length) {
        return;
      }
      active = (next + items.length) % items.length;
      qsa('a', results).forEach(function (link, index) {
        link.classList.toggle('act', index === active);
      });
      var current = results.querySelector('a.act');
      if (current && current.scrollIntoView) {
        current.scrollIntoView({ block: 'nearest' });
      }
    }

    input.addEventListener('input', function () {
      active = 0;
      render();
    });

    input.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActive(active + 1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActive(active - 1);
      } else if (event.key === 'Enter') {
        var chosen = items[active];
        if (chosen) {
          event.preventDefault();
          window.location.href = chosen.href;
        }
      }
    });

    document.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('#sb, #sb2, [data-search]')) {
        open();
        return;
      }
      if (event.target === pal) {
        close();
        return;
      }
      if (event.target.closest && event.target.closest('#pr a')) {
        close();
      }
    });

    window.addEventListener('keydown', function (event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (pal.classList.contains('o')) {
          close();
        } else {
          open();
        }
      } else if (event.key === 'Escape' && pal.classList.contains('o')) {
        close();
      }
    });
  }

  function init() {
    hydrateIcons(document);
    markActiveNav();
    initThemeToggle();
    initPalette();

    document.addEventListener('pointermove', function (event) {
      if (!event.target || !event.target.closest) {
        return;
      }
      var host = event.target.closest('.box, .hero');
      if (!host) {
        return;
      }
      var rect = host.getBoundingClientRect();
      host.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
      host.style.setProperty('--my', (event.clientY - rect.top) + 'px');
    });

    window.addEventListener('scroll', scheduleScroll, { passive: true });
    window.addEventListener('resize', scheduleScroll);
    onScroll(updateScrollBar);

    qsa('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });

    observeReveals(document);
    runScroll();
  }

  HV.esc = esc;
  HV.qs = qs;
  HV.qsa = qsa;
  HV.clamp = clamp;
  HV.qparam = qparam;
  HV.fmtDate = fmtDate;
  HV.toast = toast;
  HV.observeReveals = observeReveals;
  HV.animateCounters = animateCounters;
  HV.experienceCard = experienceCard;
  HV.errorState = errorState;
  HV.skeleton = skeleton;
  HV.loadHobbies = loadHobbies;
  HV.onScroll = onScroll;

  init();
})();
