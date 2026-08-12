(function () {
  var KEY = 'scanclan-theme';
  var root = document.documentElement;
  var order = ['system', 'light', 'dark'];
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  root.dataset.theme = stored && order.indexOf(stored) > -1 ? stored : 'system';

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('[data-theme-toggle]');
    if (toggle) {
      var label = function () {
        var t = root.dataset.theme;
        toggle.setAttribute('aria-label', 'Theme: ' + t + '. Switch to ' + order[(order.indexOf(t) + 1) % 3] + '.');
        toggle.title = 'Theme: ' + t;
      };
      label();
      toggle.addEventListener('click', function () {
        var next = order[(order.indexOf(root.dataset.theme) + 1) % 3];
        root.dataset.theme = next;
        try { localStorage.setItem(KEY, next); } catch (e) {}
        label();
      });
    }

    var copy = document.querySelector('[data-copy-md]');
    if (copy) {
      copy.addEventListener('click', function () {
        var url = copy.getAttribute('data-copy-md');
        var done = function (text) {
          copy.textContent = text;
          setTimeout(function () { copy.textContent = 'Copy as Markdown'; }, 2000);
        };
        fetch(url)
          .then(function (r) { return r.text(); })
          .then(function (md) { return navigator.clipboard.writeText(md); })
          .then(function () { done('Copied'); })
          .catch(function () { done('Copy failed, open the .md'); });
      });
    }
  });
})();
