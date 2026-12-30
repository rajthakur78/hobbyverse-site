(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var form = document.getElementById('contactForm');
  if (!form) {
    return;
  }
  var errorEl = document.getElementById('contactError');
  var successEl = document.getElementById('contactSuccess');
  var submitBtn = document.getElementById('contactSubmit');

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
      email: String(data.get('email') || '').trim(),
      message: String(data.get('message') || '').trim()
    };
    if (!payload.name || !payload.email || !payload.message) {
      if (errorEl) {
        errorEl.textContent = 'Please fill in your name, email and message.';
        errorEl.hidden = false;
      }
      return;
    }
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
    }
    HV.api.sendContact(payload).then(function (response) {
      form.reset();
      if (successEl) {
        successEl.textContent = response && response.message ? response.message : 'Thanks! Your message has been sent.';
        successEl.hidden = false;
      }
      HV.toast('Message sent — we will get back to you soon.', 'ok');
    }).catch(function (err) {
      var details = err && err.details && err.details.length ? ' ' + err.details.join(' ') : '';
      if (errorEl) {
        errorEl.textContent = (err && err.message ? err.message : 'Could not send your message.') + details;
        errorEl.hidden = false;
      }
      HV.toast('Could not send your message.', 'error');
    }).finally(function () {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send message';
      }
    });
  });
})();
