(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var ico = HV.ico;
  var esc = HV.esc;

  var root = document.getElementById('hobbyApp');
  if (!root) {
    return;
  }

  var hobbyId = HV.qparam('id');
  var NAV_ITEMS = [
    ['s-media', 'Videos'],
    ['s-gear', 'Gear'],
    ['s-steps', 'Steps'],
    ['s-safe', 'Safety'],
    ['s-mist', 'Mistakes'],
    ['s-pl', 'Places'],
    ['s-road', 'Roadmap'],
    ['s-st', 'Stories']
  ];

  function quickFacts(guide) {
    return '<div class="box fx"><h4>Quick facts</h4>' +
      '<div><small>Difficulty</small>' + HV.guideView.levelBars(guide.level) + '</div>' +
      '<div><small>Approx. cost</small><b>' + esc(guide.cost) + '</b></div>' +
      '<div><small>Best season</small><b>' + esc(guide.bestSeason) + '</b></div>' +
      '<div><small>Typical time</small><b>' + esc(guide.typicalTime) + '</b></div>' +
    '</div>';
  }

  function experiencesHtml(hobby) {
    if (!hobby.experiences || !hobby.experiences.length) {
      return '<p class="sub">No stories for this hobby yet. <a class="link" href="experiences.html?hobby=' +
        encodeURIComponent(hobby.id) + '">Share yours</a>.</p>';
    }
    return hobby.experiences.map(HV.experienceCard).join('');
  }

  function render(hobby, roadmap) {
    var guide = hobby.guide;
    document.title = hobby.name + ' – HobbyVerse';
    root.innerHTML =
      '<section class="s pg">' +
        '<a class="back-link" href="hobbies.html">← All hobbies</a>' +
        '<div class="dh" style="--h:' + HV.hobbyHue(hobby.id) + '">' +
          '<div class="dt">' +
            '<div class="ib">' + HV.hobbyIcon(hobby) + '</div>' +
            '<div>' +
              '<span class="pill">' + esc(hobby.name) + ' guide</span>' +
              '<h1>' + esc(hobby.name) + '</h1>' +
              '<p>' + esc(hobby.tagline) + '. ' + esc(hobby.description) + '</p>' +
              '<div class="tg">' +
                '<span class="pill">' + esc(guide.cost) + '</span>' +
                '<span class="pill">' + esc(guide.bestSeason) + '</span>' +
                '<span class="pill">Level ' + guide.level + '/5</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="sn" aria-label="On this page">' +
          NAV_ITEMS.map(function (item) {
            return '<button type="button" data-to="' + item[0] + '">' + item[1] + '</button>';
          }).join('') +
        '</div>' +
        '<div class="dp">' +
          '<div class="dp-main">' +
            '<div class="gd">' + HV.guideView.body(guide) + '</div>' +
            '<h3 class="gh rv" id="s-road">' + ico('flag') + ' Your roadmap</h3>' +
            '<div id="hobbyRoadmap" data-roadmap></div>' +
            '<h3 class="gh rv" id="s-st">' + ico('chat') + ' Real experiences</h3>' +
            '<div class="cols" id="hobbyExperiences">' + experiencesHtml(hobby) + '</div>' +
          '</div>' +
          '<aside class="as">' +
            quickFacts(guide) +
            '<div class="box">' +
              '<h4>Other hobbies</h4>' +
              hobby.related.map(function (other) {
                return '<a class="ol" href="hobby.html?id=' + encodeURIComponent(other.id) + '">' +
                  HV.hobbyIcon(other) + ' ' + esc(other.name) + '</a>';
              }).join('') +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</section>';

    HV.observeReveals(root);
    HV.roadmapView.show(document.getElementById('hobbyRoadmap'), roadmap, true);
  }

  function showNotFound() {
    document.title = 'Hobby not found – HobbyVerse';
    root.innerHTML = '<section class="s pg"><div class="box state">' +
      '<h3>Hobby not found</h3>' +
      '<p>We could not find the hobby you are looking for. It may have been moved or renamed.</p>' +
      '<a class="btn" href="hobbies.html">Browse all hobbies</a>' +
    '</div></section>';
  }

  function load() {
    if (!hobbyId) {
      showNotFound();
      return;
    }
    root.innerHTML = '<div class="s pg"><div class="box skel tall" aria-hidden="true"></div></div>';
    Promise.all([HV.api.getHobby(hobbyId), HV.api.getRoadmap(hobbyId)]).then(function (results) {
      render(results[0], results[1]);
    }).catch(function (err) {
      if (err && err.status === 404) {
        showNotFound();
        return;
      }
      root.innerHTML = '<section class="s pg"><div id="hobbyError"></div></section>';
      HV.errorState(document.getElementById('hobbyError'), err.message || 'Could not load this hobby.', load);
    });
  }

  root.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('.sn [data-to]') : null;
    if (!button) {
      return;
    }
    var target = document.getElementById(button.dataset.to);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  load();
})();
