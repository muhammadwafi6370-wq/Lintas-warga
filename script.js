let currentFilter = 'all';
let currentSearch = '';
let currentArticle = null;
let bookmarks = JSON.parse(localStorage.getItem('lw_bookmarks') || '[]');

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' });
}
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Baru saja';
  if (mins < 60) return mins + ' menit lalu';
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return hrs + ' jam lalu';
  const days = Math.floor(hrs / 24);
  if (days < 30) return days + ' hari lalu';
  return formatDate(dateStr);
}

function initTheme() {
  const saved = localStorage.getItem('lw_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeBtn(saved);
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('lw_theme', next);
  updateThemeBtn(next);
}
function updateThemeBtn(theme) {
  const btn = document.getElementById('themeBtn');
  if (btn) btn.textContent = theme === 'dark' ? 'Mode Terang' : 'Mode Gelap';
}

function updateClock() {
  const now = new Date();
  const days = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const dateEl = document.getElementById('todayDate');
  if (dateEl) dateEl.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  const clockEl = document.getElementById('liveClock');
  if (clockEl) clockEl.textContent = now.toLocaleTimeString('id-ID', { hour12: false });
}

function renderHero() {
  const featured = ARTICLES.filter(a => a.featured).slice(0, 3);
  const heroMain = featured[0] || ARTICLES[0];
  const heroSide = featured.slice(1, 3);

  const mainEl = document.getElementById('heroMain');
  if (mainEl) {
    mainEl.innerHTML = `
      <img src="${heroMain.image}" alt="${heroMain.imageAlt}" onerror="this.src='https://via.placeholder.com/800x450/c00/fff?text=LINTAS+WARGA'">
      <div class="hero-main-content">
        <span class="cat-badge">${heroMain.category}</span>
        <h1>${heroMain.title}</h1>
        <div class="meta">${heroMain.author} · ${timeAgo(heroMain.publishedAt)}</div>
        <p class="excerpt">${heroMain.excerpt}</p>
      </div>
    `;
    mainEl.addEventListener('click', () => openArticle(heroMain.id));
  }

  const sideEl = document.getElementById('heroSide');
  if (sideEl) {
    sideEl.innerHTML = heroSide.map(a => `
      <div class="hero-card" onclick="openArticle(${a.id})">
        <img src="${a.image}" alt="${a.imageAlt}" onerror="this.src='https://via.placeholder.com/400x200/c00/fff?text=Demo'">
        <div class="hero-card-content">
          <div class="cat-badge">${a.category}</div>
          <h3>${a.title}</h3>
          <div class="meta">${a.author} · ${timeAgo(a.publishedAt)}</div>
        </div>
      </div>
    `).join('');
  }
}

function renderTicker() {
  const el = document.getElementById('tickerText');
  if (el) {
    const headlines = ARTICLES.slice(0, 8).map(a => a.title).join('  •  ');
    el.textContent = headlines + '  •  ';
  }
}

function renderNewsGrid() {
  let filtered = ARTICLES.filter(a => {
    const catOk = currentFilter === 'all' || a.category === currentFilter;
    const searchOk = currentSearch === '' || a.title.toLowerCase().includes(currentSearch.toLowerCase()) || a.excerpt.toLowerCase().includes(currentSearch.toLowerCase());
    return catOk && searchOk;
  });

  const grid = document.getElementById('newsGrid');
  if (!grid) return;

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="color: var(--gray-600); text-align: center; padding: 40px 0; grid-column: 1/-1;">Tidak ada berita yang cocok.</p>';
  } else {
    grid.innerHTML = filtered.map(a => `
      <article class="news-card" onclick="openArticle(${a.id})">
        <img src="${a.image}" alt="${a.imageAlt}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x250/c00/fff?text=Demo'">
        <div class="news-card-body">
          <div class="cat">${a.category}</div>
          <h3>${a.title}</h3>
          <p class="excerpt">${a.excerpt}</p>
          <div class="meta">${a.author} · ${timeAgo(a.publishedAt)}</div>
        </div>
      </article>
    `).join('');
  }

  const titleEl = document.getElementById('sectionTitle');
  if (titleEl) titleEl.textContent = currentFilter === 'all' ? 'Berita Terbaru' : `Berita ${currentFilter}`;
}

function renderPopular() {
  const popular = ARTICLES.filter(a => a.popular).slice(0, 5);
  const el = document.getElementById('popularList');
  if (!el) return;
  el.innerHTML = popular.map((a, i) => `
    <div class="popular-item" onclick="openArticle(${a.id})">
      <div class="popular-num">${i + 1}</div>
      <div class="popular-info">
        <h4>${a.title}</h4>
        <span>${a.category} · ${timeAgo(a.publishedAt)}</span>
      </div>
    </div>
  `).join('');
}

function renderTags() {
  const tagSet = new Set();
  ARTICLES.forEach(a => (a.tags || []).forEach(t => tagSet.add(t)));
  const tags = Array.from(tagSet).slice(0, 12);
  const el = document.getElementById('tagsCloud');
  if (!el) return;
  el.innerHTML = tags.map(t => `<span class="tag-item" onclick="searchTag('${t}')">#${t}</span>`).join('');
}

function searchTag(tag) {
  currentSearch = tag;
  currentFilter = 'all';
  renderNewsGrid();
  document.getElementById('newsGrid').scrollIntoView({ behavior: 'smooth' });
}

function filterCategory(cat, btn) {
  currentFilter = cat;
  currentSearch = '';
  document.querySelectorAll('.nav-inner a').forEach(a => a.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderNewsGrid();
  document.getElementById('newsGrid').scrollIntoView({ behavior: 'smooth' });
}

function openSearch() {
  document.getElementById('searchOverlay').classList.add('open');
  document.getElementById('searchInput').focus();
}
function closeSearch() {
  document.getElementById('searchOverlay').classList.remove('open');
  document.getElementById('searchInput').value = '';
  document.getElementById('searchResults').innerHTML = '';
}
function handleSearch() {
  const q = document.getElementById('searchInput').value.trim();
  const results = document.getElementById('searchResults');
  if (q.length < 2) { results.innerHTML = ''; return; }
  const found = ARTICLES.filter(a =>
    a.title.toLowerCase().includes(q.toLowerCase()) ||
    a.excerpt.toLowerCase().includes(q.toLowerCase()) ||
    a.category.toLowerCase().includes(q.toLowerCase())
  );
  if (found.length === 0) {
    results.innerHTML = '<p style="color: #999; text-align: center; padding: 20px;">Tidak ada hasil untuk "' + q + '".</p>';
    return;
  }
  results.innerHTML = found.slice(0, 8).map(a => `
    <div class="search-result-item" onclick="closeSearch(); openArticle(${a.id})">
      <img src="${a.image}" alt="${a.imageAlt}" onerror="this.src='https://via.placeholder.com/80x60/c00/fff?text=Demo'">
      <div>
        <h4>${a.title}</h4>
        <span>${a.category} · ${timeAgo(a.publishedAt)}</span>
      </div>
    </div>
  `).join('');
}

function openArticle(id) {
  const article = ARTICLES.find(a => a.id === id);
  if (!article) return;
  currentArticle = article;

  document.getElementById('articleCat').textContent = article.category;
  document.getElementById('articleTitle').textContent = article.title;
  document.getElementById('articleMeta').textContent = `${article.author} · ${formatDate(article.publishedAt)}`;
  document.getElementById('articleImg').src = article.image;
  document.getElementById('articleImg').alt = article.imageAlt;
  document.getElementById('articleBody').innerHTML = article.content.split('\n\n').map(p => `<p>${p}</p>`).join('');

  const bmBtn = document.getElementById('bookmarkBtn');
  if (bookmarks.includes(article.id)) {
    bmBtn.textContent = 'Tersimpan';
    bmBtn.classList.add('active');
  } else {
    bmBtn.textContent = 'Bookmark';
    bmBtn.classList.remove('active');
  }

  const related = ARTICLES.filter(a => a.category === article.category && a.id !== article.id).slice(0, 4);
  const relGrid = document.getElementById('relatedGrid');
  if (relGrid) {
    relGrid.innerHTML = related.map(a => `
      <div class="news-card" onclick="closeArticle(); openArticle(${a.id})">
        <img src="${a.image}" alt="${a.imageAlt}" onerror="this.src='https://via.placeholder.com/300x200/c00/fff?text=Demo'">
        <div class="news-card-body">
          <div class="cat">${a.category}</div>
          <h3>${a.title}</h3>
        </div>
      </div>
    `).join('');
  }

  document.getElementById('articleModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  window.scrollTo(0, 0);
}
function closeArticle() {
  document.getElementById('articleModal').classList.remove('open');
  document.body.style.overflow = '';
  currentArticle = null;
}

function bookmarkCurrent() {
  if (!currentArticle) return;
  const idx = bookmarks.indexOf(currentArticle.id);
  if (idx >= 0) bookmarks.splice(idx, 1);
  else bookmarks.push(currentArticle.id);
  localStorage.setItem('lw_bookmarks', JSON.stringify(bookmarks));
  const btn = document.getElementById('bookmarkBtn');
  if (bookmarks.includes(currentArticle.id)) {
    btn.textContent = 'Tersimpan';
    btn.classList.add('active');
  } else {
    btn.textContent = 'Bookmark';
    btn.classList.remove('active');
  }
}

function shareWA() {
  if (!currentArticle) return;
  const text = encodeURIComponent(currentArticle.title + ' — ' + location.href);
  window.open('https://wa.me/?text=' + text, '_blank');
}
function copyLink() {
  navigator.clipboard.writeText(location.href).then(() => alert('Link berhasil disalin!'));
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.addEventListener('scroll', () => {
  const btn = document.getElementById('backToTop');
  if (btn) btn.classList.toggle('show', window.scrollY > 400);
  const prog = document.getElementById('scrollProgress');
  if (prog) {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (window.scrollY / h * 100) + '%';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSearch();
    closeArticle();
  }
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    openSearch();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  updateClock();
  setInterval(updateClock, 1000);
  renderHero();
  renderTicker();
  renderNewsGrid();
  renderPopular();
  renderTags();

  document.getElementById('themeBtn').addEventListener('click', toggleTheme);
  document.getElementById('searchToggle').addEventListener('click', openSearch);
  document.getElementById('searchInput').addEventListener('input', handleSearch);

  const yearEl = document.getElementById('copyrightYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById('menuToggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      document.getElementById('nav').scrollIntoView({ behavior: 'smooth' });
    });
  }
});
