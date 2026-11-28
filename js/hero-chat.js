/* La fenêtre de l'accueil : alternance.txt, puis parcours.txt, puis projets/, en boucle.
   Un clic sur un fichier ouvre sa conversation ; un clic sur un projet ouvre sa page.
   La boucle s'arrête quand la souris ou le clavier est dans la fenêtre, et avec le bouton pause.
   « Réduire les animations » : chaque conversation s'affiche entière, sans boucle (téléphone compris). */
(function () {
  var win = document.querySelector('[data-hchat]');
  if (!win) return;

  var ORDER = ['alternance', 'parcours', 'projets'];
  // délais en ms : apparition de chaque ligne, puis pause avant le fichier suivant
  var TIMING = {
    alternance: { first: 450, every: 800, hold: 2600 },
    parcours:   { first: 450, every: 480, hold: 2600 },
    projets:    { first: 450, every: 600, hold: 2000 }
  };

  var files = [].slice.call(win.querySelectorAll('[data-scene]'));
  var chats = {};
  [].forEach.call(win.querySelectorAll('[data-chat]'), function (c) { chats[c.dataset.chat] = c; });
  var nameEl = win.querySelector('[data-hchat-name]');

  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var current = 'alternance', timer = 0, run = 0;
  var paused = false, hovered = false, visible = true;

  function steps(name) { return [].slice.call(chats[name].querySelectorAll('[data-step]')); }
  function showAll(name) { steps(name).forEach(function (s) { s.classList.remove('is-off'); }); }

  var convo = win.querySelector('.convo');
  function follow(el) {
    // la dernière ligne arrivée reste en vue
    var top = el.offsetTop + el.offsetHeight - convo.clientHeight + 40;
    if (top > convo.scrollTop) convo.scrollTo({ top: top, behavior: still.matches ? 'auto' : 'smooth' });
  }

  function select(name) {
    if (name !== current) convo.scrollTop = 0;
    current = name;
    ORDER.forEach(function (n) { chats[n].hidden = n !== name; });
    files.forEach(function (f) {
      var on = f.dataset.scene === name;
      f.classList.toggle('is-on', on);
      f.setAttribute('aria-pressed', String(on));
    });
    // téléphone : les fichiers sont en onglets qui défilent ; l'onglet actif reste visible
    var inbox = win.querySelector('.inbox'), on = win.querySelector('[data-scene="' + name + '"]');
    if (inbox && on && inbox.scrollWidth > inbox.clientWidth + 2) inbox.scrollTo({ left: Math.max(0, on.offsetLeft - inbox.offsetLeft - 10), behavior: still.matches ? 'auto' : 'smooth' });
    if (nameEl) nameEl.textContent = name === 'projets' ? 'projets' : name;
  }

  function moving() { return !still.matches && !paused && !hovered && visible; }
  function stop() { clearTimeout(timer); run++; }
  function later(fn, ms) { timer = setTimeout(fn, ms); }

  // joue une conversation ligne par ligne, puis passe à la suivante
  function play(name, fromStart) {
    stop();
    var id = run;
    select(name);
    var list = steps(name), t = TIMING[name];
    if (!moving()) { showAll(name); return; }
    if (!fromStart) { showAll(name); later(next, t.hold); return; }
    list.forEach(function (s) { s.classList.add('is-off'); });
    convo.scrollTop = 0;
    var i = 0;
    (function tick() {
      if (id !== run) return;
      if (i < list.length) { list[i].classList.remove('is-off'); follow(list[i++]); later(tick, i === 1 ? t.first : t.every); }
      else later(next, t.hold);
    })();
  }
  function next() {
    if (!moving()) return;
    play(ORDER[(ORDER.indexOf(current) + 1) % ORDER.length], true);
  }
  function resume() { if (moving()) play(current, false); }
  function hold() { stop(); showAll(current); }

  // clic sur un fichier
  files.forEach(function (f) {
    f.addEventListener('click', function () {
      if (still.matches || paused) { stop(); select(f.dataset.scene); showAll(f.dataset.scene); return; }
      play(f.dataset.scene, true);
    });
  });

  // la boucle attend pendant qu'on lit ou qu'on vise un lien
  convo.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hovered = true; hold(); } });
  convo.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hovered = false; resume(); } });
  win.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) { hovered = true; hold(); } });
  win.addEventListener('focusout', function (e) { if (!win.contains(e.relatedTarget)) { hovered = false; resume(); } });

  // bouton pause (boucle de plus de 5 s)
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'loop-pause';
  var ICON_PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3" width="3" height="10" rx="1"/><rect x="9" y="3" width="3" height="10" rx="1"/></svg>';
  var ICON_PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z"/></svg>';
  function label() {
    btn.innerHTML = paused ? ICON_PLAY : ICON_PAUSE;
    btn.setAttribute('aria-label', paused ? 'Relancer l’animation' : 'Mettre l’animation en pause');
  }
  btn.addEventListener('click', function () { paused = !paused; label(); paused ? hold() : resume(); });
  label();
  win.querySelector('.d-win').appendChild(btn);

  // seulement quand la fenêtre est à l'écran et l'onglet ouvert
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      visible ? resume() : hold();
    }, { threshold: 0.25 }).observe(win);
  }
  document.addEventListener('visibilitychange', function () { visible = !document.hidden; visible ? resume() : hold(); });
  [still].forEach(function (m) { (m.addEventListener ? m.addEventListener('change', function () { moving() ? resume() : hold(); }) : 0); });

  // première image : alternance.txt déjà écrite, puis la suite
  select('alternance');
  showAll('alternance');
  later(function () { if (moving()) next(); }, 3200);
})();
