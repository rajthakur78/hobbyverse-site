(function () {
  'use strict';

  var HV = (window.HV = window.HV || {});
  var DEFAULT_REMOTE = 'http://localhost:8080/api';

  function resolveBase() {
    if (window.HOBBYVERSE_API_BASE) {
      return String(window.HOBBYVERSE_API_BASE).replace(/\/$/, '');
    }
    if (window.location.protocol === 'file:') {
      return DEFAULT_REMOTE;
    }
    return '/api';
  }

  var API_BASE = resolveBase();

  function ApiError(message, status, details) {
    this.name = 'ApiError';
    this.message = message;
    this.status = status || 0;
    this.details = details || [];
  }
  ApiError.prototype = Object.create(Error.prototype);
  ApiError.prototype.constructor = ApiError;

  function request(path, options) {
    options = options || {};
    var bases = API_BASE === DEFAULT_REMOTE ? [DEFAULT_REMOTE] : [API_BASE, DEFAULT_REMOTE];

    function attempt(index) {
      var headers = Object.assign({ Accept: 'application/json' }, options.headers || {});
      var fetchOptions = { method: options.method || 'GET', headers: headers };
      if (options.body !== undefined) {
        headers['Content-Type'] = 'application/json';
        fetchOptions.body = JSON.stringify(options.body);
      }
      return fetch(bases[index] + path, fetchOptions).then(function (response) {
        var contentType = response.headers.get('content-type') || '';
        var isJson = contentType.indexOf('application/json') !== -1;
        if (!isJson && index < bases.length - 1) {
          return attempt(index + 1);
        }
        var parse = isJson ? response.json().catch(function () { return null; }) : Promise.resolve(null);
        return parse.then(function (data) {
          if (!response.ok) {
            var message = data && (data.message || data.error)
              ? data.message || data.error
              : 'Request failed with status ' + response.status + '.';
            throw new ApiError(message, response.status, data && data.details ? data.details : []);
          }
          return data;
        });
      }, function () {
        if (index < bases.length - 1) {
          return attempt(index + 1);
        }
        throw new ApiError(
          'Cannot reach the HobbyVerse server. Make sure the backend is running on http://localhost:8080.',
          0,
          []
        );
      });
    }

    return attempt(0);
  }

  function generateId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'c-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
  }

  function clientId() {
    var id = null;
    try {
      id = localStorage.getItem('hv_client_id');
    } catch (err) {
      id = null;
    }
    if (!id) {
      id = generateId();
      try {
        localStorage.setItem('hv_client_id', id);
      } catch (err) {
      }
    }
    return id;
  }

  function clientHeaders() {
    return { 'X-Client-Id': clientId() };
  }

  function encode(value) {
    return encodeURIComponent(value);
  }

  var api = {
    baseUrl: API_BASE,

    getHobbies: function () {
      return request('/hobbies');
    },

    getHobby: function (id) {
      return request('/hobbies/' + encode(id));
    },

    getGuides: function () {
      return request('/guides');
    },

    getGuide: function (hobbyId) {
      return request('/guides/' + encode(hobbyId));
    },

    getExperiences: function (hobbyId) {
      var query = hobbyId && hobbyId !== 'all' ? '?hobby=' + encode(hobbyId) : '';
      return request('/experiences' + query);
    },

    createExperience: function (payload) {
      return request('/experiences', { method: 'POST', body: payload });
    },

    getRoadmap: function (hobbyId) {
      return request('/roadmaps/' + encode(hobbyId), { headers: clientHeaders() });
    },

    getRoadmapSummary: function () {
      return request('/roadmaps/summary', { headers: clientHeaders() });
    },

    setMilestone: function (hobbyId, index, completed) {
      return request('/roadmaps/' + encode(hobbyId) + '/milestones/' + index, {
        method: 'PUT',
        headers: clientHeaders(),
        body: { completed: completed }
      });
    },

    sendContact: function (payload) {
      return request('/contact', { method: 'POST', body: payload });
    },

    getStats: function () {
      return request('/stats');
    }
  };

  HV.api = api;
  HV.ApiError = ApiError;
  HV.clientId = clientId;
})();
