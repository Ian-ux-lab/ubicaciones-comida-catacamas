import { 
  createIcons, 
  Compass,
  Utensils, 
  Beer,
  MapPin, 
  Search, 
  X, 
  RotateCcw, 
  Star, 
  Navigation, 
  Moon, 
  Sun, 
  Zap, 
  Map,
  SearchX
} from 'lucide';
import { CATEGORIES, PLACES } from './data/places.js';

const appIcons = {
  Compass,
  Utensils, 
  Beer,
  MapPin, 
  Search, 
  X, 
  RotateCcw, 
  Star, 
  Navigation, 
  Moon, 
  Sun, 
  Zap, 
  Map,
  SearchX
};

// ============================================================================
// Estado Global
// ============================================================================
const THEME_STORAGE_KEY = 'lugares_catacamas_theme';
const allPlaces = [...PLACES];
let activeCategory = 'todos';
let searchQuery = '';

// ============================================================================
// Tema (Dark / Light)
// ============================================================================
function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  setTheme(initialTheme);

  const themeBtn = document.getElementById('btn-theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  
  const themeIcon = document.getElementById('theme-icon');
  if (themeIcon) {
    themeIcon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
    refreshIcons();
  }
}

function refreshIcons() {
  createIcons({ icons: appIcons });
}

// ============================================================================
// Renderizado de Categorías
// ============================================================================
function renderCategories() {
  const container = document.getElementById('categories-container');
  if (!container) return;

  container.innerHTML = CATEGORIES.map(cat => {
    const isActive = cat.id === activeCategory;

    return `
      <button 
        class="category-pill ${isActive ? 'active' : ''}" 
        data-category="${cat.id}"
        role="tab"
        aria-selected="${isActive}"
      >
        <i data-lucide="${cat.icon}" style="width: 15px; height: 15px;"></i>
        <span>${cat.name}</span>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.category-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-category');
      renderCategories();
      renderPlaces();
    });
  });

  refreshIcons();
}

// ============================================================================
// Filtrado y Renderizado de Tarjetas
// ============================================================================
function getFilteredPlaces() {
  let result = [...allPlaces];

  // Filtro por categoría
  if (activeCategory !== 'todos') {
    result = result.filter(p => p.category === activeCategory);
  }

  // Filtro por búsqueda
  if (searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase().trim();
    result = result.filter(p => {
      const matchName = p.name.toLowerCase().includes(q);
      const matchSpecialty = (p.specialty || '').toLowerCase().includes(q);
      const matchDistance = (p.distance || '').toLowerCase().includes(q);
      const matchCategory = (p.categoryName || '').toLowerCase().includes(q);
      return matchName || matchSpecialty || matchDistance || matchCategory;
    });
  }

  return result;
}

function renderPlaces() {
  const grid = document.getElementById('places-grid');
  if (!grid) return;

  const places = getFilteredPlaces();

  if (places.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <i data-lucide="search-x" class="empty-state-icon"></i>
        <h3 class="empty-state-title">No encontramos ningún lugar</h3>
        <p class="empty-state-desc">Prueba con otra palabra clave o selecciona otra categoría.</p>
        <button class="btn-secondary" id="btn-reset-filters" style="display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.6rem 1.2rem; border-radius: var(--radius-full); border: 1px solid var(--border-subtle); cursor: pointer;">
          <i data-lucide="rotate-ccw" style="width: 14px; height: 14px;"></i>
          <span>Ver Todos</span>
        </button>
      </div>
    `;

    document.getElementById('btn-reset-filters')?.addEventListener('click', () => {
      activeCategory = 'todos';
      searchQuery = '';
      const input = document.getElementById('search-input');
      if (input) input.value = '';
      document.getElementById('search-clear-btn')?.classList.remove('visible');
      renderCategories();
      renderPlaces();
    });

    refreshIcons();
    return;
  }

  grid.innerHTML = places.map((place, index) => {
    const defaultImg = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80';
    const imageSrc = place.image || defaultImg;
    const badgeHtml = place.badge ? `<span class="place-badge-top">${place.badge}</span>` : '';

    return `
      <article class="place-card" style="animation: fade-slide-up 0.35s ease forwards ${index * 0.04}s;">
        <div class="place-card-image-wrapper">
          <img 
            src="${imageSrc}" 
            alt="${place.name}" 
            class="place-card-image"
            loading="lazy"
            onerror="this.src='${defaultImg}'"
          >
          ${badgeHtml}
        </div>

        <div class="place-card-body">
          <div class="place-header-row">
            <h3 class="place-title">${place.name}</h3>
            <div class="place-rating-badge">
              <i data-lucide="star" style="width: 12px; height: 12px; fill: currentColor;"></i>
              <span>${place.rating ? place.rating.toFixed(1) : '4.8'}</span>
            </div>
          </div>

          <div class="place-meta-line">
            <i data-lucide="map-pin" style="width: 13px; height: 13px; color: var(--brand-primary); flex-shrink: 0;"></i>
            <span>${place.distance || 'Catacamas, Olancho'}</span>
          </div>

          <div class="place-card-footer">
            <a 
              href="${place.mapsUrl}" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn-maps"
              title="Abrir en Google Maps"
            >
              <i data-lucide="navigation"></i>
              <span>Ver en Google Maps</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  refreshIcons();
}

// ============================================================================
// Búsqueda
// ============================================================================
function initSearch() {
  const searchInput = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear-btn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (clearBtn) {
        if (searchQuery.length > 0) {
          clearBtn.classList.add('visible');
        } else {
          clearBtn.classList.remove('visible');
        }
      }
      renderPlaces();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      clearBtn.classList.remove('visible');
      searchInput.focus();
      renderPlaces();
    });
  }
}

// ============================================================================
// Inicialización
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderCategories();
  renderPlaces();
  initSearch();
  refreshIcons();

  document.getElementById('brand-logo-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
