/* ==========================================================================
   APP.JS: Jelajah Jogja (100 Tempat, Kuis 3 Langkah, Detail, Favorit)
   ========================================================================== */

const STORAGE_KEY_FAVS = 'jelajah_jogja_favs';
const PAGE_SIZE = 12;

let placesData = [];
let favorites = [];
let currentCategory = 'Semua';
let showFavoritesOnly = false;
let searchQuery = '';
let visibleCount = PAGE_SIZE;
let featuredPage = 0;
let lastScrollY = 0;
let currentDetailPlaceId = null;

const CATEGORY_META = {
  'Kafe Belajar': { label: 'Belajar', icon: 'menu_book' },
  'Kuliner': { label: 'Kuliner', icon: 'restaurant' },
  'Wisata': { label: 'Wisata', icon: 'photo_camera' },
  'Santai': { label: 'Nongkrong', icon: 'local_cafe' }
};

const MOOD_LABELS = {
  'tenang': 'Tenang',
  'ramai': 'Ramai',
  'estetik': 'Estetik',
  'khas-jogja': 'Khas Jogja'
};

const BUDGET_LABELS = {
  1: 'Hemat',
  2: 'Sedang',
  3: 'Longgar'
};

const NEED_LABELS = {
  'nugas': 'Nugas',
  'makan': 'Makan',
  'jalan-jalan': 'Jalan-jalan',
  'santai': 'Santai'
};

document.addEventListener('DOMContentLoaded', async () => {
  loadFavorites();
  updateFavoriteBadge();
  setupEventListeners();

  try {
    const res = await fetch('data-tempat-100.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    placesData = Array.isArray(json) ? json : (json.places || []);
    renderFeatured();
    renderExploreGrid();
  } catch (err) {
    console.error('Gagal memuat data tempat:', err);
    const counter = document.getElementById('resultCounter');
    if (counter) counter.textContent = 'Gagal memuat data 100 tempat.';
  }
});

/* ==========================================================================
   Helpers
   ========================================================================== */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getCategoryLabel(cat) {
  return CATEGORY_META[cat]?.label || cat || 'Tempat';
}

function getCategoryIcon(cat) {
  return CATEGORY_META[cat]?.icon || 'explore';
}

function getMapsUrl(place) {
  if (place && typeof place.mapsUrl === 'string' && place.mapsUrl.startsWith('http')) {
    return place.mapsUrl;
  }
  const query = place?.mapsQuery || `${place?.name || 'Tempat'} ${place?.area || 'Yogyakarta'}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function getImagePath(place) {
  const img = place?.image || 'taman-sari.jpg';
  return img.startsWith('assets/') ? img : `assets/images/${img}`;
}

function getFacilityIcon(facilityText) {
  const t = String(facilityText || '').toLowerCase();
  if (t.includes('wi-fi') || t.includes('wifi')) return 'wifi';
  if (t.includes('colokan') || t.includes('listrik')) return 'power';
  if (t.includes('ac') || t.includes('dingin')) return 'ac_unit';
  if (t.includes('parkir')) return 'local_parking';
  if (t.includes('24 jam') || t.includes('jam')) return 'schedule';
  if (t.includes('outdoor') || t.includes('taman') || t.includes('view')) return 'park';
  if (t.includes('foto') || t.includes('spot')) return 'photo_camera';
  if (t.includes('mushola') || t.includes('ibadah')) return 'mosque';
  if (t.includes('toilet')) return 'wc';
  return 'check_circle';
}

/* ==========================================================================
   Favorites (localStorage)
   ========================================================================== */
function loadFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_FAVS);
    const parsed = raw ? JSON.parse(raw) : [];
    favorites = Array.isArray(parsed) ? parsed : [];
  } catch {
    favorites = [];
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEY_FAVS, JSON.stringify(favorites));
  } catch {
    // Ignore storage quota errors
  }
}

function isFavorite(id) {
  return favorites.includes(id);
}

function toggleFavorite(id) {
  if (!id) return;
  if (isFavorite(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites = [...favorites, id];
  }
  saveFavorites();
  updateFavoriteBadge();
  syncFavoriteButtons();
  if (showFavoritesOnly) {
    renderExploreGrid();
  }
}

function updateFavoriteBadge() {
  const badge = document.getElementById('favCountBadge');
  if (badge) badge.textContent = String(favorites.length);
  const headerBtn = document.getElementById('headerFavBtn');
  if (headerBtn) {
    headerBtn.classList.toggle('active', showFavoritesOnly);
    headerBtn.setAttribute('aria-pressed', String(showFavoritesOnly));
  }
}

function syncFavoriteButtons() {
  document.querySelectorAll('[data-fav-id]').forEach(btn => {
    const id = btn.getAttribute('data-fav-id');
    const active = isFavorite(id);
    btn.setAttribute('aria-pressed', String(active));
    const icon = btn.querySelector('.material-symbols-outlined');
    if (icon) icon.classList.toggle('is-filled', active);
    const labelSpan = btn.querySelector('[data-fav-label]');
    if (labelSpan) {
      labelSpan.textContent = active ? 'Tersimpan di Favorit' : 'Simpan Favorit';
    }
  });
}

/* ==========================================================================
   Card Renderer (Shared by Featured & Explore)
   ========================================================================== */
function createPlaceCardHtml(place, { lazy = true } = {}) {
  const catLabel = getCategoryLabel(place.category);
  const favActive = isFavorite(place.id);
  const mapsUrl = getMapsUrl(place);
  const imgSrc = getImagePath(place);
  const lazyAttr = lazy ? 'loading="lazy"' : '';

  return `
    <article class="place-card" data-place-id="${escapeHtml(place.id)}">
      <div class="card-media" data-open-detail="${escapeHtml(place.id)}">
        <img
          src="${escapeHtml(imgSrc)}"
          alt="${escapeHtml(place.name)} di ${escapeHtml(place.area)}"
          width="400"
          height="300"
          ${lazyAttr}
        >
        <span class="card-cat-badge">${escapeHtml(catLabel)}</span>
        <button
          type="button"
          class="fav-float-btn"
          data-fav-id="${escapeHtml(place.id)}"
          aria-label="Simpan ${escapeHtml(place.name)} ke favorit"
          aria-pressed="${favActive}"
        >
          <span class="material-symbols-outlined ${favActive ? 'is-filled' : ''}" aria-hidden="true">favorite</span>
        </button>
      </div>
      <div class="card-body">
        <div>
          <button type="button" class="card-title-btn" data-open-detail="${escapeHtml(place.id)}">
            ${escapeHtml(place.name)}
          </button>
          <p class="card-area">
            <span class="material-symbols-outlined" aria-hidden="true">location_on</span>
            <span>${escapeHtml(place.area)}</span>
          </p>
        </div>
        <div class="card-footer">
          <span class="card-price tabular-nums">${escapeHtml(place.priceLabel || 'Gratis / Terjangkau')}</span>
          <a
            href="${escapeHtml(mapsUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-maps-chip"
            aria-label="Buka rute ${escapeHtml(place.name)} di Google Maps"
          >
            <span class="material-symbols-outlined" aria-hidden="true">directions</span>
            <span>Maps</span>
          </a>
        </div>
      </div>
    </article>
  `;
}

/* ==========================================================================
   Featured Places (1 per category, carousel paging)
   ========================================================================== */
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid || !placesData.length) return;

  const categories = ['Kafe Belajar', 'Kuliner', 'Wisata', 'Santai'];
  const featured = categories.map(cat => {
    const list = placesData.filter(p => p.category === cat);
    if (!list.length) return null;
    const idx = ((featuredPage % list.length) + list.length) % list.length;
    return list[idx];
  }).filter(Boolean);

  grid.innerHTML = featured.map(p => createPlaceCardHtml(p, { lazy: false })).join('');
}

/* ==========================================================================
   3-Step Quiz & Transparent Recommendations
   ========================================================================== */
function runQuizRecommendation() {
  if (!placesData.length) return;

  const mood = document.getElementById('selectSuasana').value;
  const budget = Number(document.getElementById('selectBujet').value);
  const need = document.getElementById('selectKebutuhan').value;
  const category = document.getElementById('selectKategori').value;

  const pool = category === 'Semua'
    ? placesData
    : placesData.filter(p => p.category === category);

  const scored = pool.map(place => {
    let score = 0;
    const matchesNeed = Array.isArray(place.needs) && place.needs.includes(need);
    const matchesMood = Array.isArray(place.mood) && place.mood.includes(mood);
    const matchesBudget = Number(place.budgetLevel) === budget;
    const nearBudget = Math.abs(Number(place.budgetLevel) - budget) === 1;

    if (matchesNeed) score += 4;
    if (matchesMood) score += 3;
    if (matchesBudget) score += 3;
    else if (nearBudget) score += 1;

    return {
      place,
      score,
      matchesNeed,
      matchesMood,
      matchesBudget
    };
  });

  scored.sort((a, b) => b.score - a.score);
  const top3 = scored.slice(0, 3);
  if (!top3.length) return;

  renderRecommendationResults({ mood, budget, need, category }, top3);

  const recSection = document.getElementById('rekomendasi');
  if (recSection) {
    recSection.hidden = false;
    recSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function buildTransparentReasons(item, answers) {
  const { place, matchesNeed, matchesMood, matchesBudget } = item;
  const needLabel = NEED_LABELS[answers.need] || answers.need;
  const moodLabel = MOOD_LABELS[answers.mood] || answers.mood;
  const budgetLabel = BUDGET_LABELS[answers.budget] || 'Sesuai';
  const facilitiesText = Array.isArray(place.facilities) && place.facilities.length
    ? place.facilities.slice(0, 3).join(', ')
    : 'Fasilitas memadai';

  const needReason = matchesNeed
    ? `Kebutuhan ${needLabel}: Cocok untuk ${needLabel.toLowerCase()}, didukung ${facilitiesText.toLowerCase()}.`
    : `Kebutuhan ${needLabel}: Tetap nyaman dikunjungi dengan ${facilitiesText.toLowerCase()}.`;

  const moodReason = matchesMood
    ? `Suasana ${moodLabel}: Karakter tempat ini bernuansa ${moodLabel.toLowerCase()} di kawasan ${place.area}.`
    : `Suasana ${moodLabel}: Menawarkan suasana ${(place.mood || []).map(m => MOOD_LABELS[m] || m).join(' dan ').toLowerCase() || 'nyaman'} di ${place.area}.`;

  const budgetReason = matchesBudget
    ? `Bujet ${budgetLabel}: Perkiraan biaya ${place.priceLabel}, sesuai dengan pilihan bujetmu.`
    : `Bujet ${budgetLabel}: Perkiraan biaya ${place.priceLabel} (${BUDGET_LABELS[place.budgetLevel] || 'fleksibel'}).`;

  return { needReason, moodReason, budgetReason };
}

function renderRecommendationResults(answers, top3) {
  const chipsEl = document.getElementById('quizAnswerChips');
  const primarySlot = document.getElementById('primaryRecSlot');
  const altSlot = document.getElementById('alternativesSlot');
  if (!chipsEl || !primarySlot || !altSlot) return;

  const moodText = MOOD_LABELS[answers.mood] || answers.mood;
  const budgetText = BUDGET_LABELS[answers.budget] || answers.budget;
  const needText = NEED_LABELS[answers.need] || answers.need;

  chipsEl.innerHTML = `
    <span class="answer-chip">
      <span class="material-symbols-outlined" aria-hidden="true">spa</span>
      <span>Suasana: ${escapeHtml(moodText)}</span>
    </span>
    <span class="answer-chip">
      <span class="material-symbols-outlined" aria-hidden="true">account_balance_wallet</span>
      <span>Bujet: ${escapeHtml(budgetText)}</span>
    </span>
    <span class="answer-chip">
      <span class="material-symbols-outlined" aria-hidden="true">local_cafe</span>
      <span>Kebutuhan: ${escapeHtml(needText)}</span>
    </span>
  `;

  const primary = top3[0];
  const p = primary.place;
  const pFav = isFavorite(p.id);
  const pReasons = buildTransparentReasons(primary, answers);

  primarySlot.innerHTML = `
    <article class="primary-rec-card" aria-label="Rekomendasi Utama">
      <div class="primary-rec-media">
        <img
          src="${escapeHtml(getImagePath(p))}"
          alt="${escapeHtml(p.name)} di ${escapeHtml(p.area)}"
          width="640"
          height="480"
        >
        <span class="rec-badge-pill">Rekomendasi Utama</span>
        <button
          type="button"
          class="fav-float-btn"
          data-fav-id="${escapeHtml(p.id)}"
          aria-label="Simpan ${escapeHtml(p.name)} ke favorit"
          aria-pressed="${pFav}"
        >
          <span class="material-symbols-outlined ${pFav ? 'is-filled' : ''}" aria-hidden="true">favorite</span>
        </button>
      </div>
      <div class="primary-rec-body">
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div class="rec-meta-top">
            <span class="rec-cat-pill">
              <span class="material-symbols-outlined" style="font-size: 16px;" aria-hidden="true">${escapeHtml(getCategoryIcon(p.category))}</span>
              <span>${escapeHtml(getCategoryLabel(p.category))}</span>
            </span>
            <span class="rec-price tabular-nums">Perkiraan ${escapeHtml(p.priceLabel)}</span>
          </div>

          <div>
            <h3 class="rec-title">${escapeHtml(p.name)}</h3>
            <p class="rec-location-line">
              <span class="material-symbols-outlined" aria-hidden="true">location_on</span>
              <span>${escapeHtml(p.area)} · Jam buka perkiraan: ${escapeHtml(p.hours || 'Cek di Maps')}</span>
            </p>
          </div>

          <div class="reason-box">
            <p class="reason-box-title">Alasan Kecocokan</p>
            <ul class="reason-list">
              <li>
                <span class="material-symbols-outlined" aria-hidden="true">local_cafe</span>
                <span>${escapeHtml(pReasons.needReason)}</span>
              </li>
              <li>
                <span class="material-symbols-outlined" aria-hidden="true">spa</span>
                <span>${escapeHtml(pReasons.moodReason)}</span>
              </li>
              <li>
                <span class="material-symbols-outlined" aria-hidden="true">account_balance_wallet</span>
                <span>${escapeHtml(pReasons.budgetReason)}</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="rec-actions">
          <button type="button" class="btn-outline-pill" data-open-detail="${escapeHtml(p.id)}">
            <span>Lihat Detail</span>
          </button>
          <a
            href="${escapeHtml(getMapsUrl(p))}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-solid-pill"
          >
            <span class="material-symbols-outlined" style="font-size: 18px;" aria-hidden="true">directions</span>
            <span>Buka Rute di Google Maps</span>
          </a>
        </div>
      </div>
    </article>
  `;

  const alts = top3.slice(1);
  altSlot.innerHTML = alts.map((item, index) => {
    const alt = item.place;
    const altFav = isFavorite(alt.id);
    const reasons = buildTransparentReasons(item, answers);

    return `
      <article class="alt-card">
        <div class="alt-card-media">
          <img
            src="${escapeHtml(getImagePath(alt))}"
            alt="${escapeHtml(alt.name)} di ${escapeHtml(alt.area)}"
            width="640"
            height="360"
            loading="lazy"
          >
          <span class="rec-badge-pill">Alternatif ${index + 1} · ${escapeHtml(getCategoryLabel(alt.category))}</span>
        </div>
        <div class="alt-card-body">
          <div style="display: flex; flex-direction: column; gap: 10px;">
            <div class="alt-card-head">
              <div>
                <h4 style="margin: 0; font-size: 20px; color: var(--ink);">${escapeHtml(alt.name)}</h4>
                <p style="margin: 4px 0 0; font-size: 14px; color: var(--ink-variant);">
                  ${escapeHtml(alt.area)} · Perkiraan ${escapeHtml(alt.priceLabel)}
                </p>
              </div>
              <button
                type="button"
                class="btn-circle-icon"
                data-fav-id="${escapeHtml(alt.id)}"
                aria-label="Simpan ${escapeHtml(alt.name)} ke favorit"
                aria-pressed="${altFav}"
              >
                <span class="material-symbols-outlined ${altFav ? 'is-filled' : ''}" aria-hidden="true">favorite</span>
              </button>
            </div>
            <p class="alt-card-reason">
              <strong>Cocok karena:</strong> ${escapeHtml(alt.description)} (${escapeHtml(reasons.budgetReason)})
            </p>
          </div>
          <div class="rec-actions">
            <button type="button" class="btn-outline-pill" data-open-detail="${escapeHtml(alt.id)}">
              <span>Lihat Detail</span>
            </button>
            <a
              href="${escapeHtml(getMapsUrl(alt))}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-solid-pill"
            >
              <span class="material-symbols-outlined" style="font-size: 18px;" aria-hidden="true">directions</span>
              <span>Buka Rute di Google Maps</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ==========================================================================
   Explore 100 Places Grid, Filter & Search
   ========================================================================== */
function getFilteredPlaces() {
  const q = searchQuery.trim().toLowerCase();

  return placesData.filter(place => {
    if (showFavoritesOnly && !isFavorite(place.id)) return false;
    if (currentCategory !== 'Semua' && place.category !== currentCategory) return false;
    if (!q) return true;

    const haystack = [
      place.name,
      place.area,
      place.address,
      place.description,
      getCategoryLabel(place.category)
    ].join(' ').toLowerCase();

    return haystack.includes(q);
  });
}

function renderExploreGrid() {
  const grid = document.getElementById('placesGrid');
  const counter = document.getElementById('resultCounter');
  const emptyBox = document.getElementById('emptyStateBox');
  const emptyTitle = document.getElementById('emptyStateTitle');
  const emptyDesc = document.getElementById('emptyStateDesc');
  const loadMoreWrap = document.getElementById('loadMoreWrap');
  if (!grid || !counter) return;

  const filtered = getFilteredPlaces();
  const visibleItems = filtered.slice(0, visibleCount);

  if (showFavoritesOnly) {
    counter.textContent = `Menampilkan ${visibleItems.length} dari ${filtered.length} tempat favorit`;
  } else {
    counter.textContent = `Menampilkan ${visibleItems.length} dari ${filtered.length} tempat`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    if (emptyBox) {
      emptyBox.hidden = false;
      if (showFavoritesOnly) {
        emptyTitle.textContent = 'Belum ada tempat favorit tersimpan';
        emptyDesc.textContent = 'Tekan ikon hati pada kartu tempat untuk menyimpannya di sini.';
      } else {
        emptyTitle.textContent = 'Tempat tidak ditemukan';
        emptyDesc.textContent = 'Coba kata kunci nama atau kawasan lain, atau tampilkan semua kategori.';
      }
    }
    if (loadMoreWrap) loadMoreWrap.hidden = true;
    return;
  }

  if (emptyBox) emptyBox.hidden = true;
  grid.innerHTML = visibleItems.map(p => createPlaceCardHtml(p, { lazy: true })).join('');

  if (loadMoreWrap) {
    loadMoreWrap.hidden = visibleCount >= filtered.length;
  }
}

function setActiveCategory(cat, { scrollToExplore = false } = {}) {
  currentCategory = cat;
  showFavoritesOnly = false;
  visibleCount = PAGE_SIZE;
  updateFavoriteBadge();

  document.querySelectorAll('[data-filter-cat]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-filter-cat') === cat);
  });
  document.querySelectorAll('[data-nav-cat]').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-nav-cat') === cat);
  });

  renderExploreGrid();

  if (scrollToExplore) {
    closeDetailView({ restoreScroll: false });
    const exploreEl = document.getElementById('jelajah');
    if (exploreEl) exploreEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ==========================================================================
   Detail View (Dedicated Split Layout)
   ========================================================================== */
function openDetailView(placeId) {
  const place = placesData.find(p => p.id === placeId);
  if (!place) return;

  currentDetailPlaceId = placeId;
  lastScrollY = window.scrollY;

  const homeStack = document.getElementById('homeBrowseStack');
  const detailView = document.getElementById('detailView');
  const breadcrumb = document.getElementById('detailBreadcrumbText');
  const slot = document.getElementById('detailContentSlot');
  if (!homeStack || !detailView || !slot) return;

  const catLabel = getCategoryLabel(place.category);
  const catIcon = getCategoryIcon(place.category);
  const favActive = isFavorite(place.id);
  const moodText = (place.mood || []).map(m => MOOD_LABELS[m] || m).join(', ') || 'Nyaman';
  const budgetText = BUDGET_LABELS[place.budgetLevel] || 'Terjangkau';

  if (breadcrumb) {
    breadcrumb.textContent = `Jelajah / ${catLabel} / ${place.name}`;
  }

  const facilitiesHtml = (place.facilities || []).map(fac => `
    <div class="facility-item">
      <span class="material-symbols-outlined" aria-hidden="true">${escapeHtml(getFacilityIcon(fac))}</span>
      <span>${escapeHtml(fac)}</span>
    </div>
  `).join('');

  const nearbyPlaces = placesData
    .filter(item => item.category === place.category && item.id !== place.id)
    .slice(0, 3);

  const nearbyHtml = nearbyPlaces.map(near => `
    <button type="button" class="nearby-card" data-open-detail="${escapeHtml(near.id)}">
      <img
        src="${escapeHtml(getImagePath(near))}"
        alt="${escapeHtml(near.name)}"
        width="76"
        height="76"
        loading="lazy"
      >
      <div>
        <h3 style="margin: 0; font-size: 16px; color: var(--ink);">${escapeHtml(near.name)}</h3>
        <p style="margin: 4px 0 0; font-size: 13px; color: var(--ink-variant);">
          ${escapeHtml(near.area)} · ${escapeHtml(near.priceLabel)}
        </p>
      </div>
    </button>
  `).join('');

  slot.innerHTML = `
    <div class="detail-split">
      <div class="detail-left">
        <div class="detail-photo-box">
          <img
            src="${escapeHtml(getImagePath(place))}"
            alt="${escapeHtml(place.name)} di ${escapeHtml(place.area)}"
            width="800"
            height="600"
          >
          <span class="rec-badge-pill" style="display: inline-flex; align-items: center; gap: 6px;">
            <span class="material-symbols-outlined" style="font-size: 16px;" aria-hidden="true">${escapeHtml(catIcon)}</span>
            <span>${escapeHtml(catLabel)} · ${escapeHtml(moodText)}</span>
          </span>
        </div>

        <div class="detail-desc-card">
          <h2 class="section-heading-sm" style="margin-bottom: 10px;">Tentang Tempat Ini</h2>
          <p style="margin: 0; font-size: 16px; line-height: 1.65; color: var(--ink-variant);">
            ${escapeHtml(place.description)}
          </p>
        </div>
      </div>

      <div class="detail-right">
        <div>
          <span class="section-eyebrow">${escapeHtml(place.area)}</span>
          <h1 class="section-heading" style="margin-top: 4px;">${escapeHtml(place.name)}</h1>
          <p class="rec-price tabular-nums" style="margin: 8px 0 0;">Perkiraan ${escapeHtml(place.priceLabel)}</p>
        </div>

        <div class="detail-attrs">
          <div class="detail-attr-row">
            <span class="material-symbols-outlined" aria-hidden="true">location_on</span>
            <div>
              <p class="detail-attr-label">Alamat</p>
              <p class="detail-attr-val">${escapeHtml(place.address || place.area)}</p>
            </div>
          </div>

          <div class="detail-attr-row">
            <span class="material-symbols-outlined" aria-hidden="true">schedule</span>
            <div>
              <p class="detail-attr-label">Jam Buka Perkiraan</p>
              <p class="detail-attr-val tabular-nums">${escapeHtml(place.hours || 'Cek di Google Maps')}</p>
            </div>
          </div>

          <div class="detail-attr-row">
            <span class="material-symbols-outlined" aria-hidden="true">sell</span>
            <div>
              <p class="detail-attr-label">Kategori &amp; Suasana</p>
              <p class="detail-attr-val">${escapeHtml(catLabel)} · ${escapeHtml(moodText)} · Bujet ${escapeHtml(budgetText)}</p>
            </div>
          </div>
        </div>

        ${facilitiesHtml ? `
          <div>
            <p class="section-eyebrow" style="color: var(--ink-variant); margin-bottom: 8px;">Fasilitas Utama</p>
            <div class="facilities-grid">${facilitiesHtml}</div>
          </div>
        ` : ''}

        <div style="display: flex; flex-direction: column; gap: 10px; padding-top: 6px;">
          <a
            href="${escapeHtml(getMapsUrl(place))}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-solid-pill"
            style="width: 100%; min-height: 48px;"
          >
            <span class="material-symbols-outlined" style="font-size: 18px;" aria-hidden="true">directions</span>
            <span>Buka Rute di Google Maps</span>
          </a>

          <button
            type="button"
            id="detailFavToggleBtn"
            class="btn-outline-pill"
            data-fav-id="${escapeHtml(place.id)}"
            aria-pressed="${favActive}"
            style="width: 100%; min-height: 48px;"
          >
            <span class="material-symbols-outlined ${favActive ? 'is-filled' : ''}" style="color: var(--primary); font-size: 18px;" aria-hidden="true">favorite</span>
            <span data-fav-label>${favActive ? 'Tersimpan di Favorit' : 'Simpan Favorit'}</span>
          </button>
        </div>
      </div>
    </div>

    ${nearbyPlaces.length ? `
      <div style="display: flex; flex-direction: column; gap: 14px; margin-top: 8px;">
        <h2 class="section-heading-sm">Tempat ${escapeHtml(catLabel)} Lain di Sekitarnya</h2>
        <div class="nearby-grid">${nearbyHtml}</div>
      </div>
    ` : ''}
  `;

  homeStack.hidden = true;
  detailView.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeDetailView({ restoreScroll = true } = {}) {
  const homeStack = document.getElementById('homeBrowseStack');
  const detailView = document.getElementById('detailView');
  if (!homeStack || !detailView || detailView.hidden) return;

  detailView.hidden = true;
  homeStack.hidden = false;
  currentDetailPlaceId = null;

  if (restoreScroll) {
    window.scrollTo({ top: lastScrollY, behavior: 'auto' });
  }
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */
function setupEventListeners() {
  // Brand link returns home
  document.getElementById('brandHomeLink')?.addEventListener('click', (e) => {
    const detailView = document.getElementById('detailView');
    if (detailView && !detailView.hidden) {
      e.preventDefault();
      closeDetailView({ restoreScroll: false });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Header & Drawer Category Navigation
  document.querySelectorAll('[data-nav-cat]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const cat = el.getAttribute('data-nav-cat');
      closeMobileDrawer();
      setActiveCategory(cat, { scrollToExplore: true });
    });
  });

  // Summary strip category shortcuts
  document.querySelectorAll('[data-summary-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-summary-cat');
      setActiveCategory(cat, { scrollToExplore: true });
    });
  });

  // Explore filter chips
  document.querySelectorAll('[data-filter-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      setActiveCategory(btn.getAttribute('data-filter-cat'));
    });
  });

  // Header Favorites Toggle
  document.getElementById('headerFavBtn')?.addEventListener('click', () => {
    closeDetailView({ restoreScroll: false });
    showFavoritesOnly = !showFavoritesOnly;
    visibleCount = PAGE_SIZE;
    updateFavoriteBadge();
    renderExploreGrid();
    const exploreEl = document.getElementById('jelajah');
    if (exploreEl) exploreEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Search Input
  const searchInput = document.getElementById('searchInput');
  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    visibleCount = PAGE_SIZE;
    renderExploreGrid();
  });

  document.getElementById('exploreSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (searchInput) searchQuery = searchInput.value;
    visibleCount = PAGE_SIZE;
    renderExploreGrid();
  });

  // Reset Filters
  document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    showFavoritesOnly = false;
    setActiveCategory('Semua');
  });

  // Load More
  document.getElementById('loadMoreBtn')?.addEventListener('click', () => {
    visibleCount += PAGE_SIZE;
    renderExploreGrid();
  });

  // Featured Carousel
  document.getElementById('featuredPrevBtn')?.addEventListener('click', () => {
    featuredPage -= 1;
    renderFeatured();
  });

  document.getElementById('featuredNextBtn')?.addEventListener('click', () => {
    featuredPage += 1;
    renderFeatured();
  });

  // Quiz Step Tabs
  document.querySelectorAll('.quiz-tab[data-quiz-step]').forEach(tab => {
    tab.addEventListener('click', () => {
      const step = tab.getAttribute('data-quiz-step');
      document.querySelectorAll('.quiz-tab').forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('[data-step-field]').forEach(field => {
        field.classList.toggle('is-focused-step', field.getAttribute('data-step-field') === step);
      });
      const selectEl = document.querySelector(`[data-step-field="${step}"] select`);
      if (selectEl) selectEl.focus();
    });
  });

  // Quiz Form Submit
  document.getElementById('quizForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    runQuizRecommendation();
  });

  // Edit Quiz Button
  document.getElementById('editQuizBtn')?.addEventListener('click', () => {
    const quizEl = document.getElementById('kuis-jelajah');
    if (quizEl) quizEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // Detail Back Button
  document.getElementById('detailBackBtn')?.addEventListener('click', () => {
    closeDetailView({ restoreScroll: true });
  });

  // Event Delegation for Favorite & Detail Clicks
  document.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav-id]');
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.getAttribute('data-fav-id'));
      return;
    }

    const mapsLink = e.target.closest('.btn-maps-chip');
    if (mapsLink) return;

    const detailTrigger = e.target.closest('[data-open-detail]');
    if (detailTrigger) {
      openDetailView(detailTrigger.getAttribute('data-open-detail'));
    }
  });

  // Mobile Drawer Controls
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const drawerBackdrop = document.getElementById('mobileDrawerBackdrop');
  const drawerClose = document.getElementById('mobileDrawerClose');

  mobileBtn?.addEventListener('click', () => {
    if (!drawerBackdrop) return;
    drawerBackdrop.hidden = false;
    mobileBtn.setAttribute('aria-expanded', 'true');
    drawerClose?.focus();
  });

  drawerClose?.addEventListener('click', closeMobileDrawer);
  drawerBackdrop?.addEventListener('click', (e) => {
    if (e.target === drawerBackdrop) closeMobileDrawer();
  });

  document.querySelector('[data-drawer-action="quiz"]')?.addEventListener('click', () => {
    closeMobileDrawer();
    closeDetailView({ restoreScroll: false });
  });

  // Escape key closes drawer or detail view
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (drawerBackdrop && !drawerBackdrop.hidden) {
      closeMobileDrawer();
    } else if (currentDetailPlaceId) {
      closeDetailView({ restoreScroll: true });
    }
  });
}

function closeMobileDrawer() {
  const drawerBackdrop = document.getElementById('mobileDrawerBackdrop');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  if (drawerBackdrop && !drawerBackdrop.hidden) {
    drawerBackdrop.hidden = true;
    mobileBtn?.setAttribute('aria-expanded', 'false');
    mobileBtn?.focus();
  }
}
