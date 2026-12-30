(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var esc = HV.esc;

  var grid = document.getElementById('hobbyGrid');
  var filterInput = document.getElementById('hobbyFilter');
  var allHobbies = [];

  if (!grid) {
    return;
  }

  function card(hobby) {
    return '<a class="box hc rv" href="hobby.html?id=' + encodeURIComponent(hobby.id) + '">' +
      '<div class="ic">' + HV.hobbyIcon(hobby) + '</div>' +
      '<h3>' + esc(hobby.name) + '</h3>' +
      '<p>' + esc(hobby.tagline) + '</p>' +
      '<div class="hc-meta">' +
        '<span class="pill">Level ' + hobby.level + '/5</span>' +
        '<span class="pill">' + esc(hobby.bestSeason) + '</span>' +
      '</div>' +
    '</a>';
  }

  function render() {
    var query = (filterInput && filterInput.value ? filterInput.value : '').trim().toLowerCase();
    var list = allHobbies.filter(function (hobby) {
      if (!query) {
        return true;
      }
      return (hobby.name + ' ' + hobby.tagline + ' ' + hobby.description).toLowerCase().indexOf(query) !== -1;
    });
    if (!list.length) {
      grid.innerHTML = '<div class="state"><h3>No hobbies found</h3><p>Nothing matches “' + esc(query) + '”. Try another word or clear the filter.</p>' +
        '<button type="button" class="btn" id="clearHobbyFilter">Clear filter</button></div>';
      var clear = document.getElementById('clearHobbyFilter');
      if (clear) {
        clear.addEventListener('click', function () {
          filterInput.value = '';
          render();
          filterInput.focus();
        });
      }
      return;
    }
    grid.innerHTML = list.map(card).join('');
    HV.observeReveals(grid);
  }

  function load() {
    grid.innerHTML = HV.skeleton(6);
    HV.loadHobbies(true).then(function (hobbies) {
      allHobbies = hobbies;
      render();
    }).catch(function (err) {
      HV.errorState(grid, err.message || 'Could not load hobbies.', load);
    });
  }

  if (filterInput) {
    filterInput.addEventListener('input', render);
  }

  load();
})();
