/* =========================================
   MOZHGAN — PORTFOLIO
========================================= */

const menuButton = document.getElementById("menuButton");
const mainNav = document.getElementById("mainNav");
const currentYear = document.getElementById("currentYear");


/* ================= MOBILE MENU ================= */

menuButton.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("active");

    menuButton.setAttribute(
        "aria-expanded",
        isOpen
    );

    document.body.classList.toggle(
        "menu-open",
        isOpen
    );

});


/* ================= CLOSE MENU ================= */

mainNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        mainNav.classList.remove("active");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.classList.remove(
            "menu-open"
        );

    });

});


/* ================= ESCAPE KEY ================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        mainNav.classList.remove("active");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        document.body.classList.remove(
            "menu-open"
        );

    }

});


/* ================= CURRENT YEAR ================= */

currentYear.textContent = new Date().getFullYear();