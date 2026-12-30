(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var ico = HV.ico;
  var esc = HV.esc;

  var chipsHost = document.getElementById('expChips');
  var listHost = document.getElementById('el');
  var form = document.getElementById('experienceForm');
  var hobbySelect = document.getElementById('expHobbySelect');
  var errorEl = document.getElementById('expError');
  var successEl = document.getElementById('expSuccess');
  var submitBtn = document.getElementById('expSubmit');
  var storyInput = document.getElementById('expStory');
  var storyCount = document.getElementById('expStoryCount');

  if (!listHost) {
    return;
  }

  var allExperiences = [];
  var hobbies = [];
  var activeFilter = 'all';

  function renderChips() {
    if (!chipsHost) {
      return;
    }
    var chips = [{ id: 'all', label: 'All stories', icon: ico('spark') }];
    hobbies.forEach(function (hobby) {
      chips.push({ id: hobby.id, label: hobby.name, icon: HV.hobbyIcon(hobby) });
    });
    chipsHost.innerHTML = chips.map(function (chip) {
      var on = chip.id === activeFilter;
      return '<button type="button" class="chip' + (on ? ' on' : '') + '" data-filter="' + esc(chip.id) + '" aria-pressed="' + on + '">' +
        chip.icon + ' ' + esc(chip.label) + '</button>';
    }).join('');
  }

  function renderList() {
    var list = activeFilter === 'all'
      ? allExperiences
      : allExperiences.filter(function (item) { return item.hobbyId === activeFilter; });
    if (!list.length) {
      listHost.innerHTML = '<div class="state"><h3>No stories yet</h3><p>Be the first to share an experience for this hobby.</p></div>';
      return;
    }
    listHost.innerHTML = list.map(HV.experienceCard).join('');
    HV.observeReveals(listHost);
  }

  function fillSelect() {
    if (!hobbySelect) {
      return;
    }
    var wanted = HV.qparam('hobby');
    hobbySelect.innerHTML = hobbies.map(function (hobby) {
      return '<option value="' + esc(hobby.id) + '"' + (hobby.id === wanted ? ' selected' : '') + '>' + esc(hobby.name) + '</option>';
    }).join('');
  }

  function updateCount() {
    if (storyCount && storyInput) {
      storyCount.textContent = String(storyInput.value.length);
    }
  }

  function showError(message) {
    if (!errorEl) {
      return;
    }
    errorEl.textContent = message;
    errorEl.hidden = false;
    if (successEl) {
      successEl.hidden = true;
    }
  }

  function load() {
    listHost.innerHTML = HV.skeleton(6);
    Promise.all([HV.loadHobbies(true), HV.api.getExperiences('all')]).then(function (results) {
      hobbies = results[0];
      allExperiences = results[1];
      var wanted = HV.qparam('hobby');
      activeFilter = hobbies.some(function (hobby) { return hobby.id === wanted; }) ? wanted : 'all';
      renderChips();
      fillSelect();
      renderList();
    }).catch(function (err) {
      if (chipsHost) {
        chipsHost.innerHTML = '';
      }
      HV.errorState(listHost, err.message || 'Could not load experiences.', load);
    });
  }

  if (chipsHost) {
    chipsHost.addEventListener('click', function (event) {
      var chip = event.target.closest ? event.target.closest('[data-filter]') : null;
      if (!chip) {
        return;
      }
      activeFilter = chip.dataset.filter;
      renderChips();
      renderList();
    });
  }

  if (storyInput) {
    storyInput.addEventListener('input', updateCount);
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (errorEl) {
        errorEl.hidden = true;
      }
      if (successEl) {
        successEl.hidden = true;
      }
      var data = new FormData(form);
      var payload = {
        name: String(data.get('name') || '').trim(),
        city: String(data.get('city') || '').trim(),
        hobbyId: String(data.get('hobby') || ''),
        rating: Number(data.get('rating') || 5),
        story: String(data.get('story') || '').trim(),
        tip: String(data.get('tip') || '').trim()
      };
      if (!payload.name || !payload.hobbyId || !payload.story) {
        showError('Please add your name, choose a hobby and write your story.');
        return;
      }
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Posting…';
      }
      HV.api.createExperience(payload).then(function (created) {
        form.reset();
        updateCount();
        if (successEl) {
          successEl.textContent = 'Thanks ' + created.authorName + '! Your story is now live below.';
          successEl.hidden = false;
        }
        HV.toast('Story posted — thanks for sharing!', 'ok');
        activeFilter = 'all';
        return HV.api.getExperiences('all').then(function (list) {
          allExperiences = list;
          fillSelect();
          renderChips();
          renderList();
        });
      }).catch(function (err) {
        var details = err && err.details && err.details.length ? ' ' + err.details.join(' ') : '';
        showError((err && err.message ? err.message : 'Could not post your story.') + details);
        HV.toast('Could not post your story.', 'error');
      }).finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Post story';
        }
      });
    });
  }

  load();
})();
