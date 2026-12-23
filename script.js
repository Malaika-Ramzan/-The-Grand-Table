
// =========================================
// THE GRAND TABLE — JAVASCRIPT
// =========================================


// 1. PRELOADER

window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");

    setTimeout(() => {
        preloader.classList.add("hide");
    }, 700);
});


// 2. STICKY NAVIGATION

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
});


// 3. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link, .nav-book");

function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
});

navItems.forEach(link => {
    link.addEventListener("click", closeMenu);
});


// 4. ACTIVE NAVIGATION LINKS

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navigationLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, {
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


// 5. MENU CATEGORY FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        foodCards.forEach(card => {

            const category = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                selectedCategory === category;

            card.classList.toggle("hide", !shouldShow);
        });

    });

});


// 6. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// 7. RESERVATION DATE VALIDATION

const dateInput = document.getElementById("date");

function getLocalDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

dateInput.min = getLocalDate();


// 8. RESERVATION FORM

const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");

reservationForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!reservationForm.reportValidity()) {
        return;
    }

    // Check selected date again
    if (dateInput.value < getLocalDate()) {
        formMessage.textContent =
            "Please select today or a future date.";

        formMessage.classList.add("show");
        return;
    }

    const customerName = document.getElementById("name").value.trim();
    const guests = document.getElementById("guests").value;
    const selectedDate = dateInput.value;
    const selectedTime = document.getElementById("time").value;

    if (!customerName) {
        return;
    }

    formMessage.innerHTML = `
        <strong>Thank you, ${escapeHTML(customerName)}!</strong><br>
        Your reservation request has been recorded in this demo.<br>
        Date: ${escapeHTML(selectedDate)}<br>
        Time: ${escapeHTML(selectedTime)}<br>
        Guests: ${escapeHTML(guests)}<br><br>
        This is a front-end demonstration only. No restaurant has
        received your booking.
    `;

    formMessage.classList.add("show");

    reservationForm.reset();

    dateInput.min = getLocalDate();

    formMessage.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

});


// 9. SAFE TEXT DISPLAY

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}


// 10. DYNAMIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();
