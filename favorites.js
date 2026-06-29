const favoritesContainer = document.getElementById("favoritesContainer");
const emptyState = document.getElementById("emptyState");

const addFavoriteBtn = document.getElementById("addFavoriteBtn");
const emptyAddBtn = document.getElementById("emptyAddBtn");

const favoriteModal = document.getElementById("favoriteModal");
const closeFavoriteModal = document.getElementById("closeFavoriteModal");

const favoriteForm = document.getElementById("favoriteForm");

const modalHeading = document.getElementById("modalHeading");

const movieTitleInput = document.getElementById("movieTitle");
const movieGenreInput = document.getElementById("movieGenre");
const movieYearInput = document.getElementById("movieYear");
const movieRatingInput = document.getElementById("movieRating");
const movieNoteInput = document.getElementById("movieNote");

const totalMovies = document.getElementById("totalMovies");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

let editIndex = null;

function saveFavorites() {

    localStorage.setItem("favorites", JSON.stringify(favorites));

}

function openModal(mode = "add", index = null) {

    editIndex = index;

    favoriteForm.reset();

    if (mode === "edit") {

        modalHeading.textContent = "Edit Favorite";

        const movie = favorites[index];

        movieTitleInput.value = movie.Title || "";
        movieGenreInput.value = movie.genre || "";
        movieYearInput.value = movie.Year || "";
        movieRatingInput.value = movie.myRating || "";
        movieNoteInput.value = movie.note || "";

    }

    else {

        modalHeading.textContent = "Add Favorite";

    }

    favoriteModal.classList.add("show");

}

function closeModal() {

    favoriteModal.classList.remove("show");

    editIndex = null;

}

function updateStats() {

    totalMovies.textContent = favorites.length;

}

function renderFavorites() {

    favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    updateStats();

    if (favorites.length === 0) {

        favoritesContainer.innerHTML = "";

        emptyState.style.display = "block";

        return;

    }

    emptyState.style.display = "none";

    favoritesContainer.innerHTML = "";

    favorites.forEach((movie, index) => {

        favoritesContainer.innerHTML += `

        <div class="favorite-card">

            <img
            class="movie-poster"
            src="${movie.Poster || "https://via.placeholder.com/300x450?text=No+Poster"}">

            <div class="favorite-body">

                <h2 class="movie-title">

                    ${movie.Title}

                </h2>

                <div class="movie-info">

                    <span>📅 ${movie.Year || "Unknown"}</span>

                    <span>🎭 ${movie.genre || "Unknown"}</span>

                </div>

                <div class="rating">

                    ⭐ ${movie.myRating || "-"}/10

                </div>

                <div class="love-note">

                    <h4>

                        ❤️ Why I Love It

                    </h4>

                    <p>

                        ${movie.note || "No note added."}

                    </p>

                </div>

                <div class="card-actions">

                    <button
                    class="edit-btn"
                    onclick="editFavorite(${index})">

                        ✏ Edit

                    </button>

                    <button
                    class="delete-btn"
                    onclick="deleteFavorite(${index})">

                        🗑 Delete

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}
function editFavorite(index) {

    openModal("edit", index);

}

function deleteFavorite(index) {

    if (!confirm("Remove this movie from Favorites?"))
        return;

    favorites.splice(index, 1);

    saveFavorites();

    renderFavorites();

}

favoriteForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const movie = {

        Title: movieTitleInput.value.trim(),

        Year: movieYearInput.value,

        genre: movieGenreInput.value.trim(),

        myRating: movieRatingInput.value,

        note: movieNoteInput.value.trim(),

        Poster:
            editIndex !== null
                ? favorites[editIndex].Poster
                : "",

        imdbID:
            editIndex !== null
                ? favorites[editIndex].imdbID
                : Date.now().toString()

    };

    if (editIndex !== null) {

        favorites[editIndex] = {

            ...favorites[editIndex],

            ...movie

        };

    }

    else {

        favorites.unshift(movie);

    }

    saveFavorites();

    closeModal();

    renderFavorites();

});

addFavoriteBtn.addEventListener("click", () => {

    openModal();

});

if (emptyAddBtn) {

    emptyAddBtn.addEventListener("click", () => {

        openModal();

    });

}

closeFavoriteModal.addEventListener("click", () => {

    closeModal();

});

window.addEventListener("click", function (e) {

    if (e.target === favoriteModal) {

        closeModal();

    }

});

window.editFavorite = editFavorite;

window.deleteFavorite = deleteFavorite;

renderFavorites();