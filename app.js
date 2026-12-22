const STORAGE_KEY = 'sandra_phil_cinema_list_v1';
const OMDB_KEY_STORAGE = 'sandra_phil_omdb_key';
const POSTER_CACHE_STORAGE = 'sandra_phil_poster_cache_v1';
const FIREBASE_URL_STORAGE = 'sandra_phil_firebase_url';
const DEFAULT_FIREBASE_URL = 'https://bighotcinema-default-rtdb.europe-west1.firebasedatabase.app';

function getFirebaseUrl() {
  return (localStorage.getItem(FIREBASE_URL_STORAGE) || DEFAULT_FIREBASE_URL).replace(/\/$/, '');
}

function loadPosterCache() {
  try {
    return JSON.parse(localStorage.getItem(POSTER_CACHE_STORAGE) || '{}');
  } catch {
    return {};
  }
}

function savePosterCache(cache) {
  try {
    localStorage.setItem(POSTER_CACHE_STORAGE, JSON.stringify(cache));
  } catch (e) {
    console.warn('Could not save poster cache:', e);
  }
}

let posterCache = loadPosterCache();

function loadFilms() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn('Could not load saved films:', e);
  }
  return INITIAL_FILMS;
}

function saveFilms(films) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(films));
  } catch (e) {
    console.warn('Could not save films:', e);
  }
  const fbUrl = getFirebaseUrl();
  if (fbUrl) {
    fetch(`${fbUrl}/films.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(films)
    }).catch((err) => console.warn('Cloud sync save failed:', err));
  }
}

async function syncFromCloud() {
  const fbUrl = getFirebaseUrl();
  if (!fbUrl) return;
  try {
    const res = await fetch(`${fbUrl}/films.json`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      films = data;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(films));
      const THEME_STORAGE = 'sandra_phil_theme_mode';
const themeToggleBtn = document.getElementById('theme-toggle-btn');

function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  if (themeToggleBtn) {
    themeToggleBtn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  }
}

applyTheme(localStorage.getItem(THEME_STORAGE) === 'dark');

themeToggleBtn?.addEventListener('click', () => {
  const nextDark = !document.body.classList.contains('dark-mode');
  localStorage.setItem(THEME_STORAGE, nextDark ? 'dark' : 'light');
  applyTheme(nextDark);
});

populateGenres();
      updateStats();
      render();
    } else if (data === null) {
      saveFilms(films);
    }
  } catch (err) {
    console.warn('Cloud sync load failed:', err);
  }
}

let films = loadFilms();
let currentView = 'both';
let currentQuickFilter = 'up-next';
let visibleLimit = 20;

const grid = document.getElementById('film-grid');
const searchInput = document.getElementById('search-input');
const genreFilter = document.getElementById('genre-filter');
const sortSelect = document.getElementById('sort-select');
const resultsMeta = document.getElementById('results-meta');

const statTotal = document.getElementById('stat-total');
const statAvgImdb = document.getElementById('stat-avg-imdb');
const statAvgSandra = document.getElementById('stat-avg-sandra');
const statAvgPhil = document.getElementById('stat-avg-phil');
const statAvgCombined = document.getElementById('stat-avg-combined');
const statHours = document.getElementById('stat-hours');

function populateGenres() {
  const genres = new Set();
  films.forEach((f) => (f.genres || []).forEach((g) => genres.add(g)));
  const current = genreFilter.value;
  genreFilter.innerHTML = '<option value="all">All Genres</option>';
  [...genres].sort().forEach((g) => {
    const opt = document.createElement('option');
    opt.value = g;
    opt.textContent = g;
    genreFilter.appendChild(opt);
  });
  if ([...genres].includes(current)) genreFilter.value = current;
}

function updateStats() {
  const viewFilms = films.filter((f) => (f.listOwner || 'both') === currentView && f.status !== 'up-next');
  statTotal.textContent = viewFilms.length;

  const imdbNums = viewFilms.map((f) => f.imdbRating).filter((n) => typeof n === 'number' && !isNaN(n));
  statAvgImdb.textContent = imdbNums.length
    ? (imdbNums.reduce((a, b) => a + b, 0) / imdbNums.length).toFixed(1)
    : '—';

  const sandraNums = viewFilms.map((f) => f.sandraRating).filter((n) => typeof n === 'number' && !isNaN(n));
  statAvgSandra.textContent = sandraNums.length
    ? `${(sandraNums.reduce((a, b) => a + b, 0) / sandraNums.length).toFixed(1)}★`
    : '—';

  const philNums = viewFilms.map((f) => f.philRating).filter((n) => typeof n === 'number' && !isNaN(n));
  statAvgPhil.textContent = philNums.length
    ? `${(philNums.reduce((a, b) => a + b, 0) / philNums.length).toFixed(1)}★`
    : '—';

  const combinedNums = [...sandraNums, ...philNums];
  statAvgCombined.textContent = combinedNums.length
    ? `${(combinedNums.reduce((a, b) => a + b, 0) / combinedNums.length).toFixed(1)}★`
    : '—';

  const totalMins = viewFilms.reduce((sum, f) => sum + (Number(f.runtime) || 0), 0);
  statHours.textContent = `${Math.round(totalMins / 60)}h`;
}

function getTrailerUrl(film) {
  const q = encodeURIComponent(`${film.title} ${film.year || ''} official trailer`.trim());
  return `https://www.youtube.com/results?search_query=${q}`;
}

function getReviewsUrl(film) {
  if (film.id && film.id.startsWith('tt')) {
    return `https://www.imdb.com/title/${film.id}/reviews/`;
  }
  return `https://letterboxd.com/search/${encodeURIComponent(film.title)}/`;
}

function getImdbUrl(film) {
  if (film.url) return film.url;
  if (film.id && film.id.startsWith('tt')) return `https://www.imdb.com/title/${film.id}/`;
  return `https://www.imdb.com/find/?q=${encodeURIComponent(film.title)}`;
}

const FALLBACK_ICONS = [
  '☀️', '🌲', '🦉', '🦋', '🐋', '🦊', '🌙', '⛰️', '🌻', '🌊',
  '🐺', '🌿', '🦅', '🌸', '🔥', '❄️', '🌵', '🐢', '🦚', '🍂',
  '⭐', '🐬', '🦌', '🍄', '🌈', '🐝', '🦢', '🌴', '⚡', '🐉'
];

function getFallbackTheme(film) {
  const pos = Number(film.position) || 1;
  const hue1 = Math.round((pos * 137.508) % 360);
  const hue2 = (hue1 + 42) % 360;
  const bg = `linear-gradient(145deg, hsl(${hue1}, 65%, 32%), hsl(${hue2}, 75%, 52%))`;
  const icon = FALLBACK_ICONS[(pos - 1) % FALLBACK_ICONS.length];
  return { bg, icon };
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderStarsHtml(filmId, person, value) {
  const val = Number(value) || 0;
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    let fill = 0;
    if (val >= i) fill = 100;
    else if (val >= i - 0.5) fill = 50;
    stars += `<span class="star-btn" data-id="${escapeHtml(filmId)}" data-person="${person}" data-star="${i}" role="button" aria-label="${person} ${i} stars">★<span class="star-fill" style="width:${fill}%">★</span></span>`;
  }
  return `
    <div class="rating-row">
      <span class="rating-name">${person === 'sandra' ? 'Sandra' : 'Phil'}</span>
      <div class="star-group">${stars}</div>
      <span class="rating-num">${val ? val.toFixed(1) : '—'}</span>
    </div>
  `;
}

function render() {
  const query = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;
  const sort = sortSelect.value;

  const isMobile = window.innerWidth <= 640;

  let filtered = films.filter((f) => {
    const owner = f.listOwner || 'both';
    if (owner !== currentView) return false;
    if (currentView === 'both' && f.status && f.status !== 'seen' && f.status !== 'up-next' && f.status !== 'Seen at the Cinema') {
      return false;
    }
    if (isMobile) {
      if (currentQuickFilter === 'up-next' && f.status !== 'up-next') return false;
      if (currentQuickFilter === 'all' && f.status === 'up-next') return false;
      if (currentQuickFilter === 'loved' && !((Number(f.sandraRating) >= 4.5) || (Number(f.philRating) >= 4.5))) return false;
      if (currentQuickFilter === 'cinema' && f.status !== 'seen' && f.status !== 'Seen at the Cinema' && f.status) return false;
      if (currentQuickFilter === 'mubi' && f.status !== 'Seen on MUBI') return false;
    }
    const matchesGenre = genre === 'all' || (f.genres || []).includes(genre);
    if (!matchesGenre) return false;
    if (!query) return true;
    const hay = `${f.title} ${f.originalTitle || ''} ${f.directors || ''} ${f.notes || ''} ${(f.genres || []).join(' ')}`.toLowerCase();
    return hay.includes(query);
  });

  filtered.sort((a, b) => {
    const aUp = a.status === 'up-next' ? 0 : 1;
    const bUp = b.status === 'up-next' ? 0 : 1;
    if (aUp !== bUp) return aUp - bUp;
    switch (sort) {
      case 'position-asc':
        return (a.position || 0) - (b.position || 0);
      case 'sandra-desc':
        return (b.sandraRating ?? -1) - (a.sandraRating ?? -1);
      case 'phil-desc':
        return (b.philRating ?? -1) - (a.philRating ?? -1);
      case 'ours-desc':
        return (b.yourRating ?? -1) - (a.yourRating ?? -1);
      case 'imdb-desc':
        return (b.imdbRating ?? -1) - (a.imdbRating ?? -1);
      case 'year-desc':
        return (b.year || 0) - (a.year || 0);
      case 'title-asc':
        return a.title.localeCompare(b.title);
      case 'position-desc':
      default:
        return (b.position || 0) - (a.position || 0);
    }
  });

  const viewTotal = films.filter((f) => (f.listOwner || 'both') === currentView).length;
  const totalFiltered = filtered.length;
  const displayList = !isMobile || currentQuickFilter === 'up-next' ? filtered : filtered.slice(0, visibleLimit);
  resultsMeta.textContent = `Showing ${displayList.length} of ${totalFiltered} films (${viewTotal} total in list)`;

  const loadMoreWrap = document.getElementById('load-more-wrap');
  if (loadMoreWrap) {
    loadMoreWrap.hidden = !isMobile || currentQuickFilter === 'up-next' || displayList.length >= totalFiltered;
  }

  const milestoneCard =
    currentView === 'both' && films.filter((f) => (f.listOwner || 'both') === 'both').length < 100 && !query && genre === 'all'
      ? `
        <article class="film-card is-milestone-100">
          <div class="milestone-banner">★ Film #100 — Coming Soon ★</div>
          <div class="poster-wrap">
            <div class="poster-overlay"></div>
            <div class="poster-badges">
              <span class="badge badge-ours">#100</span>
            </div>
            <h3 class="poster-fallback-title">Our 100th Cinema Film</h3>
          </div>
          <div class="card-body">
            <div class="card-meta">Currently at ${films.length} / 100 films</div>
            <div class="card-notes">We're almost there! Log our 100th film together when we see it.</div>
          </div>
        </article>
      `
      : '';

  const upNextGrid = document.getElementById('up-next-grid');
  const upNextItems = displayList.filter((f) => f.status === 'up-next');
  const regularItems = displayList.filter((f) => f.status !== 'up-next');

  const renderCard = (f) => {
        const isUpNext = f.status === 'up-next';
        const isFirstTogether = f.id === 'tt14230458';
        const isLoved = (Number(f.sandraRating) >= 4.5) || (Number(f.philRating) >= 4.5);
        const isDisliked = (f.sandraRating > 0 && Number(f.sandraRating) <= 2) || (f.philRating > 0 && Number(f.philRating) <= 2);
        const cardClass = [
          'film-card',
          isUpNext ? 'is-expanded' : '',
          isFirstTogether ? 'is-first-together' : '',
          isLoved ? 'is-loved' : '',
          isDisliked ? 'is-disliked' : ''
        ].filter(Boolean).join(' ');
        const upNextBanner = isUpNext ? '<div class="up-next-banner">★ Up Next — Want to See</div>' : '';
        const firstBanner = isFirstTogether
          ? '<div class="milestone-banner">♥ First Film We Saw Together</div>'
          : '';
        const lovedBanner = isLoved
          ? '<div class="loved-banner"><span style="color:#f472b6;">♥</span> Loved</div>'
          : '';
        const dislikedBanner = isDisliked
          ? '<div class="disliked-banner">▼ Rated 2★ or Below</div>'
          : '';
        const markSeenBtn = isUpNext
          ? `<button type="button" class="mark-seen-btn" data-id="${escapeHtml(f.id)}">✓ Mark as Seen</button>`
          : '';
        const platformBadge =
          f.status && f.status !== 'seen' && f.status !== 'up-next'
            ? `<span class="platform-pill">${escapeHtml(f.status)}</span>`
            : '';
        const deleteBtn = `<button type="button" class="delete-film-btn" data-id="${escapeHtml(f.id)}" title="Remove film">🗑</button>`;
        const bothScores = [f.sandraRating, f.philRating].filter((n) => typeof n === 'number' && !isNaN(n));
        const combinedScore = bothScores.length
          ? `${(bothScores.reduce((a, b) => a + b, 0) / bothScores.length).toFixed(1)}★`
          : '—';
        const imdbBadge = f.imdbRating ? `★ ${Number(f.imdbRating).toFixed(1)} IMDb` : 'IMDb —';
        const ourBadge = f.yourRating ? `♥ ${f.yourRating}/10 Ours` : 'Unrated';
        const posterUrl = f.poster || posterCache[f.id] || '';
        const posterImg = posterUrl ? `<img src="${escapeHtml(posterUrl)}" alt="${escapeHtml(f.title)} poster" loading="lazy" onerror="this.remove()" />` : '';
        const fallback = getFallbackTheme(f);
        const genresHtml = (f.genres || [])
          .slice(0, 4)
          .map((g) => `<span class="genre-pill">${escapeHtml(g)}</span>`)
          .join('');
        const notesHtml = f.notes ? `<p class="card-notes">"${escapeHtml(f.notes)}"</p>` : '';
        const commentsHtml = (f.comments || [])
          .map((c, idx) => {
            const isLong = c.text.length > 90;
            const shortText = isLong ? `${c.text.slice(0, 90)}…` : c.text;
            const toggleBtn = isLong
              ? `<button type="button" class="comment-toggle-btn" data-expanded="false">Read more</button>`
              : '';
            return `<div class="comment-item">
                <div><span class="comment-author">${escapeHtml(c.author)}:</span><span class="comment-text" data-full="${escapeHtml(c.text)}" data-short="${escapeHtml(shortText)}">${escapeHtml(shortText)}</span>${toggleBtn}</div>
                <div class="comment-actions">
                  <button type="button" class="comment-action-btn" data-action="edit" data-id="${escapeHtml(f.id)}" data-idx="${idx}" title="Edit comment">✎</button>
                  <button type="button" class="comment-action-btn" data-action="delete" data-id="${escapeHtml(f.id)}" data-idx="${idx}" title="Delete comment">&times;</button>
                </div>
              </div>`;
          })
          .join('');

        return `
        <article class="${cardClass}">
          ${upNextBanner}
          ${firstBanner}
          ${lovedBanner}
          ${dislikedBanner}
          <div class="mobile-summary">
            <div class="mobile-summary-info">
              <div class="mobile-summary-title">${escapeHtml(f.title)}</div>
              <div class="mobile-summary-meta">${f.year || '—'} • ${escapeHtml(f.directors || 'Unknown')}</div>
            </div>
            <div class="mobile-summary-right">
              <span class="mobile-combined-score">${combinedScore}</span>
              <button type="button" class="mobile-expand-btn" aria-label="Expand film details">▾</button>
            </div>
          </div>
          <div class="poster-wrap" style="background: ${fallback.bg}">
            <span class="poster-fallback-graphic" aria-hidden="true">${fallback.icon}</span>
            ${posterImg}
            <div class="poster-overlay"></div>
            <div class="poster-badges">
              <span class="badge badge-imdb">${imdbBadge}</span>
            </div>
            <h3 class="poster-fallback-title">${escapeHtml(f.title)}</h3>
          </div>
          <div class="card-body">
            <div class="card-meta">${f.year || '—'} • ${f.runtime ? `${f.runtime} min` : 'Runtime —'} • #${f.position}</div>
            <div class="card-director">Dir. ${escapeHtml(f.directors || 'Unknown')}</div>
            <div class="genre-row">${platformBadge}${genresHtml}</div>
            <div class="dual-ratings">
              ${currentView !== 'phil' ? renderStarsHtml(f.id, 'sandra', f.sandraRating) : ''}
              ${currentView !== 'sandra' ? renderStarsHtml(f.id, 'phil', f.philRating) : ''}
            </div>
            ${notesHtml}
            <div class="comments-section">
              ${commentsHtml ? `<div class="comment-list">${commentsHtml}</div>` : ''}
              <form class="comment-form" data-id="${escapeHtml(f.id)}">
                <select name="author" aria-label="Comment author">
                  <option value="Sandra">Sandra</option>
                  <option value="Phil">Phil</option>
                </select>
                <input type="text" name="text" placeholder="Add a comment..." required />
                <button type="submit">Post</button>
              </form>
            </div>
            <div class="card-links">
              ${markSeenBtn}
              <a class="link-btn" href="${getImdbUrl(f)}" target="_blank" rel="noopener noreferrer">IMDb</a>
              <a class="link-btn" href="${getTrailerUrl(f)}" target="_blank" rel="noopener noreferrer">▶ Trailer</a>
              <a class="link-btn" href="${getReviewsUrl(f)}" target="_blank" rel="noopener noreferrer">Reviews</a>
              ${deleteBtn}
            </div>
          </div>
        </article>
      `;
  };

  if (upNextGrid) {
    upNextGrid.hidden = upNextItems.length === 0;
    upNextGrid.innerHTML = upNextItems.map(renderCard).join('');
  }
  grid.innerHTML = milestoneCard + regularItems.map(renderCard).join('');
}

// Modal logic
const modal = document.getElementById('add-modal');
const openModalBtn = document.getElementById('open-add-modal');
const closeModalBtn = document.getElementById('close-add-modal');
const cancelModalBtn = document.getElementById('cancel-add-modal');
const addForm = document.getElementById('add-film-form');

function closeModal() {
  modal.hidden = true;
  addForm.reset();
}

openModalBtn.addEventListener('click', () => {
  modal.hidden = false;
});
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

document.getElementById('autofill-btn')?.addEventListener('click', async () => {
  const titleInput = document.getElementById('modal-film-title');
  const title = titleInput ? titleInput.value.trim() : '';
  if (!title) {
    alert('Please enter a film title first.');
    return;
  }
  const btn = document.getElementById('autofill-btn');
  btn.textContent = 'Searching...';
  btn.disabled = true;
  const apiKey = localStorage.getItem(OMDB_KEY_STORAGE) || 'e05b302a';
  try {
    const res = await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=${encodeURIComponent(apiKey)}`);
    const data = await res.json();
    if (data && data.Response === 'True') {
      if (data.Title) addForm.elements.title.value = data.Title;
      if (data.Year) addForm.elements.year.value = parseInt(data.Year, 10) || '';
      if (data.Runtime && data.Runtime !== 'N/A') addForm.elements.runtime.value = parseInt(data.Runtime, 10) || '';
      if (data.Director && data.Director !== 'N/A') addForm.elements.directors.value = data.Director;
      if (data.Genre && data.Genre !== 'N/A') addForm.elements.genres.value = data.Genre;
      if (data.imdbRating && data.imdbRating !== 'N/A') addForm.elements.imdbRating.value = data.imdbRating;
      if (data.imdbID) addForm.elements.imdbUrl.value = `https://www.imdb.com/title/${data.imdbID}/`;
      if (data.Poster && data.Poster !== 'N/A') addForm.elements.poster.value = data.Poster;
    } else {
      alert(`Could not find "${title}" on OMDb.`);
    }
  } catch (err) {
    alert('Auto-fill failed. Check your connection.');
  } finally {
    btn.textContent = '🔍 Auto-Fill';
    btn.disabled = false;
  }
});

addForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(addForm);
  const rawImdb = String(data.get('imdbUrl') || '').trim();
  const ttMatch = rawImdb.match(/tt\d+/);
  const id = ttMatch ? ttMatch[0] : `custom-${Date.now()}`;
  const url = rawImdb.startsWith('http') ? rawImdb : ttMatch ? `https://www.imdb.com/title/${ttMatch[0]}/` : '';

  let poster = String(data.get('poster') || '').trim();
  if (!poster && id.startsWith('tt')) {
    const apiKey = localStorage.getItem(OMDB_KEY_STORAGE) || 'e05b302a';
    try {
      const res = await fetch(`https://www.omdbapi.com/?i=${encodeURIComponent(id)}&apikey=${encodeURIComponent(apiKey)}`);
      const omdb = await res.json();
      if (omdb && omdb.Poster && omdb.Poster !== 'N/A') {
        poster = omdb.Poster;
      }
    } catch (err) {
      console.warn('Auto poster fetch failed:', err);
    }
  }

  const newFilm = {
    position: films.length + 1,
    listOwner: currentView,
    status: String(data.get('status') || 'seen'),
    id,
    title: String(data.get('title')).trim(),
    originalTitle: String(data.get('title')).trim(),
    year: Number(data.get('year')) || new Date().getFullYear(),
    runtime: data.get('runtime') ? Number(data.get('runtime')) : null,
    imdbRating: data.get('imdbRating') ? Number(data.get('imdbRating')) : null,
    sandraRating: data.get('sandraRating') ? Number(data.get('sandraRating')) : null,
    philRating: data.get('philRating') ? Number(data.get('philRating')) : null,
    yourRating: null,
    genres: String(data.get('genres') || '')
      .split(',')
      .map((g) => g.trim())
      .filter(Boolean),
    directors: String(data.get('directors') || '').trim(),
    notes: String(data.get('notes') || '').trim(),
    poster,
    url
  };

  films.push(newFilm);
  saveFilms(films);
  const THEME_STORAGE = 'sandra_phil_theme_mode';
const themeToggleBtn = document.getElementById('theme-toggle-btn');

function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  if (themeToggleBtn) {
    themeToggleBtn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  }
}

applyTheme(localStorage.getItem(THEME_STORAGE) === 'dark');

themeToggleBtn?.addEventListener('click', () => {
  const nextDark = !document.body.classList.contains('dark-mode');
  localStorage.setItem(THEME_STORAGE, nextDark ? 'dark' : 'light');
  applyTheme(nextDark);
});

populateGenres();
  updateStats();
  render();
  closeModal();
});

document.getElementById('export-btn')?.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(films, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'sandra-and-phil-cinema-list.json';
  a.click();
  URL.revokeObjectURL(a.href);
});

async function fetchMissingPosters(apiKey) {
  const targets = films.filter((f) => f.id && f.id.startsWith('tt') && !f.poster && !posterCache[f.id]);
  if (targets.length === 0) {
    alert('All posters are already cached!');
    return;
  }

  let fetched = 0;
  for (const film of targets) {
    try {
      const res = await fetch(`https://www.omdbapi.com/?i=${encodeURIComponent(film.id)}&apikey=${encodeURIComponent(apiKey)}`);
      const data = await res.json();
      if (data && data.Poster && data.Poster !== 'N/A') {
        posterCache[film.id] = data.Poster;
        fetched++;
      }
    } catch (err) {
      console.warn('Poster fetch failed for', film.id, err);
    }
  }

  savePosterCache(posterCache);
  render();
  alert(`Fetched ${fetched} poster thumbnails!`);
}

document.getElementById('poster-settings-btn')?.addEventListener('click', () => {
  const current = localStorage.getItem(OMDB_KEY_STORAGE) || '';
  const key = prompt('Enter your free OMDb API key (from omdbapi.com) to fetch film poster thumbnails:', current);
  if (key === null) return;
  const trimmed = key.trim();
  if (!trimmed) {
    localStorage.removeItem(OMDB_KEY_STORAGE);
    return;
  }
  localStorage.setItem(OMDB_KEY_STORAGE, trimmed);
  fetchMissingPosters(trimmed);
});

grid.addEventListener('click', (e) => {
  const mobileSummary = e.target.closest('.mobile-summary');
  if (mobileSummary) {
    const card = mobileSummary.closest('.film-card');
    if (card) {
      const expanded = card.classList.toggle('is-expanded');
      const btn = card.querySelector('.mobile-expand-btn');
      if (btn) btn.textContent = expanded ? '▴' : '▾';
    }
    return;
  }

  const deleteBtn = e.target.closest('.delete-film-btn');
  if (deleteBtn) {
    const film = films.find((f) => f.id === deleteBtn.dataset.id);
    if (film && confirm(`Remove "${film.title}" from the list?`)) {
      films = films.filter((f) => f.id !== deleteBtn.dataset.id);
      saveFilms(films);
      const THEME_STORAGE = 'sandra_phil_theme_mode';
const themeToggleBtn = document.getElementById('theme-toggle-btn');

function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  if (themeToggleBtn) {
    themeToggleBtn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  }
}

applyTheme(localStorage.getItem(THEME_STORAGE) === 'dark');

themeToggleBtn?.addEventListener('click', () => {
  const nextDark = !document.body.classList.contains('dark-mode');
  localStorage.setItem(THEME_STORAGE, nextDark ? 'dark' : 'light');
  applyTheme(nextDark);
});

populateGenres();
      updateStats();
      render();
    }
    return;
  }

  const markSeenBtn = e.target.closest('.mark-seen-btn');
  if (markSeenBtn) {
    const film = films.find((f) => f.id === markSeenBtn.dataset.id);
    if (film) {
      film.status = 'seen';
      saveFilms(films);
      updateStats();
      render();
    }
    return;
  }

  const toggleBtn = e.target.closest('.comment-toggle-btn');
  if (toggleBtn) {
    const expanded = toggleBtn.dataset.expanded === 'true';
    const textSpan = toggleBtn.previousElementSibling;
    if (textSpan) {
      textSpan.textContent = expanded ? textSpan.dataset.short : textSpan.dataset.full;
      toggleBtn.dataset.expanded = String(!expanded);
      toggleBtn.textContent = expanded ? 'Read more' : 'Show less';
    }
    return;
  }

  const commentBtn = e.target.closest('.comment-action-btn');
  if (commentBtn) {
    const filmId = commentBtn.dataset.id;
    const idx = Number(commentBtn.dataset.idx);
    const action = commentBtn.dataset.action;
    const film = films.find((f) => f.id === filmId);
    if (!film || !Array.isArray(film.comments) || !film.comments[idx]) return;

    if (action === 'delete') {
      film.comments.splice(idx, 1);
      saveFilms(films);
      render();
    } else if (action === 'edit') {
      const updated = prompt('Edit comment:', film.comments[idx].text);
      if (updated === null) return;
      const trimmed = updated.trim();
      if (!trimmed) return;
      film.comments[idx].text = trimmed;
      saveFilms(films);
      render();
    }
    return;
  }

  const starBtn = e.target.closest('.star-btn');
  if (!starBtn) return;
  const filmId = starBtn.dataset.id;
  const person = starBtn.dataset.person;
  const starNum = Number(starBtn.dataset.star);
  const rect = starBtn.getBoundingClientRect();
  const isHalf = e.clientX - rect.left < rect.width / 2;
  const newRating = isHalf ? starNum - 0.5 : starNum;

  const film = films.find((f) => f.id === filmId);
  if (!film) return;
  const field = person === 'sandra' ? 'sandraRating' : 'philRating';
  film[field] = film[field] === newRating ? null : newRating;

  saveFilms(films);
  updateStats();
  render();
});

grid.addEventListener('submit', (e) => {
  const form = e.target.closest('.comment-form');
  if (!form) return;
  e.preventDefault();
  const filmId = form.dataset.id;
  const film = films.find((f) => f.id === filmId);
  if (!film) return;
  const data = new FormData(form);
  const text = String(data.get('text') || '').trim();
  const author = String(data.get('author') || 'Phil');
  if (!text) return;

  if (!Array.isArray(film.comments)) film.comments = [];
  film.comments.push({
    author,
    text,
    date: new Date().toISOString().slice(0, 10)
  });

  saveFilms(films);
  render();
});

document.getElementById('sync-settings-btn')?.addEventListener('click', () => {
  const current = localStorage.getItem(FIREBASE_URL_STORAGE) || '';
  const url = prompt(
    'Enter your Firebase Realtime Database URL (e.g. https://your-app-default-rtdb.firebaseio.com) to sync ratings & films between Sandra and Phil:',
    current
  );
  if (url === null) return;
  const trimmed = url.trim().replace(/\/$/, '');
  if (!trimmed) {
    localStorage.removeItem(FIREBASE_URL_STORAGE);
    return;
  }
  localStorage.setItem(FIREBASE_URL_STORAGE, trimmed);
  syncFromCloud().then(() => alert('Cloud Sync connected!'));
});

document.querySelectorAll('.qf-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentQuickFilter = btn.dataset.qf;
    visibleLimit = 20;
    document.querySelectorAll('.qf-btn').forEach((b) => b.classList.toggle('active', b === btn));
    render();
  });
});

document.getElementById('load-more-btn')?.addEventListener('click', () => {
  visibleLimit += 20;
  render();
});

document.querySelectorAll('.view-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentView = btn.dataset.view;
    document.querySelectorAll('.view-btn').forEach((b) => b.classList.toggle('active', b === btn));
    document.body.classList.remove('view-sandra', 'view-phil');
    if (currentView === 'sandra') document.body.classList.add('view-sandra');
    if (currentView === 'phil') document.body.classList.add('view-phil');
    updateStats();
    render();
  });
});

searchInput.addEventListener('input', render);
genreFilter.addEventListener('change', render);
sortSelect.addEventListener('change', render);

function renderFilmStrip() {
  const strip = document.getElementById('film-strip');
  if (!strip) return;
  const withPosters = films.filter((f) => f.poster).slice(0, 14);
  strip.innerHTML = withPosters
    .map((f) => `<div class="film-strip-frame"><img src="${escapeHtml(f.poster)}" alt="" loading="lazy" onerror="this.parentElement.remove()" /></div>`)
    .join('');
}

const THEME_STORAGE = 'sandra_phil_theme_mode';
const themeToggleBtn = document.getElementById('theme-toggle-btn');

function applyTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  if (themeToggleBtn) {
    themeToggleBtn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  }
}

applyTheme(localStorage.getItem(THEME_STORAGE) === 'dark');

themeToggleBtn?.addEventListener('click', () => {
  const nextDark = !document.body.classList.contains('dark-mode');
  localStorage.setItem(THEME_STORAGE, nextDark ? 'dark' : 'light');
  applyTheme(nextDark);
});

populateGenres();
updateStats();
renderFilmStrip();
render();
syncFromCloud();
