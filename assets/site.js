/* Shared renderer. Personalize site-data.js instead of this file. No build step. */
(() => {
  const site = window.SITE;
  const root = new URL('../', document.currentScript.src);
  const page = document.body.dataset.page || 'about';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const href = value => {
    const u = new URL(value, root);
    return ['http:', 'https:', 'file:', 'mailto:'].includes(u.protocol) ? esc(u.href) : '#';
  };
  const route = name => href(name === 'about' ? (root.protocol === 'file:' ? 'index.html' : './') : `${name}/${root.protocol === 'file:' ? 'index.html' : ''}`);
  const fullName = `${site.firstName} ${site.lastName}`;
  const icons = {
    email: '<path d="M2 4h20v16H2V4zm2 2 8 6 8-6H4zm16 3-8 6-8-6v9h16V9z"/>',
    scholar: '<path d="m12 2 12 7-12 7L0 9l12-7zm-7 12 7 4 7-4v5c-4 4-10 4-14 0v-5z"/>',
    github: '<path d="M12 .8A11.2 11.2 0 0 0 8.5 22.6c.6.1.8-.2.8-.6v-2.2c-3.4.7-4.1-1.4-4.1-1.4-.6-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.7 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.4-5.5-6.1 0-1.4.5-2.5 1.2-3.3-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.5 1.3a12 12 0 0 1 6.4 0c2.5-1.6 3.5-1.3 3.5-1.3.7 1.7.3 3 .2 3.3.7.8 1.2 1.9 1.2 3.3 0 4.7-2.8 5.8-5.5 6.1.4.4.8 1.1.8 2.2V22c0 .4.2.7.8.6A11.2 11.2 0 0 0 12 .8z"/>',
    linkedin: '<path d="M2 2h20v20H2V2zm4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm-2 2v10h4V10H4zm6 0v10h4v-5c0-3 3-3 3 0v5h3v-6c0-5-5-5-6-3v-1h-4z"/>',
    moon: '<path d="M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12z"/>',
    menu: '<path d="M3 5h18v2H3V5zm0 6h18v2H3v-2zm0 6h18v2H3v-2z"/>',
    institution: '<path d="m12 2 11 5v2H1V7l11-5zM3 11h3v8H3v-8zm5 0h3v8H8v-8zm5 0h3v8h-3v-8zm5 0h3v8h-3v-8zM1 20h22v2H1v-2z"/>',
    pdf: '<path d="M4 1h10v7h7v15H4V1zm12 0 5 5h-5V1z"/><text x="5.4" y="19" font-family="Arial,sans-serif" font-size="7" font-weight="bold" fill="var(--bg)">PDF</text>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
  const nameHTML = `<strong>${esc(site.firstName)}</strong> ${esc(site.lastName)}`;
  document.title = `${page === 'about' ? '' : page.replace('-', ' ') + ' | '}${fullName}`;
  document.querySelector('meta[name="description"]').content = site.description;
  document.body.classList.toggle('home', page === 'about');
  document.getElementById('header').innerHTML = `<div class="topbar"><div class="container nav-inner"><a class="brand" href="${route('about')}">${nameHTML}</a><button class="mobile-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="main-menu">${icon('menu')}</button><nav class="menu" id="main-menu" aria-label="Main navigation">${[['about','about'],['publications','publications'],['cv','cv'],['lecture-notes','notes']].map(([id,label]) => id === 'cv'
  ? `<a href="${href(site.cvPDF)}" download>${label}</a>`
  : `<a href="${route(id)}"${page === id ? ' aria-current="page"' : ''}>${label}</a>`).join('')}<button class="theme-toggle" aria-label="Change color theme" title="Change color theme">${icon('moon')}</button></nav></div></div>`;
  function paper(p) {
    const authors = p.authors.map(a => `<span${a === fullName ? ' class="me"' : ''}>${esc(a)}</span>`).join(', ');
    return `<article class="publication"><img class="publication-image" src="${href(p.image)}" alt="${esc(p.imageAlt || 'Paper illustration')}"><div><h3 class="paper-title">${esc(p.title)}</h3><p class="authors">${authors}</p><p class="venue">${esc(p.venue)}, ${esc(p.year)}</p><div class="paper-links">${(p.links || []).map(l => `<a class="outline-button" href="${href(l.url)}">${esc(l.label)}</a>`).join('')}</div></div></article>`;
  }
  function socials() {
    const links = [['email','Email',`mailto:${site.email}`],['scholar','Google Scholar',site.scholar],['github','GitHub',site.github],['linkedin','LinkedIn',site.linkedin]].filter(x => x[2]);
    return `<div class="social"><div class="social-links">${links.map(([id,label,url]) => `<a href="${href(url)}" aria-label="${label}">${icon(id)}<span>${label}</span></a>`).join('')}</div><p class="contact-note">${esc(site.contactText)}</p></div>`;
  }
  let content = '';
  if (page === 'about') {
    content = `<h1>${nameHTML}</h1><div class="biography"><aside class="profile"><img src="${href(site.photo)}" alt="Portrait of ${esc(fullName)}"></aside>${site.biography.map(p => `<p>${p}</p>`).join('')}</div><h2 class="selected-heading"><a href="${route('publications')}">selected publications</a></h2>${site.publications.filter(p => p.selected).map(paper).join('')}${socials()}`;
  } else if (page === 'publications') {
    const years = [...new Set(site.publications.map(p => p.year))].sort((a,b) => Number(b)-Number(a));
    content = `<h1>publications</h1>${years.map(year => `<section aria-labelledby="year-${esc(year)}"><h2 class="year-heading" id="year-${esc(year)}">${esc(year)}</h2>${site.publications.filter(p => p.year === year).map(paper).join('')}</section>`).join('')}`;
  } else if (page === 'cv') {
    content = `<div class="page-heading"><h1>cv</h1><a class="pdf-link" href="${href(site.cvPDF)}" aria-label="Download CV as PDF" title="Download CV as PDF">${icon('pdf')}</a></div>${site.cv.map((section,i) => `<section class="cv-card" aria-labelledby="cv-${i}"><h2 id="cv-${i}" style="margin:0 0 24px;font-size:28px">${esc(section.title)}</h2>${section.entries.map(e => `<div class="cv-row"><div class="year-cell"><span class="year-badge">${esc(e.year)}</span></div><div><p class="cv-role">${esc(e.title)}</p><p class="institution">${icon('institution')}<span>${esc(e.institution)}</span></p>${e.detail ? `<p class="cv-detail">${esc(e.detail)}</p>` : ''}</div></div>`).join('')}</section>`).join('')}`;
  } else if (page === 'lecture-notes') {
    content = `<h1>lecture notes</h1><p class="notes-intro">${esc(site.lectureNotesIntro)}</p>${site.lectureNotes.map(n => `<article class="note-card"><a class="note-icon" href="${href(n.pdf)}" aria-label="Read ${esc(n.title)} as PDF">${icon('pdf')}</a><div><h2 class="note-title"><a href="${href(n.pdf)}">${esc(n.title)}</a></h2><p>${esc(n.description)}</p><p class="note-meta">${esc(n.term)} · Updated ${esc(n.updated)}</p><a class="outline-button" href="${href(n.pdf)}">Read notes · PDF</a></div></article>`).join('')}`;
  }
  document.getElementById('content').innerHTML = content;
  document.getElementById('footer').innerHTML = `<div class="footer"><div class="container">© Copyright ${new Date().getFullYear()} ${esc(fullName)}. Hosted by <a href="https://pages.github.com/">GitHub Pages</a>. Last updated: ${esc(site.updated)}.</div></div>`;
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('academic-theme') || 'light'; } catch (_) {}
  document.documentElement.dataset.theme = savedTheme;
  document.querySelector('.theme-toggle').addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('academic-theme', theme); } catch (_) {}
  });
  document.querySelector('.mobile-toggle').addEventListener('click', event => {
    const open = document.getElementById('main-menu').classList.toggle('open');
    event.currentTarget.setAttribute('aria-expanded', String(open));
    event.currentTarget.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
})();
