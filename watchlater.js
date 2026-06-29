const watchLaterContainer = document.getElementById("watchLaterContainer");
const emptyState = document.getElementById("emptyState");

const addMovieBtn = document.getElementById("addMovieBtn");
const emptyAddBtn = document.getElementById("emptyAddBtn");

const watchLaterModal = document.getElementById("watchLaterModal");
const closeWatchLaterModal = document.getElementById("closeWatchLaterModal");

const watchLaterForm = document.getElementById("watchLaterForm");
const modalHeading = document.getElementById("modalHeading");

const movieTitleInput = document.getElementById("movieTitle");
const movieDateInput = document.getElementById("movieDate");
const movieGenreInput = document.getElementById("movieGenre");
const moviePriorityInput = document.getElementById("moviePriority");
const movieNoteInput = document.getElementById("movieNote");

let watchLater = JSON.parse(localStorage.getItem("watchLater")) || [];
let editIndex = null;

function saveWatchLater() {
    localStorage.setItem("watchLater", JSON.stringify(watchLater));
}

function formatDate(date) {

    if (!date) return "No Date";

    const d = new Date(date);

    const options = {
        day: "2-digit",
        month: "short",
        year: "numeric"
    };

    return d.toLocaleDateString("en-GB", options);

}

function priorityClass(priority) {

    if (priority === "High") return "high";
    if (priority === "Low") return "low";

    return "medium";

}

function openModal(mode = "add", index = null) {

    editIndex = index;

    watchLaterForm.reset();

    if (mode === "edit") {

        modalHeading.textContent = "Edit Movie";

        const movie = watchLater[index];

        movieTitleInput.value = movie.Title;
        movieDateInput.value = movie.watchDate;
        movieGenreInput.value = movie.genre;
        moviePriorityInput.value = movie.priority;
        movieNoteInput.value = movie.note || "";

    }

    else {

        modalHeading.textContent = "Add Movie";

    }

    watchLaterModal.classList.add("show");

}

function closeModal() {

    watchLaterModal.classList.remove("show");

    editIndex = null;

}

function renderMovies() {

    watchLater = JSON.parse(localStorage.getItem("watchLater")) || [];

    if (watchLater.length === 0) {

        watchLaterContainer.innerHTML = "";

        emptyState.style.display = "block";

        return;

    }

    emptyState.style.display = "none";

    watchLaterContainer.innerHTML = "";

    watchLater.forEach((movie, index) => {

        watchLaterContainer.innerHTML += `

        <div class="bookmark-card">

            <img
            class="movie-poster"
            src="${movie.Poster || "https://via.placeholder.com/300x450?text=No+Poster"}">

            <div class="bookmark-body">

                <h2 class="movie-title">

                    ${movie.Title}

                </h2>

                <div class="meta">

                    <span>

                        📅 ${formatDate(movie.watchDate)}

                    </span>

                    <span>

                        🎭 ${movie.genre || "Unknown"}

                    </span>

                </div>

                <div class="priority ${priorityClass(movie.priority)}">

                    ${movie.priority}

                </div>

                <div class="movie-note">

                    <h4>

                        📝 My Note

                    </h4>

                    <p>

                        ${movie.note || "No notes yet..."}

                    </p>

                </div>

                <div class="card-actions">

                    <button
                    class="edit-btn"
                    onclick="editMovie(${index})">

                        ✏ Edit

                    </button>

                    <button
                    class="delete-btn"
                    onclick="deleteMovie(${index})">

                        🗑 Delete

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}
function editMovie(index) {

    openModal("edit", index);

}

function deleteMovie(index) {

    if (!confirm("Delete this movie?"))
        return;

    watchLater.splice(index, 1);

    saveWatchLater();

    renderMovies();

}

function toggleWatched(index) {

    watchLater[index].watched = !watchLater[index].watched;

    saveWatchLater();

    renderMovies();

}

watchLaterForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const movie = {

        Title: movieTitleInput.value.trim(),

        watchDate: movieDateInput.value,

        genre: movieGenreInput.value.trim(),

        priority: moviePriorityInput.value,

        note: movieNoteInput.value.trim(),

        Poster:

            editIndex !== null

                ? watchLater[editIndex].Poster

                : "",

        watched:

            editIndex !== null

                ? watchLater[editIndex].watched

                : false

    };

    if (editIndex !== null) {

        watchLater[editIndex] = {

            ...watchLater[editIndex],

            ...movie

        };

    }

    else {

        watchLater.unshift(movie);

    }

    saveWatchLater();

    closeModal();

    renderMovies();

});

addMovieBtn.addEventListener("click", () => {

    openModal();

});

if (emptyAddBtn) {

    emptyAddBtn.addEventListener("click", () => {

        openModal();

    });

}

closeWatchLaterModal.addEventListener("click", () => {

    closeModal();

});

window.addEventListener("click", function (e) {

    if (e.target === watchLaterModal) {

        closeModal();

    }

});

window.editMovie = editMovie;

window.deleteMovie = deleteMovie;

window.toggleWatched = toggleWatched;

renderMovies();
