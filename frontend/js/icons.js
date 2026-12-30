(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});

  var ICO = {
    hiking: '<path d="M2 20l6.5-11 4 6.5 3-4.5L22 20z"/><circle cx="17.5" cy="6" r="2.2"/>',
    swimming: '<circle cx="16.5" cy="6" r="2.2"/><path d="M3 12l6-3 4 3 3-1M2 16c2.2-2 4.3-2 6.5 0s4.3 2 6.5 0 4.3-2 6.5 0M2 21c2.2-2 4.3-2 6.5 0s4.3 2 6.5 0 4.3-2 6.5 0"/>',
    travelling: '<path d="M21 3L3 10.5l7 3 3 7z"/><path d="M10 13.5L21 3"/>',
    skydiving: '<path d="M12 3a9 9 0 019 9H3a9 9 0 019-9z"/><path d="M3 12l7.5 8M21 12l-7.5 8M12 12v4"/><circle cx="12" cy="19" r="1.6"/>',
    climbing: '<circle cx="6" cy="19" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="18" cy="5" r="1.8"/><path d="M7.4 17.7l3.2-4.4M13.4 10.6l3.2-4.2"/><path d="M3 22h18"/>',
    skating: '<path d="M5 3h7v8l7 3v4H5z"/><circle cx="8" cy="21" r="1.6"/><circle cx="12.5" cy="21" r="1.6"/><circle cx="17" cy="21" r="1.6"/>',
    surfing: '<path d="M5 19C8 10 14 5 21 3c-1 7-6 13-16 16z"/><path d="M11 13l3 3"/><path d="M2 22c2-1 3.5-1 5.5 0"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    alert: '<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17.5v.01"/>',
    pin: '<path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.7.6 1 1.3 1 2.1h5c0-.8.3-1.5 1-2.1A6 6 0 0012 3z"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    brain: '<path d="M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 0V7a3 3 0 00-3-3zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 0"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5a3 3 0 010 6M18 14c2 .8 3 2.8 3 6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    book: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>'
  };

  var HUES = {
    hiking: 200,
    swimming: 215,
    travelling: 230,
    skydiving: 245,
    climbing: 260,
    skating: 275,
    surfing: 290
  };

  function ico(id, className) {
    var body = ICO[id];
    if (!body) {
      return '';
    }
    var cls = className ? 'ico ' + className : 'ico';
    return '<svg class="' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  function safeEmoji(value) {
    return String(value || '✨').replace(/[&<>"']/g, '');
  }

  function hobbyIcon(hobby) {
    if (!hobby) {
      return '';
    }
    if (ICO[hobby.id]) {
      return ico(hobby.id);
    }
    return '<span class="emoji" aria-hidden="true">' + safeEmoji(hobby.emoji) + '</span>';
  }

  function hobbyHue(id) {
    if (HUES[id] != null) {
      return HUES[id];
    }
    var hash = 0;
    var text = String(id || '');
    for (var i = 0; i < text.length; i++) {
      hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
    }
    return 200 + (hash % 8) * 15;
  }

  HV.ico = ico;
  HV.hobbyIcon = hobbyIcon;
  HV.hobbyHue = hobbyHue;
})();
