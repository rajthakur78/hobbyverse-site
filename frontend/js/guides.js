(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var esc = HV.esc;

  var chipsHost = document.getElementById('guideChips');
  var bodyHost = document.getElementById('guideBody');
  var guides = [];
  var currentId = null;

  if (!bodyHost) {
    return;
  }

  function renderChips() {
    if (!chipsHost) {
      return;
    }
    chipsHost.innerHTML = guides.map(function (guide) {
      var on = guide.hobbyId === currentId;
      return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-guide="' + esc(guide.hobbyId) + '" aria-pressed="' + on + '">' +
        HV.hobbyIcon({ id: guide.hobbyId, emoji: guide.emoji }) + ' ' + esc(guide.hobbyName) + '</button>';
    }).join('');
  }

  function renderGuide() {
    var guide = guides.filter(function (item) { return item.hobbyId === currentId; })[0];
    if (!guide) {
      return;
    }
    bodyHost.innerHTML = '<div class="gd">' + HV.guideView.facts(guide) + HV.guideView.body(guide) + '</div>';
    HV.observeReveals(bodyHost);
    document.title = guide.hobbyName + ' Guide – HobbyVerse';
  }

  function select(id, updateUrl) {
    currentId = id;
    renderChips();
    renderGuide();
    if (updateUrl && window.history && history.replaceState) {
      history.replaceState(null, '', '?hobby=' + encodeURIComponent(id));
    }
  }

  function load() {
    if (chipsHost) {
      chipsHost.innerHTML = '';
    }
    bodyHost.innerHTML = '<div class="box skel tall" aria-hidden="true"></div>';
    HV.api.getGuides().then(function (list) {
      guides = list;
      if (!guides.length) {
        bodyHost.innerHTML = '<div class="box state"><h3>No guides yet</h3><p>Guides will appear here as soon as they are added.</p></div>';
        return;
      }
      var wanted = HV.qparam('hobby');
      var match = guides.filter(function (guide) { return guide.hobbyId === wanted; })[0];
      currentId = match ? match.hobbyId : guides[0].hobbyId;
      renderChips();
      renderGuide();
    }).catch(function (err) {
      HV.errorState(bodyHost, err.message || 'Could not load guides.', load);
    });
  }

  if (chipsHost) {
    chipsHost.addEventListener('click', function (event) {
      var chip = event.target.closest ? event.target.closest('[data-guide]') : null;
      if (!chip) {
        return;
      }
      select(chip.dataset.guide, true);
    });
  }

  load();
})();
