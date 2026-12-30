(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var esc = HV.esc;

  var host = document.getElementById('aboutStats');
  if (!host) {
    return;
  }

  function render(stats) {
    var rows = [
      [stats.hobbies, 'Hobbies covered'],
      [stats.guidedSteps, 'Guided steps'],
      [stats.roadmapMilestones, 'Roadmap milestones'],
      [stats.stories, 'Shared stories']
    ];
    host.innerHTML = rows.map(function (row) {
      return '<div class="box rv stat"><b class="cn" data-n="' + row[0] + '">0</b><p>' + row[1] + '</p></div>';
    }).join('');
    HV.observeReveals(host);
    HV.animateCounters(host);
  }

  function load() {
    host.innerHTML = HV.skeleton(4);
    HV.api.getStats().then(render).catch(function (err) {
      host.innerHTML = '<div class="box state"><p>' + esc(err.message || 'Could not load stats.') + '</p></div>';
    });
  }

  load();
})();
