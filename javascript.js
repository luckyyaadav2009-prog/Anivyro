console.log("JS Loaded");

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".dropdown-submenu > .dropdown-toggle").forEach(function (element) {

        element.addEventListener("click", function (e) {

            e.preventDefault();
            e.stopPropagation();

            const submenu = this.nextElementSibling;

            // Close other submenus
            document.querySelectorAll(".dropdown-submenu > .dropdown-menu").forEach(function (menu) {
                if (menu !== submenu) {
                    menu.classList.remove("show");
                }
            });

            submenu.classList.toggle("show");

        });

    });

    document.addEventListener("click", function () {

        document.querySelectorAll(".dropdown-submenu > .dropdown-menu").forEach(function (menu) {

            menu.classList.remove("show");

        });

    });

});
document.addEventListener("DOMContentLoaded", function () {

    const searchForm = document.getElementById("searchForm");
    const searchInput = document.getElementById("searchInput");

    searchForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const searchText = searchInput.value.trim().toLowerCase();

        if (searchText === "") {
            alert("Please enter an anime name.");
            return;
        }

        if (searchText.includes("jujutsu") || searchText.includes("jujutsu kaisen")) {

            window.location.href = "jujutsu_kaisen.html";

        }

        else {

            alert("Anime not found!");

        }

    });

});

document.addEventListener("DOMContentLoaded", function () {

    const video = document.getElementById("saoVideo");
    const playButton = document.getElementById("playButton");

    playButton.addEventListener("click", function () {

        video.play();

        playButton.style.display = "none";

    });

    video.addEventListener("pause", function () {

        playButton.style.display = "flex";

    });

    video.addEventListener("play", function () {

        playButton.style.display = "none";

    });

});