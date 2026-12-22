/* ==========================
   LEARNSPHERE JAVASCRIPT
========================== */

console.log("Welcome to LearnSphere!");


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });

});


// COURSE SEARCH AND FILTER

const searchInput = document.getElementById("courseSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const courseCards = document.querySelectorAll(".course-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "All";

function displayCourses() {

    const searchText = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    courseCards.forEach(function (card) {

        const courseName = card.querySelector("h3").textContent.toLowerCase();

        const courseDescription = card.querySelector(".course-info > p").textContent.toLowerCase();

        const courseCategory = card.dataset.category;

        const matchesSearch =
            courseName.includes(searchText) ||
            courseDescription.includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            courseCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.hidden = false;
            visibleCount++;

        } else {

            card.hidden = true;

        }

    });

    noResults.hidden = visibleCount !== 0;

}


// SEARCH EVENT

searchInput.addEventListener("input", displayCourses);


// CATEGORY FILTER

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.filter;

        displayCourses();

    });

});


// CATEGORY CARDS CLICK

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(function (card) {

    card.addEventListener("click", function () {

        selectedCategory = card.dataset.category;

        filterButtons.forEach(function (button) {

            button.classList.toggle(
                "active",
                button.dataset.filter === selectedCategory
            );

        });

        searchInput.value = "";

        displayCourses();

        document.getElementById("courses").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// BOOKMARK FUNCTIONALITY

const bookmarkButtons = document.querySelectorAll(".bookmark-btn");

bookmarkButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        button.classList.toggle("saved");

        if (button.classList.contains("saved")) {

            button.textContent = "♥";

        } else {

            button.textContent = "♡";

        }

    });

});


// INITIAL DISPLAY

displayCourses();