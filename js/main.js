// Configuración API
const API_BASE = 'https://api.tvmaze.com';

// Elementos DOM
const featuredShows = document.getElementById('featuredShows');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

let currentShows = [];

const showLoading = () => loading.style.display = 'block';
const hideLoading = () => loading.style.display = 'none';
const showError = (msg) => {
    error.innerHTML = ` <p>❌ ${msg}</p>`;
    error.style.display = 'block';
};
const hideError = () => error.style.display = 'none';

async function getFeaturedShows() {
    try {
        showLoading();
        hideError();
        
        const response = await axios.get(` ${API_BASE}/shows?page=1`);
        currentShows = response.data.slice(0, 9); 
        
        displayShows(currentShows);
        
    } catch (err) {
        showError('Error al cargar series populares');
        console.error('Error:', err);
    } finally {
        hideLoading();
    }
}
async function searchShows(query) {
    if (!query.trim()) {
        getFeaturedShows();
        return;
    }
    
    try {
        showLoading();
        hideError();
        
        const response = await axios.get(` ${API_BASE}/search/shows?q=${encodeURIComponent(query)}`);
        currentShows = response.data.map(item => item.show);
        
        displayShows(currentShows);
        
    } catch (err) {
        showError('Error en la búsqueda');
        console.error('Error:', err);
    } finally {
        hideLoading();
    }
}

function displayShows(shows) {
    if (!shows.length) {
        featuredShows.innerHTML = '<p class="no-results">No se encontraron resultados</p>';
        return;
    }
    
    const showsHTML = shows.map(show => `
        <div class="show-card" onclick="showDetails(${show.id})">
            <img src="${show.image?.medium || 'https://via.placeholder.com/210x295/333/fff?text=No+Image'}" 
                 alt="${show.name}"
                 class="show-image"
                 onerror="this.src='https://via.placeholder.com/210x295/333/fff?text=No+Image'">
            <div class="show-info">
                <h3 class="show-title">${show.name}</h3>
                <p class="show-genres">${show.genres?.join(', ') || 'Sin género'}</p>
                <div class="show-rating">
                    <span>⭐ ${show.rating?.average || 'N/A'}</span>
                    <span>${show.language || 'N/A'}</span>
                </div>
            </div>
        </div>
    `).join('');
    
    featuredShows.innerHTML = showsHTML;
}

function showDetails(showId) {
    alert(` Detalles de la serie ID: ${showId}\n\n *descripcion de la serie*`);
}

searchBtn.addEventListener('click', () => searchShows(searchInput.value));
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchShows(searchInput.value);
});

document.addEventListener('DOMContentLoaded', getFeaturedShows);