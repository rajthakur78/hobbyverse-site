(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var esc = HV.esc;

  var chipsHost = document.getElementById('roadmapChips');
  var viewHost = document.getElementById('roadmapView');
  var summaryHost = document.getElementById('roadmapSummary');

  if (!viewHost) {
    return;
  }

  var hobbies = [];
  var selected = null;
  var summaryLoaded = false;

  function renderChips() {
    if (!chipsHost) {
      return;
    }
    chipsHost.innerHTML = hobbies.map(function (hobby) {
      var on = hobby.id === selected;
      return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-roadmap-pick="' + esc(hobby.id) + '" aria-pressed="' + on + '">' +
        HV.hobbyIcon(hobby) + ' ' + esc(hobby.name) + '</button>';
    }).join('');
  }

  function loadRoadmap(id) {
    viewHost.innerHTML = '<div class="box skel" aria-hidden="true"></div>';
    HV.api.getRoadmap(id).then(function (roadmap) {
      if (selected === id) {
        HV.roadmapView.show(viewHost, roadmap, true);
      }
    }).catch(function (err) {
      HV.errorState(viewHost, err.message || 'Could not load this roadmap.', function () {
        loadRoadmap(id);
      });
    });
  }

  function select(id, updateUrl) {
    selected = id;
    renderChips();
    loadRoadmap(id);
    if (updateUrl && window.history && history.replaceState) {
      history.replaceState(null, '', '?hobby=' + encodeURIComponent(id));
    }
  }

  function summaryCard(item) {
    return '<a class="box sum-card rv" data-hobby="' + esc(item.hobbyId) + '" href="hobby.html?id=' + encodeURIComponent(item.hobbyId) + '">' +
      '<div class="ic">' + HV.hobbyIcon({ id: item.hobbyId, emoji: item.emoji }) + '</div>' +
      '<h3>' + esc(item.hobbyName) + '</h3>' +
      '<div class="pb"><b style="width:' + item.percent + '%"></b></div>' +
      '<small>' + item.completed + '/' + item.total + ' milestones</small>' +
    '</a>';
  }

  function loadSummary() {
    if (!summaryHost) {
      return;
    }
    if (!summaryLoaded) {
      summaryHost.innerHTML = HV.skeleton(4);
    }
    HV.api.getRoadmapSummary().then(function (list) {
      summaryLoaded = true;
      summaryHost.innerHTML = list.map(summaryCard).join('');
      HV.observeReveals(summaryHost);
    }).catch(function (err) {
      HV.errorState(summaryHost, err.message || 'Could not load your progress.', loadSummary);
    });
  }

  function updateSummaryCard(roadmap) {
    if (!summaryHost) {
      return;
    }
    var card = summaryHost.querySelector('.sum-card[data-hobby="' + roadmap.hobbyId + '"]');
    if (!card) {
      return;
    }
    var bar = card.querySelector('.pb b');
    if (bar) {
      bar.style.width = roadmap.percent + '%';
    }
    var label = card.querySelector('small');
    if (label) {
      label.textContent = roadmap.completed + '/' + roadmap.total + ' milestones';
    }
  }

  if (chipsHost) {
    chipsHost.addEventListener('click', function (event) {
      var chip = event.target.closest ? event.target.closest('[data-roadmap-pick]') : null;
      if (!chip) {
        return;
      }
      select(chip.dataset.roadmapPick, true);
    });
  }

  document.addEventListener('roadmap:updated', function (event) {
    if (event.detail) {
      updateSummaryCard(event.detail);
    }
  });

  renderChips();
  viewHost.innerHTML = '<div class="box skel tall" aria-hidden="true"></div>';
  if (summaryHost) {
    summaryHost.innerHTML = HV.skeleton(4);
  }

  HV.loadHobbies(true).then(function (list) {
    hobbies = list;
    var wanted = HV.qparam('hobby');
    var match = hobbies.filter(function (hobby) { return hobby.id === wanted; })[0];
    selected = match ? match.id : (hobbies[0] ? hobbies[0].id : null);
    renderChips();
    if (selected) {
      loadRoadmap(selected);
    }
    loadSummary();
  }).catch(function (err) {
    HV.errorState(viewHost, err.message || 'Could not load roadmaps.', function () {
      window.location.reload();
    });
    if (summaryHost) {
      summaryHost.innerHTML = '';
    }
  });
})();
