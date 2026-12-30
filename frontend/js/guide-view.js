(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var ico = HV.ico;
  var esc = HV.esc;

  function levelBars(level) {
    var bars = [1, 2, 3, 4, 5].map(function (i) {
      return '<i class="' + (i <= level ? 'on' : '') + '"></i>';
    }).join('');
    return '<div class="lv" role="img" aria-label="Difficulty ' + level + ' out of 5">' + bars + '</div>';
  }

  function facts(guide) {
    var rows = [
      ['Difficulty', levelBars(guide.level)],
      ['Approx. cost', '<h3>' + esc(guide.cost) + '</h3>'],
      ['Best season', '<h3>' + esc(guide.bestSeason) + '</h3>'],
      ['Typical time', '<h3>' + esc(guide.typicalTime) + '</h3>']
    ];
    return '<div class="cols gd-facts rv">' + rows.map(function (row) {
      return '<div class="box"><small>' + esc(row[0]) + '</small>' + row[1] + '</div>';
    }).join('') + '</div>';
  }

  function slotBody(iconId, label) {
    return ico(iconId) + '<span>' + esc(label) + '</span>';
  }

  function body(guide) {
    var media =
      '<h3 class="gh rv" id="s-media">' + ico('play') + ' Tutorial videos &amp; photos</h3>' +
      '<div class="mg rv">' +
        '<div class="slot vd">' + slotBody('play', 'Beginner tutorial · ' + guide.hobbyName) + '</div>' +
        '<div class="slot">' + slotBody('spark', 'Photo gallery') + '</div>' +
        '<div class="slot">' + slotBody('pin', 'Location photo') + '</div>' +
      '</div>';

    var gear =
      '<h3 class="gh rv" id="s-gear">' + ico('check') + ' Pack your gear <span class="pc gear-count">0/' + guide.gear.length + '</span></h3>' +
      '<div class="pb rv gear-bar"><b></b></div>' +
      '<div class="cols">' + guide.gear.map(function (item) {
        return '<label class="box ck rv"><input type="checkbox"><span>' + esc(item) + '</span></label>';
      }).join('') + '</div>';

    var steps =
      '<h3 class="gh rv" id="s-steps">' + ico('book') + ' Step by step</h3>' +
      '<div class="tl">' + guide.steps.map(function (step, index) {
        return '<div class="rv"><b>Step ' + (index + 1) + '</b><p>' + esc(step) + '</p></div>';
      }).join('') + '</div>';

    var safety =
      '<h3 class="gh rv" id="s-safe">' + ico('shield') + ' Stay safe</h3>' +
      '<div class="cols">' + guide.safetyTips.map(function (tip) {
        return '<div class="box rv">' + esc(tip) + '</div>';
      }).join('') + '</div>';

    var mistakes =
      '<h3 class="gh rv" id="s-mist">' + ico('alert') + ' Common mistakes</h3>' +
      '<div class="cols">' + guide.commonMistakes.map(function (item) {
        return '<div class="box rv">' + esc(item) + '</div>';
      }).join('') + '</div>';

    var places =
      '<h3 class="gh rv" id="s-pl">' + ico('pin') + ' Where to try in India</h3>' +
      '<div class="cols">' + guide.places.map(function (place) {
        return '<div class="box rv">' + esc(place) + '</div>';
      }).join('') + '</div>' +
      '<p class="note rv">Costs and places are approximate. Always check current availability with the operator.</p>';

    return media + gear + steps + safety + mistakes + places;
  }

  function updateGearProgress(scope) {
    var inputs = Array.prototype.slice.call(scope.querySelectorAll('.ck input'));
    if (!inputs.length) {
      return;
    }
    var checked = inputs.filter(function (input) { return input.checked; }).length;
    var count = scope.querySelector('.gear-count');
    var bar = scope.querySelector('.gear-bar b');
    if (count) {
      count.textContent = checked + '/' + inputs.length;
    }
    if (bar) {
      bar.style.width = (checked / inputs.length * 100) + '%';
    }
  }

  document.addEventListener('change', function (event) {
    if (!event.target.matches || !event.target.matches('.ck input[type="checkbox"]')) {
      return;
    }
    var scope = event.target.closest('.gd') || document;
    updateGearProgress(scope);
  });

  HV.guideView = {
    levelBars: levelBars,
    facts: facts,
    body: body,
    updateGearProgress: updateGearProgress
  };
})();
