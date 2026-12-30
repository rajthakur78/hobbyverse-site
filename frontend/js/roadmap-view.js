(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var ico = HV.ico;
  var esc = HV.esc;

  function render(roadmap, animate) {
    var next = roadmap.nextIndex == null
      ? '<div class="nx done">' + ico('star') + '<span>Roadmap complete. You finished every milestone — share your story with the community!</span></div>'
      : '<div class="nx">' + ico('flag') + '<span>Next up: <b>' + esc(roadmap.nextTitle) + '</b>' +
        (roadmap.nextDetail ? ' <small>(' + esc(roadmap.nextDetail) + ')</small>' : '') + '</span></div>';

    var items = roadmap.milestones.map(function (milestone) {
      var done = !!milestone.completed;
      return '<div class="mn' + (done ? ' dn' : '') + (milestone.index === roadmap.nextIndex ? ' cur' : '') + '" style="--i:' + milestone.index + '">' +
        '<div class="dot">' + (done ? ico('check') : String(milestone.index + 1)) + '</div>' +
        '<div class="mc box">' +
          '<small>Level ' + milestone.level + ' · ' + esc(milestone.levelName) + '</small>' +
          '<h4>' + esc(milestone.title) + '</h4>' +
          '<p>' + esc(milestone.detail) + '</p>' +
          '<button type="button" class="mb" data-hobby="' + esc(roadmap.hobbyId) + '" data-index="' + milestone.index + '" data-completed="' + done + '" aria-pressed="' + done + '">' +
            (done ? 'Completed ✓' : 'Mark as done') +
          '</button>' +
        '</div>' +
      '</div>';
    }).join('');

    return '<div class="rm' + (animate === false ? ' na' : '') + '">' +
      '<div class="rt"><div class="pb"><b style="width:' + roadmap.percent + '%"></b></div><span>' + roadmap.percent + '% complete</span></div>' +
      next +
      '<div class="zz" style="--p:' + roadmap.percent + '%">' + items + '</div>' +
    '</div>';
  }

  function show(container, roadmap, animate) {
    if (!container) {
      return;
    }
    container.innerHTML = render(roadmap, animate);
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('.mb') : null;
    if (!button || button.disabled) {
      return;
    }
    var hobbyId = button.dataset.hobby;
    var index = Number(button.dataset.index);
    var nextState = button.dataset.completed !== 'true';
    button.disabled = true;
    button.textContent = 'Saving…';
    HV.api.setMilestone(hobbyId, index, nextState).then(function (updated) {
      var container = button.closest('[data-roadmap]');
      if (container) {
        show(container, updated, false);
      }
      document.dispatchEvent(new CustomEvent('roadmap:updated', { detail: updated }));
    }).catch(function (err) {
      button.disabled = false;
      button.textContent = nextState ? 'Mark as done' : 'Completed ✓';
      HV.toast(err.message || 'Could not save your progress. Please try again.', 'error');
    });
  });

  HV.roadmapView = { render: render, show: show };
})();
