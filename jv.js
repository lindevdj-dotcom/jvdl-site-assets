/* jv.js v3.0.1 - built from i18n-injection.html */
(function () {
  var VERSION = '3.0.1';
  // >>> EXHIBITION LINK: change this one constant when the 3D gallery is live (Cloudflare Pages) <<<
  var EXPO_URL = 'https://jvdl-tentoonstelling.lindevdj.workers.dev';
  var BANNER = 'https://static1.squarespace.com/static/6544cee3d80e4a7608fcc468/t/6b05f8bdd8fcec090b2bc559/1795553469741/home-header-3d.jpg';
  var SLUGS = ['seniorenvoetbal', 'jeugdvoetbal', 'vrouwenvoetbal', 'schaatsen', 'hardlopen'];
  var T = {
    nl: { prev: 'Vorige', next: 'Volgende', skip: 'Ga naar inhoud', full: 'Volledige grootte weergeven', open: 'Menu openen', close: 'Menu sluiten', back: 'Terug naar', all: 'Alle projecten', aria: 'Projecten', switchLabel: 'Taal', gallery: 'Galerie', lbClose: 'Sluiten',
          names: { 'seniorenvoetbal': 'Seniorenvoetbal', 'jeugdvoetbal': 'Jeugdvoetbal', 'vrouwenvoetbal': 'Vrouwenvoetbal', 'schaatsen': 'Schaatsen', 'hardlopen': 'Hardlopen' },
          alt: 'Logo van Johan van der Linde Photography in 3D onder stadionlicht' },
    en: { prev: 'Previous', next: 'Next', skip: 'Skip to content', full: 'View full size', open: 'Open menu', close: 'Close menu', back: 'Back to', all: 'All projects', aria: 'Projects', switchLabel: 'Language', gallery: 'Gallery', lbClose: 'Close',
          names: { 'seniorenvoetbal': 'Senior Football', 'jeugdvoetbal': 'Youth Football', 'vrouwenvoetbal': "Women's Football", 'schaatsen': 'Speed Skating', 'hardlopen': 'Running' },
          alt: 'Johan van der Linde Photography logo in 3D under stadium floodlights' }
  };
  // EN title/description for the bilingual project pages (NL values are in the Squarespace SEO panel)
  var SEO = {
    'seniorenvoetbal': { nl: ['Seniorenvoetbal fotografie — Johan van der Linde Photography', 'Wedstrijdfotografie van eerste en tweede elftallen: duels, reddingen en goals van dichtbij vastgelegd.'],
                         en: ['Senior Football Photography — Johan van der Linde Photography', 'Match-day photography of first and second teams: duels, saves and goals captured up close.'] },
    'jeugdvoetbal': { nl: ['Jeugdvoetbal fotografie — Johan van der Linde Photography', "Foto's van jeugdteams, van de jongste spelers tot onder 19: talent, passie en plezier in het spel."],
                        en: ['Youth Football Photography — Johan van der Linde Photography', 'Photos of youth teams from the youngest players to under-19s: talent, passion and the joy of the game.'] },
    'vrouwenvoetbal': { nl: ['Vrouwenvoetbal fotografie — Johan van der Linde Photography', 'Snelheid, techniek en teamgeest: fotografie van vrouwen- en meisjesvoetbal in Groningen en het noorden.'],
                         en: ["Women's Football Photography — Johan van der Linde Photography", "Speed, skill and team spirit: women's and girls' football photography in Groningen and the north."] },
    'schaatsen': { nl: ['Schaatsfotografie — Johan van der Linde Photography', 'Lange lijnen, lage houding en pure snelheid: schaatsfotografie bij Kardinge in Groningen.'],
                       en: ['Speed Skating Photography — Johan van der Linde Photography', 'Long lines, low positions and pure speed: speed skating photography at Kardinge, Groningen.'] },
    'hardlopen': { nl: ['Hardloopfotograaf Groningen — Johan van der Linde Photography', 'Hardloopfotografie bij wedstrijden en stadsloopjes: kopgroepen, tempo en doorzettingsvermogen op het juiste moment vastgelegd.'],
                   en: ['Running Photography — Johan van der Linde Photography', 'Running photography at races and city runs: lead packs, pace and perseverance captured at the decisive moment.'] }
  };
  // Dictionary: [nl, en, optional extra EN spellings that must map back to nl]
  var D = {
    all: [
      ['Volg me op social media', 'Follow me on social', ['Follow Us on Social']], ['E-MAIL', 'EMAIL'], ['INSTAGRAM', 'INSTAGRAM'],
      ['Ga naar inhoud', 'Skip to content', ['Doorgaan naar inhoud']],
      ['Deze site gebruikt cookies die nodig zijn om de site te laten werken, en met jouw toestemming anonieme statistieken. Lees de privacyverklaring.', 'This site uses cookies that are needed to make the site work and, with your consent, anonymous statistics. Read the privacy policy.'],
      ['Akkoord', 'Accept'], ['Tentoonstelling', 'Exhibition'], ['Alleen noodzakelijk', 'Necessary only'], ['Neem contact op', 'Get in touch']
    ],
    privacy: [],
    tentoonstelling: [
      ['Virtuele tentoonstelling', 'Virtual exhibition'], ['Licht in twee werelden', 'Light in two worlds'],
      ["Loop zelf door mijn 3D-tentoonstelling met 89 foto's: een portretvleugel en een landschapsvleugel. Het beste op een computer met toetsenbord en muis, of op een iPad met aanraking.", 'Walk through my 3D exhibition of 89 photographs: a portrait wing and a landscape wing. Best on a computer with keyboard and mouse, or on an iPad with touch.'],
      ['Betreed de tentoonstelling', 'Enter the exhibition'], ['Opent in een nieuw tabblad.', 'Opens in a new tab.']
    ],
    home: [
      ['Sportfotografie', 'Sports Photography'],
      ["Actiefoto's vol energie en emotie – van voetbal tot hardlopen, tennis en wielrennen. Ik leg jouw sportmoment vast zoals het voelt: rauw, snel en onvergetelijk.", 'Action photos full of energy and emotion – from football to running, tennis and cycling. I capture your sports moment the way it feels: raw, fast and unforgettable.'],
      ['Neem contact op', 'Get in touch'], ['Seizoen', 'Season'], ['Nu boeken', 'Now booking'],
      ['Voetbal', 'Football'], ["Wedstrijdverslagen, team- en spelersfoto's, van jeugd tot senioren.", 'Match reports, team and player shots, youth to senior.'],
      ['Hardlopen', 'Running'], ['Wedstrijden en evenementen, elke loper op het beslissende moment.', 'Races and events, every runner at the decisive moment.'],
      ['Wielrennen', 'Cycling'], ['Snelheid, inspanning en sfeer langs het parcours.', 'Speed, effort and atmosphere along the course.'],
      ['Tennis', 'Tennis'], ['Concentratie en kracht, punt na punt.', 'Concentration and power, point after point.'],
      ['Schaatsen', 'Skating'], ['Snelle lijnen en scherpe details op het ijs.', 'Fast lines and sharp details on the ice.'],
      ['Recente', 'Recent'], ['hoogtepunten', 'highlights'], ['Een selectie van dit seizoen – de momenten die de wedstrijd maken.', 'A selection from this season – the moments that make the match.'],
      ['Jonge voetballer neemt de bal aan', 'Youth football player controlling the ball']
    ],
    contact: [
      ['Laten we samenwerken', "Let's work together"],
      ['Op zoek naar een fotograaf voor jouw sportmoment? Neem contact op via het formulier hieronder of mail direct naar', 'Looking for a photographer for your sports moment? Use the form below or email me directly at'],
      ['. Ik ben Johan van der Linde, gevestigd in Appingedam, en reageer meestal binnen 48 uur.', ". I'm Johan van der Linde, based in Appingedam, and I usually reply within 48 hours."],
      ['Naam', 'Name'], ['Voornaam', 'First name'], ['Achternaam', 'Last name'], ['E-mail', 'Email'], ['Telefoon', 'Phone'], ['Onderwerp', 'Subject'], ['Bericht', 'Message'],
      ['(vereist)', '(required)'], ['Verzenden', 'Send'], ['Bedankt voor je bericht.', 'Thank you for your message.']
    ],
    portfolio: [
      ['Het werk spreekt voor zich', 'Our work speaks for itself'],
      ['Voetbal, jeugdteams en schaatsen. Kies een categorie om de foto\'s te bekijken.', 'Football, youth teams and speed skating. Pick a category to see the photos.', ['Voetbal, jeugdteams en schaatsen. Kies een categorie en klik op een foto om hem groot te bekijken.', 'Football, youth teams and speed skating. Pick a category and click any photo to see it large.', 'Football, youth teams and speed skating. Pick a category and click through to see the full set of photos.']],
      ['Seniorenvoetbal', 'Senior Football'], ['Jeugdvoetbal', 'Youth Football'], ['Vrouwenvoetbal', "Women's Football"], ['Schaatsen', 'Speed Skating'], ['Hardlopen', 'Running']
    ],
    project: [
      ['Seniorenvoetbal', 'Senior football', ['Senior Football']],
      ['Wedstrijddagen met het eerste en tweede elftal. Duels, reddingen en doelpunten, van dichtbij en op het juiste moment vastgelegd.', 'Match days with the first and second team. Duels, saves and goals, captured up close and in the moment.'],
      ['Jeugdvoetbal', 'Youth football', ['Youth Football']], ['Van de jongste teams tot onder 19. Talent, passie en puur plezier in het spel.', 'From the youngest teams to under-19s. Talent, passion and the pure joy of the game.'],
      ['Vrouwenvoetbal', "Women's football", ["Women's Football"]], ['Snelheid, techniek en teamgeest. De vrouwen- en meisjesteams in volle actie.', "Speed, skill and team spirit. The women's and girls' teams in full flow."],
      ['Schaatsen', 'Speed skating', ['Speed Skating']], ['Lange lijnen, lage houding en pure snelheid op het ijs bij Kardinge.', 'Long lines, low positions and pure speed on the ice at Kardinge.'],
      ['Hardlopen', 'Running'], ['Kopgroepen, tempo en doorzettingsvermogen op straat, op het juiste moment vastgelegd.', 'Lead packs, pace and perseverance on the road, captured at the decisive moment.']
    ]
  };

  // ---- route + language ----
  var path = location.pathname.replace(/\/$/, '');
  var m = path.match(/^\/(en-)?(home|portfolio|contact|privacy|tentoonstelling)(?:\/([a-z0-9-]+))?$/);
  if (!m) return;
  var page = m[2], slug = m[3] || '';
  if (m[1] && slug) return;
  if (slug && (page !== 'portfolio' || SLUGS.indexOf(slug) < 0)) return;
  var isProj = !!slug;
  function store(v) { try { if (v) localStorage.setItem('jv-lang', v); else return localStorage.getItem('jv-lang'); } catch (e) {} }
  var lang, q = (location.search.match(/[?&]lang=(nl|en)\b/) || [])[1];
  if (isProj) lang = q === 'en' ? 'en' : 'nl';          // project pages: one URL, two languages
  else {
    lang = m[1] ? 'en' : 'nl';
    if (page === 'portfolio' && !m[1] && q === 'en') { location.replace('/en-portfolio'); return; }  // EN overview has its own URL
  }
  store(lang);
  var t = T[lang];
  // explicit=true -> project URLs get ?lang=nl too (language switch, hreflang)
  function url(pg, sl, l, explicit) {
    if (pg === 'portfolio' && sl) return '/portfolio/' + sl + (l === 'en' || explicit ? '?lang=' + l : '');
    return (l === 'en' ? '/en-' : '/') + pg;
  }

  // ---- html lang; project pages: hreflang + title/description (other pages have them statically in Squarespace) ----
  document.documentElement.setAttribute('lang', lang);
  if (page !== 'privacy') document.documentElement.classList.add('jv-banner-page'); else document.documentElement.classList.add('jv-privacy');
  if (page === 'tentoonstelling') document.documentElement.classList.add('jv-expopage');
if (page === 'portfolio' && !m[1]) document.documentElement.classList.add('jv-lh1');
  if (isProj) {
    document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(function (l) { l.parentNode.removeChild(l); });  // collection-level hreflang belongs to the overview only
    if (lang === 'en') {
      var seo = SEO[slug].en; document.title = seo[0];
      var md = document.querySelector('meta[name="description"]');
      if (!md) { md = document.createElement('meta'); md.name = 'description'; document.head.appendChild(md); }
      md.content = seo[1];
      [['property', 'og:title', seo[0]], ['property', 'og:description', seo[1]], ['name', 'twitter:title', seo[0]], ['name', 'twitter:description', seo[1]]].forEach(function (x) { var e = document.querySelector('meta[' + x[0] + '="' + x[1] + '"]'); if (e) e.setAttribute('content', x[2]); });
    }
  }
  // ---- structured data (JSON-LD): fill in telephone / Flickr later ----
  (function () {
    var B = 'https://www.johanvanderlindephotography.com';
    var ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Photographer', '@id': B + '/#business', name: 'Johan van der Linde Photography', url: B + '/', image: BANNER,
        description: lang === 'en' ? "Sports photographer in Appingedam: football, youth football, women's football, speed skating and running in Groningen and the north of the Netherlands." : 'Sportfotograaf in Appingedam: voetbal, jeugdvoetbal, vrouwenvoetbal, schaatsen en hardlopen in Groningen en het noorden.',
        email: (window.__jv && window.__jv.email) || undefined,
        address: { '@type': 'PostalAddress', addressLocality: 'Appingedam', addressRegion: 'Groningen', addressCountry: 'NL' },
        areaServed: { '@type': 'AdministrativeArea', name: 'Groningen' },
        knowsLanguage: ['nl', 'en'], founder: { '@id': B + '/#johan' },
        sameAs: ['https://www.instagram.com/jvdl_photography/', 'https://www.flickr.com/photos/64765071@N03/albums'] },
      { '@type': 'Person', '@id': B + '/#johan', name: 'Johan van der Linde', jobTitle: lang === 'en' ? 'Sports photographer' : 'Sportfotograaf', worksFor: { '@id': B + '/#business' },
        sameAs: ['https://www.instagram.com/jvdl_photography/'] }
    ] };
    var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.text = JSON.stringify(ld); document.head.appendChild(sc);
  })();

  // ---- dictionary lookup (case-sensitive, apostrophes normalised) ----
  function nz(s) { return s.replace(/’/g, "'").replace(/\s+/g, ' ').trim(); }
  var MAP = {};
  function addAll(list) {
    list.forEach(function (p) {
      if (lang === 'en') { MAP[nz(p[0])] = p[1]; MAP[nz(p[1])] = p[1]; (p[2] || []).forEach(function (v) { MAP[nz(v)] = p[1]; }); }
      else { MAP[nz(p[1])] = p[0]; MAP[nz(p[0])] = p[0]; (p[2] || []).forEach(function (v) { MAP[nz(v)] = p[0]; }); }
    });
  }
  addAll(D.all); addAll(D[isProj ? 'project' : page]);
  function tr(s) { var k = nz(s); return Object.prototype.hasOwnProperty.call(MAP, k) ? MAP[k] : null; }
  function translate() {
    var w = document.createTreeWalker(document.body, 4, { acceptNode: function (n) {
      var p = n.parentElement; return (!p || p.closest('script,style,noscript,textarea,.jv-lang,.jv-pager')) ? 2 : 1; } });
    var n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (n) {
      var v = n.nodeValue; if (!v.trim()) return;
      var r = tr(v); if (r === null || nz(v) === r) return;
      var lead = v.match(/^\s*/)[0], trail = v.match(/\s*$/)[0];
      n.nodeValue = lead + r + trail;
    });
    document.querySelectorAll('img[alt]').forEach(function (i) { var r = tr(i.alt); if (r !== null && i.alt !== r) i.alt = r; });
  }

  // ---- page furniture ----
  function run() {
    if (isProj) document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(function (l) { l.parentNode.removeChild(l); });
if (page === 'portfolio' && !isProj && !m[1]) { document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(function (l) { l.parentNode.removeChild(l); }); [['nl', '/portfolio'], ['en', '/en-portfolio'], ['x-default', '/portfolio']].forEach(function (x) { var l = document.createElement('link'); l.rel = 'alternate'; l.hreflang = x[0]; l.href = 'https://www.johanvanderlindephotography.com' + x[1]; document.head.appendChild(l); }); }  // page-level hreflang of the collection is parsed after this script ran
    document.querySelectorAll('.header-title-logo a, .header-title a, .header-mobile-logo a').forEach(function (a) { a.setAttribute('href', url('home', '', lang)); });

    if (!isProj && page !== 'privacy' && !document.querySelector('.jv-home-banner')) {
      var s = document.getElementById('sections') || document.querySelector('main');
      if (s) {
        var b = document.createElement('div'); b.className = 'jv-home-banner';
        b.innerHTML = '<img src="' + BANNER + '" alt="' + t.alt + '" fetchpriority="high">';
        s.insertBefore(b, s.firstChild);
        var h = document.getElementById('header'), first = s.querySelector('.page-section');
        var fit = function () { b.style.marginTop = (h ? h.offsetHeight : 0) + 'px'; if (first) first.style.setProperty('padding-top', '0px', 'important'); };
        fit(); window.addEventListener('resize', fit); window.addEventListener('load', fit);
      }
    }
    if (isProj && !document.querySelector('.jv-pager')) {
      var i = SLUGS.indexOf(slug), pv = SLUGS[(i + SLUGS.length - 1) % SLUGS.length], nx = SLUGS[(i + 1) % SLUGS.length];
      var pg = document.createElement('nav'); pg.className = 'jv-pager'; pg.setAttribute('aria-label', t.aria);
      pg.innerHTML = '<a href="' + url('portfolio', pv, lang) + '"><small>&larr; ' + t.prev + '</small>' + t.names[pv] + '</a>' +
                     '<a href="' + url('portfolio', '', lang) + '"><small>' + t.back + '</small>' + t.all + '</a>' +
                     '<a href="' + url('portfolio', nx, lang) + '"><small>' + t.next + ' &rarr;</small>' + t.names[nx] + '</a>';
      (document.getElementById('sections') || document.querySelector('main')).appendChild(pg);
    }
    if (!document.querySelector('.jv-lang')) {
      var sw = document.createElement('nav'); sw.className = 'jv-lang'; sw.setAttribute('aria-label', t.switchLabel); sw.setAttribute('data-jv-i18n', VERSION);
      var nlEl = lang === 'nl' ? '<span aria-current="true" lang="nl">NL</span>' : '<a href="' + url(page, slug, 'nl', true) + '" hreflang="nl" lang="nl">NL</a>';
      var enEl = lang === 'en' ? '<span aria-current="true" lang="en">EN</span>' : '<a href="' + url(page, slug, 'en', true) + '" hreflang="en" lang="en">EN</a>';
      sw.innerHTML = nlEl + '<i aria-hidden="true">|</i>' + enEl;
      var host = document.querySelector('.header-actions--right, .header-actions');
      if (host) host.insertBefore(sw, host.firstChild); else { sw.className += ' jv-lang-float'; document.body.appendChild(sw); }
      var mb = document.querySelector('.header-display-mobile .header-burger'); // desktop actions are hidden on mobile -> second copy next to the burger
      if (mb && mb.parentNode) mb.parentNode.insertBefore(sw.cloneNode(true), mb);
    }
    if (page === 'portfolio' && !isProj && lang === 'en' && !document.querySelector('.jv-tiles')) tiles();
    update();
  }
  // EN overview: project tiles (images from the portfolio collection JSON), each linking to /portfolio/<slug>?lang=en
  function tiles() {
    var box = document.createElement('nav'); box.className = 'jv-tiles'; box.setAttribute('aria-label', t.aria);
    var s = document.getElementById('sections') || document.querySelector('main');
    var first = s && s.querySelector('.page-section');
    if (!first) return;
    first.parentNode.insertBefore(box, first.nextSibling);
    fetch('/portfolio?format=json').then(function (r) { return r.json(); }).then(function (j) {
      var by = {}; (j.items || []).forEach(function (i) { by[i.urlId] = i; });
      SLUGS.forEach(function (sl) {
        var it = by[sl]; if (!it) return;
        var a = document.createElement('a'); a.href = url('portfolio', sl, 'en');
        a.innerHTML = '<img loading="lazy" src="' + it.assetUrl + '?format=750w" alt="' + t.names[sl] + ' photography"><span>' + t.names[sl] + '</span>';
        box.appendChild(a);
      });
    }).catch(function () {
      SLUGS.forEach(function (sl) { var a = document.createElement('a'); a.href = url('portfolio', sl, 'en'); a.innerHTML = '<span style="position:static;display:block">' + t.names[sl] + '</span>'; box.appendChild(a); });
    });
  }

  var SKIP = /^(doorgaan naar inhoud|ga naar inhoud|skip to content)$/i, FULL = /^(volledige grootte weergeven|view full size)$/i;
  function sys() {
    document.querySelectorAll('.header-skip-link, a[href="#page"]').forEach(function (a) { if (SKIP.test(a.textContent.trim()) && a.textContent.trim() !== t.skip) a.textContent = t.skip; });
    document.querySelectorAll('.gallery-grid-lightbox-link, .gallery-grid-lightbox-link *').forEach(function (e) { if (e.children.length === 0 && FULL.test(e.textContent.trim()) && e.textContent.trim() !== t.full) e.textContent = t.full; });
    document.querySelectorAll('[aria-label]').forEach(function (e) {
      var a = e.getAttribute('aria-label') || ''; if (!/menu (openen|sluiten)|(open|close) menu/i.test(a)) return;
      var want = /openen|open/i.test(a) ? t.open : t.close; if (a !== want) e.setAttribute('aria-label', want);
    });
  }
  function rewriteLinks() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      if (a.closest('.jv-lang')) return;
      var u; try { u = new URL(a.getAttribute('href'), location.origin); } catch (e) { return; }
      if (u.origin !== location.origin) return;
      var p = u.pathname.replace(/\/$/, ''), mm = p.match(/^\/(en-)?(home|portfolio|contact|privacy|tentoonstelling)$/), target = null;
      if (mm) target = url(mm[2], '', lang);
      else if (/^\/portfolio\/[a-z0-9-]+$/.test(p) && !a.closest('.jv-pager')) target = url('portfolio', p.split('/')[2], lang);
      if (target && a.getAttribute('href') !== target) a.setAttribute('href', target);
    });
  }
  function flickr() {
var U = 'https://www.flickr.com/photos/64765071@N03/albums', L = lang === 'en' ? 'View all match albums on Flickr' : 'Bekijk alle wedstrijdalbums op Flickr';
document.querySelectorAll('footer a[href*="instagram.com"]').forEach(function (ig) {
if (ig.parentNode.querySelector('.jv-flickr-f')) return;
var a = document.createElement('a'); a.className = 'jv-flickr-f'; a.href = U; a.target = '_blank'; a.rel = 'noopener'; a.textContent = L;
ig.parentNode.insertBefore(a, ig.nextSibling); ig.parentNode.insertBefore(document.createTextNode('   |   '), a);
});
document.querySelectorAll('footer a.jv-flickr-f').forEach(function (fl) {
if (fl.parentNode.querySelector('.jv-privacy-f')) return;
var pa = document.createElement('a'); pa.className = 'jv-privacy-f'; pa.href = url('privacy', '', lang); pa.textContent = 'Privacy';
fl.parentNode.insertBefore(pa, fl.nextSibling); fl.parentNode.insertBefore(document.createTextNode('   |   '), pa);
});
if (page === 'portfolio' && !isProj && !document.querySelector('.jv-flickr-p')) {
var s = document.getElementById('sections') || document.querySelector('main'), first = s && s.querySelector('.page-section');
if (first) { var p = document.createElement('p'); p.className = 'jv-flickr-p'; p.innerHTML = '<a href="' + U + '" target="_blank" rel="noopener">' + L + ' &rarr;</a>'; first.parentNode.insertBefore(p, first.nextSibling); }
}
}
  var HOMEALT = { 'running-01': ['Groep hardlopers tijdens een stadsloop', 'Group of runners during a city run'], 'running-02': ['Kopgroep hardlopers op een straatloop', 'Lead pack of runners in a street race'], 'running-03': ['Hardloopgroep tijdens een loop van 10 kilometer', 'Pack of runners during a 10 km race'], 'running-04': ['Hardloper alleen aan kop', 'Runner out in front on his own'], 'running-05': ['Drie hardlopers die het tempo hoog houden', 'Three runners pushing the pace'], 'running-06': ['Hardloper in blauw shirt voor een bakstenen gevel', 'Runner in a blue top in front of a brick facade'], 'running-07': ['Hardloopster in zwart tenue', 'Female runner in black kit'], 'running-08': ['Hardloper in oranje shirt rent door de straat', 'Runner in an orange top running down the street'], 'senior-01': ['Aanvoerder dribbelt met de bal over het veld', 'Team captain dribbling the ball across the pitch'], 'senior-03': ['Speler loopt met de bal langs de zijlijn', 'Player running with the ball along the touchline'], 'senior-08': ['Speler controleert de bal bij de hoekvlag', 'Player controlling the ball near the corner flag'], 'senior-09': ['Speler speelt de bal onder druk van een tegenstander', 'Player passing the ball with an opponent closing in'], 'women-08': ['Speelster rent met de bal, achtervolgd door een tegenstander', "Player running with the ball, chased by an opponent"], 'women-09': ['Speelster dribbelt met de bal', 'Player dribbling with the ball'], 'home-senior-02': ['Voetballer met de bal aan de voet op een zonnig veld', 'Football player with the ball at his feet on a sunny pitch'], 'home-women-02': ['Duel om de bal in het vrouwenvoetbal', "Women's football duel for the ball"], 'home-women-06': ['Vrouwenvoetbal: speelster schiet onder druk', "Women's football: player shooting under pressure"], 'home-youth-04': ['Jeugdspelers strijden om de bal', 'Youth players battling for the ball'], 'home-youth-05': ['Jeugdspelers in een duel op het veld', 'Youth players in a duel on the pitch'], 'hero-football-portrait': ['Jonge voetballer neemt de bal aan', 'Youth football player controlling the ball'], 'womens-football-duel': ['Duel om de bal in het vrouwenvoetbal', "Women's football duel for the ball"], 'goalkeeper-save': ['Keeper duikt voor een redding', 'Goalkeeper diving for a save'], 'header-duel': ['Kopduel in de lucht', 'Header duel in the air'], 'volley-shot': ['Volleyschot op het doel', 'Volley shot at goal'], 'goal-celebration': ['Voetballer viert een doelpunt', 'Football player celebrating a goal'], 'dribble': ['Dribbel voorbij een verdediger', 'Dribbling past a defender'], 'tackle': ['Sliding op het veld', 'Sliding tackle on the pitch'], 'speed-skating': ['Schaatser ligt in de bocht', 'Speed skater leaning into the bend'] };
  var PFX = { senior: 'seniorenvoetbal', youth: 'jeugdvoetbal', women: 'vrouwenvoetbal', skating: 'schaatsen', running: 'hardlopen' };
  function alts() {   // file-name alts -> readable alts (replace per photo in Squarespace when real captions exist)
    var i = lang === 'en' ? 1 : 0;
    document.querySelectorAll('#sections img[alt], main img[alt]').forEach(function (img) {
      var a = img.getAttribute('alt') || ''; if (!/\.(jpe?g|png|webp)$/i.test(a)) return;
      var b = a.replace(/\.[a-z]+$/i, ''), mm = b.match(/^([a-z]+)-0*(\d+)$/);
      if (HOMEALT[b]) img.setAttribute('alt', HOMEALT[b][i]);
      else if (mm && PFX[mm[1]]) img.setAttribute('alt', T[lang].names[PFX[mm[1]]] + ' \u2014 ' + (lang === 'en' ? 'photo ' : 'foto ') + mm[2]);
    });
  }
  function h1() {   // one H1 per page: promote the project/overview label (preformatted line) and keep its look
    if (document.querySelector('main h1') || page === 'home' || page === 'contact' || page === 'privacy') return;
    var pre = document.querySelector('main .sqs-html-content pre') || document.querySelector('main .sqs-html-content p');
    if (!pre || pre.closest('.jv-home-banner')) return;
    var cs = getComputedStyle(pre), h = document.createElement('h1'); h.className = pre.className; h.textContent = pre.textContent;
    ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'textTransform', 'color', 'marginTop', 'marginBottom', 'paddingTop', 'paddingBottom'].forEach(function (k) { h.style[k] = cs[k]; });
    h.style.fontFamily = 'Epilogue, sans-serif'; h.style.fontWeight = '400'; pre.parentNode.replaceChild(h, pre);
  }
  function fixes() {
document.querySelectorAll('[aria-label]').forEach(function (e) { if (/^(galerie|gallery)$/i.test(e.getAttribute('aria-label') || '') && e.getAttribute('aria-label') !== t.gallery) e.setAttribute('aria-label', t.gallery); });
document.querySelectorAll('main img').forEach(function (i) { if (!i.getAttribute('alt') && /imgg-demo/.test(i.src)) i.setAttribute('alt', page === 'contact' ? (lang === 'en' ? 'Sample Instagram photo' : 'Voorbeeld van een Instagram-foto') : (lang === 'en' ? 'Sample photo from the Instagram feed' : 'Voorbeeldfoto uit de Instagram-feed')); });
    var open = /^(menu openen|open menu)$/i, close = /^(menu sluiten|close menu)$/i;
    document.querySelectorAll('.js-header-burger-open-title').forEach(function (e) { if (e.textContent.trim() !== t.open) e.textContent = t.open; });
    document.querySelectorAll('.js-header-burger-close-title').forEach(function (e) { if (e.textContent.trim() !== t.close) e.textContent = t.close; });
    document.querySelectorAll('[aria-label],[title]').forEach(function (e) {
      ['aria-label', 'title'].forEach(function (k) { var v = e.getAttribute(k); var mm = v && v.match(/^(\d+) items? in (winkelwagen|winkelwagentje|cart)$/i); if (mm) { var w = mm[1] + (lang === 'en' ? ' items in cart' : ' artikelen in winkelwagen'); if (v !== w) e.setAttribute(k, w); } });
    });
    document.querySelectorAll('a[target="_blank"]').forEach(function (a) { if (!/noopener/.test(a.rel || '')) a.rel = ((a.rel || '') + ' noopener').trim(); });
    document.querySelectorAll('h1').forEach(function (h) { var kids = [].slice.call(h.childNodes); kids.forEach(function (n, k) { if (k > 0 && n.nodeType === 1 && !/\s$/.test(kids[k - 1].textContent) && !/^\s/.test(n.textContent) && !n.querySelector('br') && n.tagName !== 'BR') { var sp = document.createTextNode(' '); h.insertBefore(sp, n); } }); });
    if (page === 'home') document.querySelectorAll('.jvdl-sport').forEach(function (d) {
      if (d.querySelector('.jv-req, .jv-sport-link')) return;
      var h = d.querySelector('h3'); if (!h) return; var k = h.textContent.trim().toLowerCase(), en = lang === 'en';
      var link = /^(voetbal|football)$/.test(k) ? url('portfolio', '', lang) : /^(schaatsen|skating)$/.test(k) ? url('portfolio', 'schaatsen', lang) : /^(hardlopen|running)$/.test(k) ? url('portfolio', 'hardlopen', lang) : null, el = document.createElement(link ? 'a' : 'span');
      if (link) { el.className = 'jv-sport-link'; el.href = link; el.textContent = en ? 'View portfolio' : 'Bekijk portfolio'; } else { el.className = 'jv-req'; el.textContent = en ? 'On request' : 'Op aanvraag'; }
      d.appendChild(el);
    });
  }
  function lightbox() {
var w = document.querySelector('.gallery-lightbox-outer-wrapper'); if (!w) return;
var c = w.querySelector('.gallery-lightbox-close-btn'); if (c && c.getAttribute('aria-label') !== t.lbClose) c.setAttribute('aria-label', t.lbClose);
var b = w.querySelectorAll('.gallery-lightbox-control-btn');
if (b[0] && b[0].getAttribute('aria-label') !== t.prev) b[0].setAttribute('aria-label', t.prev);
if (b[1] && b[1].getAttribute('aria-label') !== t.next) b[1].setAttribute('aria-label', t.next);
}
var FN = { 'Naam': 'Name', 'Voornaam': 'First name', 'Achternaam': 'Last name', 'E-mail': 'Email', 'Telefoon': 'Phone', 'Onderwerp': 'Subject', 'Bericht': 'Message' };
function fnames(s) { var a = s.replace(/\.$/, '').split(/\s*,\s*|\s+en\s+/).map(function (x) { return FN[x.trim()] || x; }); var l = a.pop(); return (a.length ? a.join(', ') + ' and ' : '') + l; }
function formmsg() {
if (lang !== 'en') return;
document.querySelectorAll('.form-field-error, .form-submission-text, .form-submission-html').forEach(function (e) {
var tn = [].slice.call(e.childNodes).filter(function (n) { return n.nodeType === 3 && n.nodeValue.trim(); })[0]; if (!tn) return; var v = tn.nodeValue.trim(), w = null, mm;
if ((mm = v.match(/^Formulier indienen mislukt\. Controleer de volgende informatie:\s*(.*)$/))) w = 'Form submission failed. Please check the following information: ' + fnames(mm[1]) + '.';
else if ((mm = v.match(/^(.+) is vereist\.?$/))) w = fnames(mm[1]) + ' is required.';
else if ((mm = v.match(/^(.+) is geen geldig e-?mailadres\.?$/i)) || /geldig e-?mailadres/i.test(v)) w = 'Please enter a valid email address.';
else if ((mm = v.match(/^Bedankt/))) w = 'Thank you — I’ll reply within 48 hours.';
if (w && w !== v) tn.nodeValue = w;
});
}
function privlink() {   // link the words 'privacyverklaring' / 'privacy policy' at the end of the consent checkbox and the cookie banner
document.querySelectorAll('form label, form .option, .gdpr-cookie-banner .disclaimer-text, .gdpr-cookie-banner p').forEach(function (box) {
if (box.querySelector('a')) return;
var w = document.createTreeWalker(box, 4, null), n, hit = null;
while ((n = w.nextNode())) { if (/(privacyverklaring|privacy policy)\.?\s*$/i.test(n.nodeValue)) { hit = n; break; } }
if (!hit) return;
var mm = hit.nodeValue.match(/^([\s\S]*?)(privacyverklaring|privacy policy)(\.?\s*)$/i); if (!mm) return;
var a = document.createElement('a'); a.href = url('privacy', '', lang); a.target = '_blank'; a.rel = 'noopener'; a.textContent = mm[2]; a.className = 'jv-privacy-l';
var par = hit.parentNode; par.insertBefore(document.createTextNode(mm[1]), hit); par.insertBefore(a, hit); hit.nodeValue = mm[3];
});
}
function expo() { document.querySelectorAll('a.jv-expo-btn').forEach(function (a) { if (a.getAttribute('href') !== EXPO_URL) a.setAttribute('href', EXPO_URL); a.target = '_blank'; a.rel = 'noopener'; }); }
function update() { expo(); rewriteLinks(); sys(); translate(); flickr(); alts(); h1(); fixes(); lightbox(); formmsg(); privlink(); }
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.jv-lang a'); if (a) store(a.getAttribute('lang')); }, true);
  var timer; new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(update, 40); })
    .observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
