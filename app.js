const STORAGE_KEY = 'sandra_phil_cinema_list_v1';
const OMDB_KEY_STORAGE = 'sandra_phil_omdb_key';
const POSTER_CACHE_STORAGE = 'sandra_phil_poster_cache_v1';
const FIREBASE_URL_STORAGE = 'sandra_phil_firebase_url';
const DEFAULT_FIREBASE_URL = 'https://bighotcinema-default-rtdb.europe-west1.firebasedatabase.app';
const TOP10_STORAGE = 'sandra_phil_top10_v1';

let top10Data = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(TOP10_STORAGE) || 'null');
    if (saved && saved.sandra && saved.phil) return saved;
  } catch {}
  return { sandra: { published: false, items: [] }, phil: { published: false, items: [] } };
})();

let isTop10View = false;
let editingTop10Index = null;
let hmExpanded = false;

function saveTop10() {
  try {
    localStorage.setItem(TOP10_STORAGE, JSON.stringify(top10Data));
  } catch {}
  const fbUrl = getFirebaseUrl();
  if (fbUrl) {
    fetch(`${fbUrl}/top10.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(top10Data)
    }).catch((err) => console.warn('Top 10 sync failed:', err));
  }
}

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
      populateGenres();
      updateStats();
      render();
    } else if (data === null) {
      saveFilms(films);
    }
    const t10Res = await fetch(`${fbUrl}/top10.json`);
    const t10Data = await t10Res.json();
    if (t10Data) {
      top10Data = {
        sandra: { published: Boolean(t10Data.sandra?.published), items: Array.isArray(t10Data.sandra?.items) ? t10Data.sandra.items : [] },
        phil: { published: Boolean(t10Data.phil?.published), items: Array.isArray(t10Data.phil?.items) ? t10Data.phil.items : [] }
      };
      localStorage.setItem(TOP10_STORAGE, JSON.stringify(top10Data));
      updateTop10Button();
      if (isTop10View) renderTop10();
    }
  } catch (err) {
    console.warn('Cloud sync load failed:', err);
  }
}

let films = loadFilms();
let currentView = 'both';
let currentQuickFilter = 'up-next';
let visibleLimit = 20;
let upNextExpanded = false;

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
          ? '<div class="loved-banner">😍 Loved</div>'
          : '';
        const dislikedBanner = isDisliked
          ? '<div class="disliked-banner">😱 Rated 2★ or Below</div>'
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
    const shownUpNext = upNextExpanded ? upNextItems : upNextItems.slice(0, 1);
    upNextGrid.innerHTML = shownUpNext.map(renderCard).join('');
  }
  const upNextToggleWrap = document.getElementById('up-next-toggle-wrap');
  const upNextToggleBtn = document.getElementById('up-next-toggle-btn');
  if (upNextToggleWrap && upNextToggleBtn) {
    upNextToggleWrap.hidden = upNextItems.length <= 1;
    upNextToggleBtn.textContent = upNextExpanded
      ? 'Collapse Up Next'
      : `Show All Up Next (${upNextItems.length})`;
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
  const af = document.getElementById('autofill-results');
  if (af) {
    af.hidden = true;
    af.innerHTML = '';
  }
}

openModalBtn.addEventListener('click', () => {
  editingTop10Index = null;
  document.getElementById('top10-rank-wrap').hidden = true;
  document.getElementById('status-wrap').hidden = false;
  document.getElementById('modal-title').textContent = 'Log a Cinema Visit';
  modal.hidden = false;
});
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

async function fillFormFromImdbId(imdbId, apiKey) {
  const res = await fetch(`https://www.omdbapi.com/?i=${encodeURIComponent(imdbId)}&apikey=${encodeURIComponent(apiKey)}`);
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
  }
}

document.getElementById('autofill-btn')?.addEventListener('click', async () => {
  const titleInput = document.getElementById('modal-film-title');
  const resultsEl = document.getElementById('autofill-results');
  const title = titleInput ? titleInput.value.trim() : '';
  const imdbField = addForm.elements.imdbUrl ? addForm.elements.imdbUrl.value.trim() : '';
  const directTt = (title.match(/tt\d+/) || imdbField.match(/tt\d+/));
  if (!title && !directTt) {
    alert('Please enter a film title or IMDb ID first.');
    return;
  }
  const btn = document.getElementById('autofill-btn');
  btn.textContent = 'Searching...';
  btn.disabled = true;
  if (resultsEl) {
    resultsEl.hidden = true;
    resultsEl.innerHTML = '';
  }
  const apiKey = localStorage.getItem(OMDB_KEY_STORAGE) || 'e05b302a';
  try {
    if (directTt) {
      await fillFormFromImdbId(directTt[0], apiKey);
      return;
    }
    const curYear = new Date().getFullYear();
    const [sRes, yCurrRes, yPrevRes] = await Promise.all([
      fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(title)}&type=movie&apikey=${encodeURIComponent(apiKey)}`),
      fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(title)}&y=${curYear}&type=movie&apikey=${encodeURIComponent(apiKey)}`),
      fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(title)}&y=${curYear - 1}&type=movie&apikey=${encodeURIComponent(apiKey)}`)
    ]);
    const [sData, yCurr, yPrev] = await Promise.all([sRes.json(), yCurrRes.json(), yPrevRes.json()]);
    const pool = [];
    const seenIds = new Set();
    const addCandidate = (m) => {
      if (m && m.imdbID && !seenIds.has(m.imdbID)) {
        seenIds.add(m.imdbID);
        pool.push({ Title: m.Title, Year: m.Year, imdbID: m.imdbID, Poster: m.Poster });
      }
    };
    if (yCurr && yCurr.Response === 'True') addCandidate(yCurr);
    if (yPrev && yPrev.Response === 'True') addCandidate(yPrev);
    if (sData && sData.Response === 'True' && Array.isArray(sData.Search)) {
      sData.Search.forEach(addCandidate);
    }

    if (pool.length > 0) {
      if (pool.length === 1) {
        await fillFormFromImdbId(pool[0].imdbID, apiKey);
      } else if (resultsEl) {
        const sortedResults = [...pool].sort((a, b) => (parseInt(b.Year, 10) || 0) - (parseInt(a.Year, 10) || 0));
        resultsEl.innerHTML = sortedResults.slice(0, 10)
          .map((m) => {
            const thumb = m.Poster && m.Poster !== 'N/A' ? `<img src="${escapeHtml(m.Poster)}" alt="" />` : '';
            return `<button type="button" class="autofill-item" data-imdb="${escapeHtml(m.imdbID)}">${thumb}<span><strong>${escapeHtml(m.Title)}</strong> (${escapeHtml(m.Year)})</span></button>`;
          })
          .join('');
        resultsEl.hidden = false;
      }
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

document.getElementById('find-imdb-btn')?.addEventListener('click', () => {
  const titleInput = document.getElementById('modal-film-title');
  const title = titleInput ? titleInput.value.trim() : '';
  const url = title
    ? `https://www.imdb.com/find/?q=${encodeURIComponent(title)}`
    : 'https://www.imdb.com/';
  window.open(url, '_blank', 'noopener,noreferrer');
});

document.getElementById('autofill-results')?.addEventListener('click', async (e) => {
  const item = e.target.closest('.autofill-item');
  if (!item) return;
  const imdbId = item.dataset.imdb;
  const resultsEl = document.getElementById('autofill-results');
  const apiKey = localStorage.getItem(OMDB_KEY_STORAGE) || 'e05b302a';
  item.textContent = 'Loading...';
  await fillFormFromImdbId(imdbId, apiKey);
  if (resultsEl) {
    resultsEl.hidden = true;
    resultsEl.innerHTML = '';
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

  if (isTop10View) {
    const person = currentView === 'sandra' ? 'sandra' : 'phil';
    if (!top10Data[person]) top10Data[person] = { published: false, items: [] };
    if (!Array.isArray(top10Data[person].items)) top10Data[person].items = [];
    const rawRank = data.get('top10Rank');
    const rank = rawRank === 'hm' ? 'hm' : (Number(rawRank) || 1);
    const t10Item = { ...newFilm, rank };
    if (editingTop10Index !== null && top10Data[person].items[editingTop10Index]) {
      top10Data[person].items[editingTop10Index] = t10Item;
    } else {
      top10Data[person].items.push(t10Item);
    }
    editingTop10Index = null;
    saveTop10();
    renderTop10();
    closeModal();
    return;
  }

  films.push(newFilm);
  saveFilms(films);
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

const mainContainer = document.querySelector('main.container') || grid;
mainContainer.addEventListener('click', (e) => {
  const mobileSummary = e.target.closest('.mobile-summary');
  if (mobileSummary) {
    e.stopPropagation();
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
      const maxPos = films.reduce((m, x) => Math.max(m, Number(x.position) || 0), 0);
      film.position = maxPos + 1;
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

mainContainer.addEventListener('submit', (e) => {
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

document.getElementById('up-next-toggle-btn')?.addEventListener('click', () => {
  upNextExpanded = !upNextExpanded;
  render();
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
    currentQuickFilter = currentView === 'both' ? 'up-next' : 'all';
    visibleLimit = 20;
    document.querySelectorAll('.qf-btn').forEach((b) => b.classList.toggle('active', b.dataset.qf === currentQuickFilter));
    updateStats();
    updateTop10Button();
    setTop10View(false);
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

function updateTop10Button() {
  const btn = document.getElementById('top10-btn');
  if (!btn) return;
  if (currentView === 'sandra' || currentView === 'phil') {
    btn.hidden = false;
    const isPub = top10Data[currentView]?.published;
    btn.textContent = isPub ? 'Top 10 2026' : 'Log Top 10';
  } else {
    btn.hidden = true;
  }
}

function setTop10View(active) {
  isTop10View = active && (currentView === 'sandra' || currentView === 'phil');
  const top10Sec = document.getElementById('top10-section');
  const controls = document.querySelector('.controls');
  const qf = document.getElementById('quick-filters');
  const meta = document.getElementById('results-meta');
  const upNextGrid = document.getElementById('up-next-grid');
  const upNextToggle = document.getElementById('up-next-toggle-wrap');
  const loadMore = document.getElementById('load-more-wrap');

  if (top10Sec) top10Sec.hidden = !isTop10View;
  if (controls) controls.hidden = isTop10View;
  if (qf) qf.hidden = isTop10View;
  if (meta) meta.hidden = isTop10View;
  if (grid) grid.hidden = isTop10View;
  if (isTop10View) {
    if (upNextGrid) upNextGrid.hidden = true;
    if (upNextToggle) upNextToggle.hidden = true;
    if (loadMore) loadMore.hidden = true;
    renderTop10();
  } else {
    render();
  }
}

function renderTop10() {
  const person = currentView === 'sandra' ? 'sandra' : 'phil';
  const entry = top10Data[person] || { published: false, items: [] };
  const titleEl = document.getElementById('top10-title');
  const pubBtn = document.getElementById('top10-publish-btn');
  const t10Grid = document.getElementById('top10-grid');
  if (titleEl) titleEl.textContent = `${person === 'sandra' ? "Sandra's" : "Phil's"} Top 10 2026`;
  if (pubBtn) pubBtn.textContent = entry.published ? 'Unpublish Top 10' : 'Publish Top 10';
  if (!t10Grid) return;

  const allItems = entry.items || [];
  const mainItems = allItems.filter((x) => x.rank !== 'hm').sort((a, b) => (Number(a.rank) || 99) - (Number(b.rank) || 99));
  const hmItems = allItems.filter((x) => x.rank === 'hm');

  const renderT10Card = (f, idx) => {
    const isHM = f.rank === 'hm';
    const isWinner = !isHM && Number(f.rank) === 1;
    const fallback = getFallbackTheme({ position: isHM ? idx + 11 : (f.rank || idx + 1), title: f.title });
    const posterImg = f.poster ? `<img src="${escapeHtml(f.poster)}" alt="${escapeHtml(f.title)} poster" loading="lazy" onerror="this.remove()" />` : '';
    const genresHtml = (f.genres || []).slice(0, 4).map((g) => `<span class="genre-pill">${escapeHtml(g)}</span>`).join('');
    const notesHtml = f.notes ? `<p class="card-notes">"${escapeHtml(f.notes)}"</p>` : '';
    const origIdx = allItems.indexOf(f);
    return `
      <article class="film-card ${isWinner ? 'is-top10-winner' : ''}">
        ${isWinner ? '<div class="top10-winner-banner">🏆 #1 Winner</div>' : ''}
        ${isHM ? `<div class="mobile-summary">
          <div class="mobile-summary-info">
            <div class="mobile-summary-title">${escapeHtml(f.title)}</div>
            <div class="mobile-summary-meta">${f.year || '2026'} • ${escapeHtml(f.directors || 'Unknown')}</div>
          </div>
          <div class="mobile-summary-right">
            <span class="mobile-combined-score">HM</span>
            <button type="button" class="delete-film-btn top10-del-btn" data-t10-idx="${origIdx}" title="Remove">🗑</button>
            <button type="button" class="mobile-expand-btn" aria-label="Expand">▾</button>
          </div>
        </div>` : ''}
        <div class="poster-wrap" style="background:${fallback.bg}">
          <span class="poster-fallback-graphic" aria-hidden="true">${fallback.icon}</span>
          ${posterImg}
          <div class="poster-overlay"></div>
          <div class="poster-badges">
            <span class="top10-rank-badge">${isHM ? 'Honourable Mention' : `#${f.rank || idx + 1}`}</span>
            ${f.imdbRating ? `<span class="badge badge-imdb">★ ${Number(f.imdbRating).toFixed(1)} IMDb</span>` : ''}
          </div>
          <h3 class="poster-fallback-title">${escapeHtml(f.title)}</h3>
        </div>
        <div class="card-body">
          <div class="card-meta">${f.year || '2026'} • ${f.runtime ? `${f.runtime} min` : 'Runtime —'}</div>
          <div class="card-director">Dir. ${escapeHtml(f.directors || 'Unknown')}</div>
          <div class="genre-row">${genresHtml}</div>
          ${notesHtml}
          <div class="card-links">
            <button type="button" class="link-btn top10-edit-btn" data-t10-idx="${origIdx}">✎ Edit</button>
            <a class="link-btn" href="${getImdbUrl(f)}" target="_blank" rel="noopener noreferrer">IMDb</a>
            <button type="button" class="delete-film-btn top10-del-btn" data-t10-idx="${origIdx}" title="Remove">🗑</button>
          </div>
        </div>
      </article>
    `;
  };

  if (allItems.length === 0) {
    t10Grid.innerHTML = '<p style="color:var(--muted);grid-column:1/-1;text-align:center;padding:2rem 0;">No Top 10 films added yet. Tap <strong>+ Add Film</strong> above to start!</p>';
  } else {
    t10Grid.innerHTML = mainItems.map(renderT10Card).join('');
  }

  const hmHeading = document.getElementById('top10-hm-heading');
  const hmGrid = document.getElementById('top10-hm-grid');
  if (hmHeading && hmGrid) {
    hmHeading.hidden = hmItems.length === 0;
    hmGrid.hidden = hmItems.length === 0;
    hmGrid.innerHTML = hmItems.map(renderT10Card).join('');
  }
}

document.getElementById('top10-btn')?.addEventListener('click', () => setTop10View(!isTop10View));
document.getElementById('top10-back-btn')?.addEventListener('click', () => setTop10View(false));
document.getElementById('top10-publish-btn')?.addEventListener('click', () => {
  const person = currentView === 'sandra' ? 'sandra' : 'phil';
  top10Data[person].published = !top10Data[person].published;
  saveTop10();
  updateTop10Button();
  renderTop10();
});
document.getElementById('top10-add-btn')?.addEventListener('click', () => {
  editingTop10Index = null;
  document.getElementById('top10-rank-wrap').hidden = false;
  document.getElementById('status-wrap').hidden = true;
  document.getElementById('modal-title').textContent = 'Add to Top 10 (2026)';
  modal.hidden = false;
});

document.getElementById('top10-section')?.addEventListener('click', (e) => {
  const delBtn = e.target.closest('.top10-del-btn');
  if (delBtn) {
    const person = currentView === 'sandra' ? 'sandra' : 'phil';
    const items = top10Data[person].items || [];
    const idx = Number(delBtn.dataset.t10Idx);
    const item = items[idx];
    if (item && confirm(`Remove "${item.title}" from Top 10?`)) {
      top10Data[person].items.splice(idx, 1);
      saveTop10();
      renderTop10();
    }
    return;
  }
  const mobileSummary = e.target.closest('.mobile-summary');
  if (mobileSummary) {
    e.stopPropagation();
    const card = mobileSummary.closest('.film-card');
    if (card) {
      const expanded = card.classList.toggle('is-expanded');
      const btn = card.querySelector('.mobile-expand-btn');
      if (btn) btn.textContent = expanded ? '▴' : '▾';
    }
    return;
  }
  const person = currentView === 'sandra' ? 'sandra' : 'phil';
  const items = top10Data[person].items || [];
  const editBtn = e.target.closest('.top10-edit-btn');
  if (editBtn) {
    const idx = Number(editBtn.dataset.t10Idx);
    const item = items[idx];
    if (!item) return;
    editingTop10Index = idx;
    document.getElementById('top10-rank-wrap').hidden = false;
    document.getElementById('status-wrap').hidden = true;
    document.getElementById('modal-title').textContent = 'Edit Top 10 Film';
    addForm.elements.top10Rank.value = String(item.rank || 1);
    addForm.elements.title.value = item.title || '';
    addForm.elements.year.value = item.year || 2026;
    addForm.elements.runtime.value = item.runtime || '';
    addForm.elements.directors.value = item.directors || '';
    addForm.elements.genres.value = (item.genres || []).join(', ');
    addForm.elements.imdbRating.value = item.imdbRating || '';
    addForm.elements.imdbUrl.value = item.url || '';
    addForm.elements.poster.value = item.poster || '';
    addForm.elements.notes.value = item.notes || '';
    modal.hidden = false;
  }
});

document.body.classList.add('dark-mode');

populateGenres();
updateStats();
renderFilmStrip();
render();
syncFromCloud();
