// Shared helpers for Bio-IT camp pages
// - Print
// - Sidebar injection
// - Top bar with theme + language toggles
// - Persists choices in localStorage

(function(){
  // ============================================================
  // 1. Theme + language: read & apply from localStorage IMMEDIATELY
  // ============================================================
  var savedTheme = (function(){ try{ return localStorage.getItem('bioit-theme'); }catch(e){ return null; } })();
  var savedLang  = (function(){ try{ return localStorage.getItem('bioit-lang'); }catch(e){ return null; } })();

  if (savedTheme === 'dark') document.documentElement.setAttribute('data-theme','dark');
  else document.documentElement.setAttribute('data-theme','light');

  if (savedLang === 'en') document.documentElement.setAttribute('data-lang','en');
  else document.documentElement.setAttribute('data-lang','ru');

  function setTheme(t){
    document.documentElement.setAttribute('data-theme', t);
    try{ localStorage.setItem('bioit-theme', t); }catch(e){}
    refreshTopbar();
  }
  function setLang(l){
    document.documentElement.setAttribute('data-lang', l);
    try{ localStorage.setItem('bioit-lang', l); }catch(e){}
    refreshTopbar();
    rebuildSidebar();
  }

  // ============================================================
  // 2. Print helper (used by existing pages)
  // ============================================================
  window.printPage = function(){ window.print(); };

  // ============================================================
  // 3. Sidebar — bilingual labels
  // ============================================================
  var sidebarStrings = {
    ru: {
      title: 'Био-IT', subtitle: 'Три трека · 18 дней · смена 2026',
      groupStart: 'Начало', groupDays: '📅 18 дней',
      groupBio: '🧬 Био-трек', groupEn: '🚀 EN-трек', groupZh: '🐉 ZH-трек',
      groupGroup: '🌳 Группа', groupParents: '👨‍👩‍👧 Родителям',
      groupEnd: '🎁 Завершение', groupSite: '🌐 Сайт',
      hub: 'Хаб материалов', planner: 'План лагеря ↗',
      home: 'Главная', about: 'О нас / Команда', contact: 'Контакты',
      lessons: 'Поурочные планы', vocab: 'Словарь · 60 слов',
      songs: 'Песенки и речёвки',
      bracelet: 'ДНК-браслет', dbook: 'Книга открытий',
      missions: 'Карточки миссий Helix-7',
      tones: 'Tone Hunters · карточки', family: 'Семейное дерево A3',
      stickers: 'Карта наклеек 18×3',
      letters: 'Письма родителям',
      certs: 'Дипломы (3 трека)', shop: 'Список закупок',
      compendium: 'Сборник всего ↗'
    },
    en: {
      title: 'Bio-IT', subtitle: 'Three tracks · 18 days · 2026 session',
      groupStart: 'Start', groupDays: '📅 18 days',
      groupBio: '🧬 Bio track', groupEn: '🚀 EN track', groupZh: '🐉 ZH track',
      groupGroup: '🌳 Group', groupParents: '👨‍👩‍👧 Parents',
      groupEnd: '🎁 Wrap-up', groupSite: '🌐 Site',
      hub: 'Materials hub', planner: 'Camp planner ↗',
      home: 'Home', about: 'About / Team', contact: 'Contact',
      lessons: 'Lesson plans', vocab: 'Vocabulary · 60 words',
      songs: 'Songs & rhymes',
      bracelet: 'DNA bracelet', dbook: 'Book of discoveries',
      missions: 'Helix-7 mission cards',
      tones: 'Tone Hunters · cards', family: 'Family tree A3',
      stickers: 'Sticker chart 18×3',
      letters: 'Parent letters',
      certs: 'Certificates (3 tracks)', shop: 'Shopping list',
      compendium: 'Full compendium ↗'
    }
  };

  function buildSidebarHTML(active){
    var lang = document.documentElement.getAttribute('data-lang') || 'ru';
    var S = sidebarStrings[lang];
    var rel = active.indexOf('/') === -1 ? '' : '../';
    var T = function(t){ return '<span class="tag '+t+'"></span>'; };
    var groups = [
      { title: S.groupSite, items: [
        { href: rel+'../index.html',    label: S.home },
        { href: rel+'../about.html',   label: S.about },
        { href: rel+'../contact.html', label: S.contact }
      ]},
      { title: S.groupStart, items: [
        { href: rel+'index.html',         label: S.hub },
        { href: rel+'../planner.html',    label: S.planner }
      ]},
      { title: S.groupDays, items: [
        { href: rel+'lesson-plans.html',     label: S.lessons },
        { href: rel+'vocabulary.html',       label: S.vocab },
        { href: rel+'songs-and-rhymes.html', label: S.songs }
      ]},
      { title: S.groupBio, items: [
        { href: rel+'dna-bracelet.html',   label: T('bio')+S.bracelet },
        { href: rel+'discovery-book.html', label: T('bio')+S.dbook }
      ]},
      { title: S.groupEn, items: [
        { href: rel+'helix-mini-mission-cards.html', label: T('en')+S.missions }
      ]},
      { title: S.groupZh, items: [
        { href: rel+'tone-hunters-cards.html',  label: T('zh')+S.tones },
        { href: rel+'family-tree-poster.html',  label: T('zh')+S.family }
      ]},
      { title: S.groupGroup, items: [
        { href: rel+'sticker-chart.html', label: S.stickers }
      ]},
      { title: S.groupParents, items: [
        { href: rel+'parent-letters.html', label: S.letters }
      ]},
      { title: S.groupEnd, items: [
        { href: rel+'certificates.html',  label: S.certs },
        { href: rel+'materials-list.html', label: S.shop },
        { href: rel+'_compendium.html',    label: S.compendium }
      ]}
    ];
    var html = '<aside class="side"><h1>'+S.title+' <em>5–6</em></h1><p class="sub">'+S.subtitle+'</p>';
    html += '<div class="track-legend"><span class="tl-bio">BIO</span><span class="tl-en">EN</span><span class="tl-zh">ZH</span></div>';
    groups.forEach(function(g){
      html += '<div class="nav-group"><span class="nav-h">'+g.title+'</span>';
      g.items.forEach(function(it){
        var a = it.href.replace('../','').replace(rel,'');
        var b = active.replace('../','');
        var isActive = a === b;
        html += '<a class="nav'+(isActive?' active':'')+'" href="'+it.href+'">'+it.label+'</a>';
      });
      html += '</div>';
    });
    html += '</aside>';
    return html;
  }

  function rebuildSidebar(){
    var existing = document.querySelector('aside.side');
    if (existing) {
      var active = existing.getAttribute('data-active') || 'index.html';
      var wrapper = document.createElement('div');
      wrapper.innerHTML = buildSidebarHTML(active);
      var fresh = wrapper.firstChild;
      fresh.setAttribute('data-active', active);
      existing.replaceWith(fresh);
    }
  }

  // ============================================================
  // 4. Topbar (theme + language toggles + nav links)
  // ============================================================
  var topbarStrings = {
    ru: {
      brand: 'Био-IT', brandEm: '2026',
      home: 'Главная', about: 'О нас', contact: 'Записаться',
      hub: 'Материалы', planner: 'Программа',
      themeLight: '☀ Свет', themeDark: '☾ Тьма'
    },
    en: {
      brand: 'Bio-IT', brandEm: '2026',
      home: 'Home', about: 'About', contact: 'Sign up',
      hub: 'Materials', planner: 'Program',
      themeLight: '☀ Light', themeDark: '☾ Dark'
    }
  };

  function buildTopbarHTML(opts){
    opts = opts || {};
    var lang = document.documentElement.getAttribute('data-lang') || 'ru';
    var theme = document.documentElement.getAttribute('data-theme') || 'light';
    var S = topbarStrings[lang];
    var prefix = opts.linkPrefix || '';
    var html = '<div class="topbar">';
    // Brand
    html += '<a class="tb-brand" href="'+prefix+'index.html">'+S.brand+' <em>'+S.brandEm+'</em></a>';
    // Desktop nav links
    if (!opts.hideLinks){
      html += '<nav class="tb-links" aria-label="Main navigation">';
      html += '<a class="tb-link" href="'+prefix+'index.html">'+S.home+'</a>';
      html += '<a class="tb-link" href="'+prefix+'about.html">'+S.about+'</a>';
      html += '<a class="tb-link" href="'+prefix+'planner.html">'+S.planner+'</a>';
      html += '<a class="tb-link" href="'+prefix+'materials/index.html">'+S.hub+'</a>';
      html += '<a class="tb-link" href="'+prefix+'contact.html">'+S.contact+'</a>';
      html += '</nav>';
    }
    html += '<div class="tb-spacer"></div>';
    // Controls: language + theme (desktop)
    html += '<div class="tb-controls">';
    html += '<div class="tb-toggle" role="group" aria-label="Language">';
    html += '<button data-set-lang="ru"'+(lang==='ru'?' class="active"':'')+'>RU</button>';
    html += '<button data-set-lang="en"'+(lang==='en'?' class="active"':'')+'>EN</button>';
    html += '</div>';
    html += '<div class="tb-toggle" role="group" aria-label="Theme">';
    html += '<button data-set-theme="light"'+(theme==='light'?' class="active"':'')+'>'+S.themeLight+'</button>';
    html += '<button data-set-theme="dark"'+(theme==='dark'?' class="active"':'')+'>'+S.themeDark+'</button>';
    html += '</div>';
    html += '</div>';
    // Burger button
    if (!opts.hideLinks){
      html += '<button class="tb-burger" aria-label="Меню" aria-expanded="false" aria-controls="tb-drawer">';
      html += '<span></span><span></span><span></span>';
      html += '</button>';
    }
    html += '</div>';
    // Mobile drawer
    if (!opts.hideLinks){
      html += '<div class="tb-drawer" id="tb-drawer" role="dialog" aria-label="Navigation menu">';
      html += '<a href="'+prefix+'index.html">'+S.home+'</a>';
      html += '<a href="'+prefix+'about.html">'+S.about+'</a>';
      html += '<a href="'+prefix+'planner.html">'+S.planner+'</a>';
      html += '<a href="'+prefix+'materials/index.html">'+S.hub+'</a>';
      html += '<a href="'+prefix+'contact.html">'+S.contact+'</a>';
      html += '<div class="tb-drawer-controls">';
      html += '<div class="tb-toggle" role="group" aria-label="Language">';
      html += '<button data-set-lang="ru"'+(lang==='ru'?' class="active"':'')+'>RU</button>';
      html += '<button data-set-lang="en"'+(lang==='en'?' class="active"':'')+'>EN</button>';
      html += '</div>';
      html += '<div class="tb-toggle" role="group" aria-label="Theme">';
      html += '<button data-set-theme="light"'+(theme==='light'?' class="active"':'')+'>'+S.themeLight+'</button>';
      html += '<button data-set-theme="dark"'+(theme==='dark'?' class="active"':'')+'>'+S.themeDark+'</button>';
      html += '</div>';
      html += '</div>';
      html += '</div>';
    }
    return html;
  }

  function getBurgerPrefix(){
    var bar = document.querySelector('.topbar');
    return bar ? (bar.getAttribute('data-link-prefix') || '') : '';
  }

  function refreshTopbar(){
    var existing = document.querySelector('.topbar');
    if (existing){
      var prefix = existing.getAttribute('data-link-prefix') || '';
      var hideLinks = existing.getAttribute('data-hide-links') === 'true';
      var open = existing.getAttribute('data-menu-open') !== null;
      // Replace topbar
      var tmp = document.createElement('div');
      tmp.innerHTML = buildTopbarHTML({linkPrefix:prefix, hideLinks:hideLinks});
      var fresh = tmp.firstChild;
      fresh.setAttribute('data-link-prefix', prefix);
      if (hideLinks) fresh.setAttribute('data-hide-links','true');
      if (open) fresh.setAttribute('data-menu-open','');
      existing.replaceWith(fresh);
      // Replace drawer
      var oldDrawer = document.getElementById('tb-drawer');
      var newDrawer = tmp.querySelector('.tb-drawer');
      if (oldDrawer && newDrawer){
        if (open) newDrawer.classList.add('open');
        oldDrawer.replaceWith(newDrawer);
      }
    }
  }

  function injectTopbar(){
    var slot = document.getElementById('topbar-here');
    if (!slot) return;
    var prefix = slot.getAttribute('data-link-prefix') || '';
    var hideLinks = slot.getAttribute('data-hide-links') === 'true';
    var tmp = document.createElement('div');
    tmp.innerHTML = buildTopbarHTML({linkPrefix:prefix, hideLinks:hideLinks});
    var bar = tmp.firstChild;
    bar.setAttribute('data-link-prefix', prefix);
    if (hideLinks) bar.setAttribute('data-hide-links','true');
    // Insert topbar
    slot.replaceWith(bar);
    // Insert drawer after topbar
    var drawer = tmp.querySelector('.tb-drawer');
    if (drawer) bar.insertAdjacentElement('afterend', drawer);
  }

  // Burger toggle
  document.addEventListener('click', function(ev){
    var t = ev.target;
    var burger = t && t.closest && t.closest('.tb-burger');
    if (burger){
      var bar = document.querySelector('.topbar');
      var drawer = document.getElementById('tb-drawer');
      var open = bar && bar.hasAttribute('data-menu-open');
      if (open){
        bar && bar.removeAttribute('data-menu-open');
        drawer && drawer.classList.remove('open');
        burger.setAttribute('aria-expanded','false');
        document.body.style.overflow = '';
      } else {
        bar && bar.setAttribute('data-menu-open','');
        drawer && drawer.classList.add('open');
        burger.setAttribute('aria-expanded','true');
        document.body.style.overflow = 'hidden';
      }
      return;
    }
    // Close drawer when clicking a nav link inside it
    if (t && t.closest && t.closest('.tb-drawer') && t.tagName === 'A'){
      var bar2 = document.querySelector('.topbar');
      var drawer2 = document.getElementById('tb-drawer');
      bar2 && bar2.removeAttribute('data-menu-open');
      drawer2 && drawer2.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Event delegation for toggle buttons
  document.addEventListener('click', function(ev){
    var t = ev.target;
    if (t && t.matches && t.matches('button[data-set-theme]')) setTheme(t.getAttribute('data-set-theme'));
    if (t && t.matches && t.matches('button[data-set-lang]'))  setLang(t.getAttribute('data-set-lang'));
  });

  // ============================================================
  // 5. Sidebar mobile toggle
  // ============================================================
  function injectSidebarToggle(){
    var main = document.querySelector('.main');
    var side = document.querySelector('aside.side');
    if (!main || !side) return;

    // Toggle button inside main content
    var btn = document.createElement('button');
    btn.className = 'sidebar-toggle-btn';
    btn.setAttribute('aria-label', 'Открыть навигацию');
    btn.innerHTML = '☰ Навигация по материалам';
    main.insertBefore(btn, main.firstChild);

    // Close button inside sidebar panel
    var closeBtn = document.createElement('button');
    closeBtn.className = 'side-close-btn';
    closeBtn.setAttribute('aria-label', 'Закрыть');
    closeBtn.innerHTML = '✕';
    side.insertBefore(closeBtn, side.firstChild);

    // Backdrop overlay — inserted BEFORE the sidebar in DOM so sidebar paints on top naturally
    var overlay = document.createElement('div');
    overlay.className = 'side-overlay';
    side.parentNode.insertBefore(overlay, side);

    function openSide(){
      overlay.classList.add('open');
      side.classList.add('mobile-open');
      document.body.style.overflow = 'hidden';
    }
    function closeSide(){
      side.classList.remove('mobile-open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
    btn.addEventListener('click', openSide);
    closeBtn.addEventListener('click', closeSide);
    overlay.addEventListener('click', closeSide);
    side.addEventListener('click', function(ev){
      if (ev.target && ev.target.tagName === 'A') closeSide();
    });
  }

  // ============================================================
  // 6. Init on DOMContentLoaded
  // ============================================================
  document.addEventListener('DOMContentLoaded', function(){
    injectTopbar();
    var slot = document.getElementById('sidebar-here');
    if (slot) {
      var active = slot.getAttribute('data-active') || 'index.html';
      var wrapper = document.createElement('div');
      wrapper.innerHTML = buildSidebarHTML(active);
      var sidebar = wrapper.firstChild;
      sidebar.setAttribute('data-active', active);
      slot.replaceWith(sidebar);
      injectSidebarToggle();
    }
  });
})();
