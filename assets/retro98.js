/* Barre des tâches + menu « Les Gars » + horloge, pour toutes les pages */
(function () {
  var ICON = '/assets/steven-yeux.webp';
  var job = document.body.getAttribute('data-job') || document.title;
  var I = {
    folder: '<svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true"><path d="M1 3h6l2 2h8v10H1z" fill="#f6d36b" stroke="#6b5200"/><path d="M1 6h16" stroke="#fff3b8"/></svg>',
    page: '<svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true"><path d="M2 1h8l4 4v12H2z" fill="#fff" stroke="#000"/><path d="M10 1v4h4" fill="#c0c0c0" stroke="#000"/><path d="M4 9h8M4 11h8M4 13h6" stroke="#000080"/></svg>',
    game: '<svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true"><rect x="1" y="4" width="16" height="9" rx="3" fill="#c0c0c0" stroke="#000"/><path d="M5 7v4M3 9h4" stroke="#000" stroke-width="1.4"/><circle cx="12" cy="8" r="1.2" fill="#c00"/><circle cx="14" cy="10" r="1.2" fill="#008000"/></svg>',
    shop: '<svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true"><path d="M3 5h12l-1 10H4z" fill="#ffd877" stroke="#000"/><path d="M6 5V3a3 3 0 0 1 6 0v2" fill="none" stroke="#000"/></svg>',
    chat: '<svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true"><path d="M1 2h16v9H7l-4 3v-3H1z" fill="#ffffe1" stroke="#000"/><path d="M4 5h10M4 8h7" stroke="#000080"/></svg>',
    net: '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#1084d0" stroke="#000080"/><path d="M3 5c3 1 2 4 5 4s1 4 3 5M9 2c-1 2 1 3 3 3" fill="none" stroke="#7fd36b" stroke-width="2"/></svg>'
  };
  var items = [
    ['/', 'Accueil', 'page'],
    ['/#histoire', "L'histoire", 'page'],
    ['/#persos', 'Les persos', 'folder'],
    ['/#galerie', 'Galerie virtuelle', 'folder'],
    ['/#pubs', 'Les pubs', 'folder'],
    ['/jeu/', 'Le jeu', 'game'],
    ['/forum/', 'Le forum', 'chat'],
    ['/boutique/', 'Store', 'shop'],
    null,
    ['https://www.instagram.com/les_gars_du_lux/', 'Instagram', 'net'],
    ['https://www.tiktok.com/@lesgarsdulux?lang=fr', 'TikTok', 'net'],
    ['https://www.youtube.com/@LesgarsDulux', 'YouTube', 'net']
  ];

  var menu = document.createElement('nav');
  menu.className = 'menu98'; menu.id = 'menu98'; menu.setAttribute('aria-label', 'Menu Les Gars du Lux');
  menu.innerHTML = items.map(function (it) {
    if (!it) return '<hr>';
    var ext = /^https?:/.test(it[0]);
    return '<a href="' + it[0] + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '><span class="ic">' + I[it[2]] + '</span>' + it[1] + '</a>';
  }).join('');

  var bar = document.createElement('div');
  bar.className = 'task98';
  bar.innerHTML =
    '<button class="b98 start" type="button" aria-expanded="false" aria-controls="menu98"><img src="' + ICON + '" alt="">Les Gars</button>' +
    '<span class="sep"></span>' +
    '<span class="b98 job down"><img src="' + ICON + '" alt="">' + job.replace(/</g, '&lt;') + '</span>' +
    '<span class="tray"><a href="/" title="Accueil">lesgarsdulux.com</a><span id="clock98"></span></span>';

  document.body.appendChild(menu);
  document.body.appendChild(bar);
  document.body.style.paddingBottom = '34px';

  var start = bar.querySelector('.start');
  function setOpen(on) {
    menu.classList.toggle('open', on);
    start.classList.toggle('down', on);
    start.setAttribute('aria-expanded', on);
  }
  start.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!menu.classList.contains('open')); });
  menu.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('click', function (e) { if (!menu.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

  var clock = document.getElementById('clock98');
  function tick() {
    var d = new Date();
    clock.textContent = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
  }
  tick(); setInterval(tick, 15000);
})();
