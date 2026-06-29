const API_KEY = "610937a0";

// ================= DOM ELEMENTS =================
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const movieContainer = document.getElementById("movieContainer");

const movieModal = document.getElementById("movieModal");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const closeSidebar = document.getElementById("closeSidebar");

const themeBtn = document.getElementById("themeBtn");

// ================= STORAGE =================
let watchLater = JSON.parse(localStorage.getItem("watchLater")) || [];
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
window.lastMovies = [];

// ================= SIDEBAR =================
menuBtn.addEventListener("click", () => {
    sidebar.classList.add("active");
});

closeSidebar.addEventListener("click", () => {
    sidebar.classList.remove("active");
});

document.addEventListener("click", function (event) {
    if (
        sidebar.classList.contains("active") &&
        !sidebar.contains(event.target) &&
        event.target !== menuBtn
    ) {
        sidebar.classList.remove("active");
    }
});

// ================= SEARCH =================
searchBtn.addEventListener("click", searchMovie);

searchInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchMovie();
    }
});

async function searchMovie() {
    const movieName = searchInput.value.trim();

    if (movieName === "") {
        alert("Please enter a movie name!");
        return;
    }

    movieContainer.innerHTML = "<h2 class='loading'>Loading...</h2>";

    try {
        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieName}`
        );

        const data = await response.json();

        if (data.Response === "False") {
            movieContainer.innerHTML = "<h2>No movies found 😔</h2>";
            return;
        }

        displayMovies(data.Search);
    } catch (error) {
        console.log(error);
        movieContainer.innerHTML = "<h2>Something went wrong!</h2>";
    }
}

// ================= DISPLAY MOVIES =================
function displayMovies(movies) {
    window.lastMovies = movies;
    movieContainer.innerHTML = "";

    movies.forEach(movie => {
        movieContainer.innerHTML += `
        <div class="movie-card">
            <img src="${movie.Poster}" alt="${movie.Title}"
            onclick="getMovieDetails('${movie.imdbID}')">

            <h2>${movie.Title}</h2>

            <p><strong>Year:</strong> ${movie.Year}</p>
            <p><strong>Type:</strong> ${movie.Type}</p>

            <button class="favorite-btn"
            onclick='addToFavoritesById("${movie.imdbID}")'>
                ❤️ Favorite
            </button>

            <button class="watchlater-btn"
            onclick='addToWatchLaterById("${movie.imdbID}")'>
                📌 Watch Later
            </button>
        </div>
        `;
    });
}

// ================= MOVIE DETAILS MODAL =================
async function getMovieDetails(id) {
    try {
        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
        );

        const movie = await response.json();

        modalBody.innerHTML = `
            <img src="${movie.Poster}" alt="${movie.Title}">
            <h2>${movie.Title}</h2>
            <p><strong>⭐ IMDb:</strong> ${movie.imdbRating}</p>
            <p><strong>📅 Year:</strong> ${movie.Year}</p>
            <p><strong>🎭 Genre:</strong> ${movie.Genre}</p>
            <p><strong>🎬 Director:</strong> ${movie.Director}</p>
            <p><strong>🎭 Actors:</strong> ${movie.Actors}</p>
            <p><strong>⏱ Runtime:</strong> ${movie.Runtime}</p>
            <p><strong>🌍 Language:</strong> ${movie.Language}</p>
            <p><strong>🏆 Awards:</strong> ${movie.Awards}</p>
            <p><strong>📝 Plot:</strong> ${movie.Plot}</p>
        `;

        movieModal.style.display = "flex";
    } catch (error) {
        console.log(error);
    }
}

// ================= CLOSE MODAL =================
closeModal.addEventListener("click", () => {
    movieModal.style.display = "none";
});

window.addEventListener("click", (event) => {
    if (event.target === movieModal) {
        movieModal.style.display = "none";
    }
});

// ================= FAVORITES =================
function addToFavorites(movie) {
    let list = JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = list.some(item => item.imdbID === movie.imdbID);

    if (exists) {
        alert("❤️ Already in Favorites!");
        return;
    }

    list.push(movie);

    localStorage.setItem("favorites", JSON.stringify(list));

    alert("🎉 Added to Favorites!");
}

function addToFavoritesById(id) {
    const movie = window.lastMovies.find(m => m.imdbID === id);
    addToFavorites(movie);
}

// ================= WATCH LATER =================
function addToWatchLater(movie) {
    let list = JSON.parse(localStorage.getItem("watchLater")) || [];

    const exists = list.some(item => item.imdbID === movie.imdbID);

    if (exists) {
        alert("📌 Already in Watch Later!");
        return;
    }

    list.push({
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Poster: movie.Poster,
        watchDate: "2026-07-03",
        genre: movie.Genre || "",
        priority: "Medium",
        watched: false
    });

    localStorage.setItem("watchLater", JSON.stringify(list));

    alert("📌 Added to Watch Later!");
}

function addToWatchLaterById(id) {
    const movie = window.lastMovies.find(m => m.imdbID === id);
    addToWatchLater(movie);
}

// ================= THEME TOGGLE =================
themeBtn.addEventListener("click", () => {
    if (document.body.style.background === "white") {
        document.body.style.background = "#0f1117";
        document.body.style.color = "white";
    } else {
        document.body.style.background = "white";
        document.body.style.color = "black";
    }
});
