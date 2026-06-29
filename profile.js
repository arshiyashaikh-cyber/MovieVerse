const nameInput = document.getElementById("name");
const genreInput = document.getElementById("genre");
const actorInput = document.getElementById("actor");
const snackInput = document.getElementById("snack");
const quoteInput = document.getElementById("quote");

const saveProfile = document.getElementById("saveProfile");

const profileImage = document.getElementById("profileImage");
const imageInput = document.getElementById("imageInput");
const changePhoto = document.getElementById("changePhoto");

const favoriteCount = document.getElementById("favoriteCount");
const watchLaterCount = document.getElementById("watchLaterCount");

function updateStats() {

    const favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];

    const watchLater =
        JSON.parse(localStorage.getItem("watchLater")) || [];

    favoriteCount.textContent = favorites.length;

    watchLaterCount.textContent = watchLater.length;

}

function loadProfile() {

    const profile =
        JSON.parse(localStorage.getItem("profile")) || {};

    nameInput.value = profile.name || "";

    genreInput.value = profile.genre || "Action";

    actorInput.value = profile.actor || "";

    snackInput.value = profile.snack || "";

    quoteInput.value = profile.quote || "";

    if (profile.image) {

        profileImage.src = profile.image;

    }

}

function saveUserProfile() {

    const profile = {

        name: nameInput.value.trim(),

        genre: genreInput.value,

        actor: actorInput.value.trim(),

        snack: snackInput.value.trim(),

        quote: quoteInput.value.trim(),

        image: profileImage.src

    };

    localStorage.setItem(
        "profile",
        JSON.stringify(profile)
    );

    alert("🎉 Profile Saved!");

}

saveProfile.addEventListener("click", saveUserProfile);

changePhoto.addEventListener("click", () => {

    imageInput.click();

});
imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        profileImage.src = e.target.result;

    };

    reader.readAsDataURL(file);

});

window.addEventListener("load", () => {

    loadProfile();

    updateStats();

});

window.addEventListener("storage", () => {

    updateStats();

});