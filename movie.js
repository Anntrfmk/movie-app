const api_url_search = 'https://api.tvmaze.com/search/shows?q=';
const form = document.querySelector('.form');
const search = document.querySelector('.header-search');
const movieContainer = document.querySelector('.movies');
async function getTopMovies() {
    try {
        const response = await fetch('https://api.tvmaze.com/shows');
        const allShows = await response.json();

        // Беремо перші 100 фільмів
        const top100 = allShows.slice(0, 100);
        
        // Викликаємо функцію відмальовки всередині, передаючи ці 100 фільмів
        showMovies(top100);
        
    } catch (error) {
        console.error("Помилка:", error);
    }
}

function showMovies(data) {
    document.querySelector('.movies').innerHTML =" ";
   
    data.forEach(movie => {
        const movieItem = document.createElement('div');
        movieItem.classList.add('movie');

        // Використовуємо дані з API: movie.image.medium, movie.name, movie.rating.average
        movieItem.innerHTML = `
            <div class="movie-cover-inner">
                <img src="${movie.image ? movie.image.medium : 'https://via.placeholder.com/210x295'}" class="movie-cover" alt="${movie.name}">
                <div class="movie-cover-darknet"></div>
            </div>
            <div class="movie-info">
                <div class="movie-title">${movie.name}</div>
                <div class="movie-category">${movie.genres.join(', ')}</div>
                <div class="movie-average movie-average-${getClassByRate(movie.rating.average)}">
                    ${movie.rating.average || 'N/A'}
                </div>   
            </div>
        `;  
        movieContainer.appendChild(movieItem);
    });
}

// Допоміжна функція для кольору рейтингу
function getClassByRate(vote) {
    if (vote >= 7) return "green";
    if (vote > 5) return "orange";
    return "red";
}

// Запускаємо процес
getTopMovies();

// Функція для пошуку конкретних фільмів
async function getMovies(url) {
    try {
        const response = await fetch(url);
        const searchResults = await response.json();

        // ВАЖЛИВО: TVMaze для пошуку повертає масив об'єктів {score, show}
        // Перетворюємо його на звичайний масив фільмів
        const movies = searchResults.map(item => item.show);

        showMovies(movies); // Тепер дані підходять для вашої функції
    } catch (error) {
        console.error("Помилка при пошуку:", error);
    }
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // ПРАВИЛЬНО: використовуємо зворотні лапки ` та знак $ перед фігурними дужками
    const api_search = `${api_url_search}${search.value}`;
    
    if (search.value && search.value.trim() !== "") {
        getMovies(api_search);
    }
    
    search.value = ""; // Очищуємо поле
});