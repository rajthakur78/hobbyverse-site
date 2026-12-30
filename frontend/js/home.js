(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var ico = HV.ico;
  var esc = HV.esc;
  var clamp = HV.clamp;

  var STEPS = [
    {
      t: 'Pick',
      d: 'Choose a hobby that matches your energy, budget and time.',
      a: ['Browse all 7 hobbies', 'Compare difficulty and cost', 'Choose your first one'],
      l: 'hobbies.html',
      lt: 'Browse hobbies',
      i: 'search'
    },
    {
      t: 'Learn',
      d: 'Watch beginner tutorials and read the step-by-step guide.',
      a: ['Watch the intro video', 'Read the key steps', 'Note the common mistakes'],
      l: 'guides.html',
      lt: 'Open guides',
      i: 'book'
    },
    {
      t: 'Prepare',
      d: 'Pack the right gear and learn the safety rules before you go.',
      a: ['Tick off the gear checklist', 'Read the safety tips', 'Pick a place to try'],
      l: 'guides.html',
      lt: 'See checklists',
      i: 'shield'
    },
    {
      t: 'Go',
      d: 'Take your first session, tick off roadmap milestones and share your story.',
      a: ['Start with milestone one', 'Track your progress', 'Share your experience'],
      l: 'roadmap.html',
      lt: 'Start roadmap',
      i: 'flag'
    }
  ];

  function initHeroCanvas() {
    var canvas = document.getElementById('cv');
    if (!canvas || !canvas.getContext) {
      return;
    }
    var ctx = canvas.getContext('2d');
    var blobs = [];
    for (var i = 0; i < 6; i++) {
      blobs.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.22 + Math.random() * 0.25,
        s: 0.0003 + Math.random() * 0.0005,
        a: Math.random() * 6,
        h: i % 2 ? 265 : 205
      });
    }
    var dots = [];
    for (var j = 0; j < 60; j++) {
      dots.push({ x: Math.random(), y: Math.random(), v: 0.0002 + Math.random() * 0.0005 });
    }
    function draw(time) {
      if (!canvas.isConnected) {
        return;
      }
      var width = canvas.clientWidth;
      var height = canvas.clientHeight;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      blobs.forEach(function (blob) {
        var px = (blob.x + Math.sin(time * blob.s + blob.a) * 0.25) * width;
        var py = (blob.y + Math.cos(time * blob.s * 1.3 + blob.a) * 0.25) * height;
        var gradient = ctx.createRadialGradient(px, py, 0, px, py, blob.r * width);
        gradient.addColorStop(0, 'hsla(' + blob.h + ', 25%, 75%, .3)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
      });
      ctx.fillStyle = 'rgba(255,255,255,.7)';
      dots.forEach(function (dot) {
        dot.y -= dot.v * 16;
        if (dot.y < 0) {
          dot.y = 1;
        }
        ctx.beginPath();
        ctx.arc(dot.x * width, dot.y * height, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  function renderHeroAvatars(hobbies) {
    var host = document.getElementById('heroAvatars');
    if (!host) {
      return;
    }
    host.innerHTML = hobbies.map(function (hobby) {
      return '<span title="' + esc(hobby.name) + '">' + HV.hobbyIcon(hobby) + '</span>';
    }).join('');
  }

  function renderBigMarquee(hobbies) {
    var host = document.getElementById('bigMarquee');
    if (!host) {
      return;
    }
    var sequence = hobbies.map(function (hobby) {
      return '<span>' + esc(hobby.name) + ' ✦</span>';
    }).join('');
    host.innerHTML = sequence + sequence;
  }

  function renderStack(hobbies) {
    var host = document.getElementById('stackCards');
    if (!host) {
      return;
    }
    host.innerHTML = hobbies.map(function (hobby, index) {
      return '<div class="sk" style="--h:' + HV.hobbyHue(hobby.id) + ';top:' + (96 + index * 14) + 'px">' +
        '<div class="si">' +
          '<div class="sl">' +
            '<small class="ix2">0' + (index + 1) + ' / 0' + hobbies.length + '</small>' +
            '<h3>' + esc(hobby.name) + '</h3>' +
            '<p>' + esc(hobby.description) + '</p>' +
            '<div class="tg">' +
              '<span class="pill">' + esc(hobby.cost) + '</span>' +
              '<span class="pill">' + esc(hobby.bestSeason) + '</span>' +
              '<span class="pill">Level ' + hobby.level + '/5</span>' +
            '</div>' +
            '<div class="tg-actions">' +
              '<a class="btn" href="hobby.html?id=' + encodeURIComponent(hobby.id) + '">Open guide</a>' +
              '<a class="btn o" href="roadmap.html?hobby=' + encodeURIComponent(hobby.id) + '">Roadmap</a>' +
            '</div>' +
          '</div>' +
          '<div class="ar">' +
            '<div class="rg"></div>' +
            '<div class="rg r2"></div>' +
            '<div class="ib2">' + HV.hobbyIcon(hobby) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function renderFeatured(hobbies) {
    var host = document.getElementById('featuredHobbies');
    if (!host) {
      return;
    }
    var order = ['hiking', 'skydiving', 'climbing', 'surfing'];
    var picks = order.map(function (id) {
      return hobbies.filter(function (hobby) { return hobby.id === id; })[0];
    }).filter(Boolean);
    if (!picks.length) {
      picks = hobbies.slice(0, 4);
    }
    host.innerHTML = picks.map(function (hobby) {
      return '<a href="hobby.html?id=' + encodeURIComponent(hobby.id) + '" style="--h:' + HV.hobbyHue(hobby.id) + '">' +
        '<em>' + HV.hobbyIcon(hobby) + '</em>' +
        '<h3>' + esc(hobby.name) + '</h3>' +
        '<small>' + esc(hobby.tagline) + '</small>' +
      '</a>';
    }).join('');
  }

  function renderStats(stats) {
    var host = document.getElementById('homeStats');
    if (!host) {
      return;
    }
    var rows = [
      [stats.hobbies, 'Hobbies'],
      [stats.guidedSteps, 'Guided steps'],
      [stats.roadmapMilestones, 'Roadmap milestones'],
      [stats.stories, 'Real stories']
    ];
    host.innerHTML = rows.map(function (row) {
      return '<div class="box rv stat"><b class="cn" data-n="' + row[0] + '">0</b><p>' + row[1] + '</p></div>';
    }).join('');
    HV.observeReveals(host);
    HV.animateCounters(host);
  }

  function renderHowItWorks() {
    var host = document.getElementById('howItWorks');
    if (!host) {
      return;
    }
    var first = STEPS[0];
    host.innerHTML =
      '<div class="fa">' +
        '<div class="fn"><b id="fnum">01</b><span>/ 0' + STEPS.length + '</span></div>' +
        '<h3 id="ftit">' + first.t + '</h3>' +
        '<p id="fdes">' + esc(first.d) + '</p>' +
        '<div class="pb"><b id="fpr"></b></div>' +
      '</div>' +
      '<div class="fb">' + STEPS.map(function (step, index) {
        return '<div class="box fs' + (index === 0 ? ' on' : '') + '">' +
          '<div class="fh"><span class="ft">' + ico(step.i) + '</span><small>Step 0' + (index + 1) + '</small></div>' +
          '<h3>' + step.t + '</h3>' +
          '<p>' + esc(step.d) + '</p>' +
          '<ul>' + step.a.map(function (line) {
            return '<li>' + ico('check') + ' ' + esc(line) + '</li>';
          }).join('') + '</ul>' +
          '<a class="btn" href="' + step.l + '">' + step.lt + ' →</a>' +
        '</div>';
      }).join('') + '</div>';
  }

  function renderQuotes(experiences) {
    var host = document.getElementById('homeQuotes');
    if (!host) {
      return;
    }
    var picks = experiences.filter(function (item) { return item.rating === 5; }).slice(0, 7);
    if (picks.length < 4) {
      picks = experiences.slice(0, 7);
    }
    if (!picks.length) {
      host.innerHTML = '<p class="sub">No stories yet — be the first to share yours.</p>';
      return;
    }
    function boxes(list) {
      return list.map(function (item) {
        return '<div class="box">“' + esc(item.story) + '”<cite>' +
          HV.hobbyIcon({ id: item.hobbyId, emoji: item.hobbyEmoji }) + ' ' +
          esc(item.authorName) + ', ' + esc(item.city) + ' · ' + esc(item.hobbyName) + '</cite></div>';
      }).join('');
    }
    var forward = boxes(picks);
    var reverse = boxes(picks.slice().reverse());
    host.innerHTML =
      '<div class="mq"><div class="mt">' + forward + forward + '</div></div>' +
      '<div class="mq mq-second"><div class="mt r">' + reverse + reverse + '</div></div>';
  }

  var lastStep = -1;

  function updateStack() {
    var cards = HV.qsa('.sk');
    cards.forEach(function (card, index) {
      var next = cards[index + 1];
      if (!next) {
        return;
      }
      var top = parseFloat(card.style.top) || 0;
      var progress = clamp((next.getBoundingClientRect().top - top) / card.offsetHeight, 0, 1);
      card.style.transform = 'scale(' + (0.9 + 0.1 * progress) + ')';
      card.style.filter = 'brightness(' + (0.55 + 0.45 * progress) + ')';
    });
  }

  function updateHowItWorks() {
    var listHost = document.querySelector('.fb');
    if (!listHost) {
      return;
    }
    var cards = HV.qsa('.fs', listHost);
    if (!cards.length) {
      return;
    }
    var active = 0;
    cards.forEach(function (card, index) {
      if (card.getBoundingClientRect().top < window.innerHeight * 0.55) {
        active = index;
      }
    });
    cards.forEach(function (card, index) {
      card.classList.toggle('on', index === active);
    });
    if (active !== lastStep) {
      lastStep = active;
      var step = STEPS[active];
      var num = document.getElementById('fnum');
      var title = document.getElementById('ftit');
      var desc = document.getElementById('fdes');
      if (num) {
        num.textContent = '0' + (active + 1);
      }
      if (title) {
        title.textContent = step.t;
      }
      if (desc) {
        desc.textContent = step.d;
      }
    }
    var bar = document.getElementById('fpr');
    if (bar) {
      var rect = listHost.getBoundingClientRect();
      var progress = clamp((window.innerHeight * 0.55 - rect.top) / Math.max(1, rect.height), 0, 1);
      bar.style.width = (progress * 100) + '%';
    }
  }

  function loadHobbiesSection() {
    var stackHost = document.getElementById('stackCards');
    HV.loadHobbies(true).then(function (hobbies) {
      renderHeroAvatars(hobbies);
      renderBigMarquee(hobbies);
      renderStack(hobbies);
      renderFeatured(hobbies);
      updateStack();
    }).catch(function (err) {
      var message = err && err.message ? err.message : 'Could not load hobbies.';
      if (stackHost) {
        HV.errorState(stackHost, message, loadHobbiesSection);
      }
      var marquee = document.getElementById('bigMarquee');
      if (marquee) {
        marquee.innerHTML = '';
      }
    });
  }

  function loadStatsSection() {
    var host = document.getElementById('homeStats');
    HV.api.getStats().then(renderStats).catch(function (err) {
      if (host) {
        host.innerHTML = '<div class="box state"><p>' + esc(err.message || 'Could not load stats.') + '</p></div>';
      }
    });
  }

  function loadQuotesSection() {
    var host = document.getElementById('homeQuotes');
    HV.api.getExperiences('all').then(renderQuotes).catch(function (err) {
      if (host) {
        host.innerHTML = '<p class="sub">' + esc(err.message || 'Could not load experiences.') + '</p>';
      }
    });
  }

  initHeroCanvas();
  renderHowItWorks();
  loadHobbiesSection();
  loadStatsSection();
  loadQuotesSection();

  HV.onScroll(function () {
    updateStack();
    updateHowItWorks();
  });
})();
