(function () {
  var INTERVAL = 5000;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  Array.prototype.forEach.call(document.querySelectorAll('[data-slideshow]'), function (box) {
    var slides = Array.prototype.slice.call(box.querySelectorAll('.mockup'));
    if (slides.length < 2) return;

    var i = 0;
    var timer = null;

    box.classList.add('is-slideshow');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-roledescription', 'carousel');
    box.setAttribute('aria-label', 'App screenshots');

    // One wrapper takes the slot the grid originally held. Injected as loose
    // siblings the arrows become extra grid children, and in the hero -- a
    // two-column grid -- they wrap onto a row of their own under the copy.
    var wrap = document.createElement('div');
    wrap.className = 'slideshow';
    box.parentNode.insertBefore(wrap, box);
    var stage = document.createElement('div');
    stage.className = 'slideshow-stage';
    wrap.appendChild(stage);

    function arrow(label, glyph, step) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'icon-btn slideshow-arrow';
      b.setAttribute('aria-label', label);
      b.innerHTML = glyph;
      // Restart rather than stop: the rotation is meant to run for ever, but
      // advancing by hand and then being advanced again a moment later by the
      // timer reads as the page fighting you.
      b.addEventListener('click', function () { show(i + step); start(); });
      stage.appendChild(b);
      return b;
    }

    // The slide and its progress bar share a column INSIDE the stage, so the bar
    // is exactly as wide as the image. Put it in the outer wrapper instead and
    // it spans the arrows too, overhanging the picture at both ends.
    var col = document.createElement('div');
    col.className = 'slideshow-col';

    arrow('Previous screenshot', '&lsaquo;', -1);
    stage.appendChild(col);
    col.appendChild(box);
    arrow('Next screenshot', '&rsaquo;', 1);

    // Decorative: it says the same thing the movement already says, so a screen
    // reader announcing it would be noise.
    var track = document.createElement('div');
    track.className = 'slideshow-progress';
    track.setAttribute('aria-hidden', 'true');
    var fill = document.createElement('span');
    track.appendChild(fill);
    col.appendChild(track);

    var run = null;

    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-current', k === i); });
      // Web Animations rather than a CSS class, because a CSS animation has to
      // be removed and reflowed to replay; cancel() and a fresh one cannot get
      // out of step with the timer that is driving the slides.
      if (run) run.cancel();
      run = fill.animate(
        [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        { duration: INTERVAL, easing: 'linear', fill: 'forwards' }
      );
    }

    function start() {
      clearInterval(timer);
      timer = setInterval(function () { show(i + 1); }, INTERVAL);
    }

    show(0);
    start();
  });
})();
