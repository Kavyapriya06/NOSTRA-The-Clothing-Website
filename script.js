/*Offer bar close*/
const offerBar = document.querySelector(".offer-bar");
const offerClose = document.getElementById("offer-close");
if (offerClose) {
  offerClose.addEventListener("click", () => {
    offerBar.classList.add("hidden");
  });
}

/*Side navbar (mobile menu)*/
const sideNavbar = document.querySelector(".side-navbar");
const sideNavbarOverlay = document.querySelector(".side-navbar-overlay");
const sideNavbarActivate = document.getElementById("side-navbar-activate");
const sideNavbarClose = document.getElementById("side-navbar-close");

function openSideNav() {
  sideNavbar.classList.add("active");
  sideNavbarOverlay.classList.add("active");
}
function closeSideNav() {
  sideNavbar.classList.remove("active");
  sideNavbarOverlay.classList.remove("active");
}

if (sideNavbarActivate) sideNavbarActivate.addEventListener("click", openSideNav);
if (sideNavbarClose) sideNavbarClose.addEventListener("click", closeSideNav);
if (sideNavbarOverlay) sideNavbarOverlay.addEventListener("click", closeSideNav);

document.querySelectorAll(".side-navbar-link a").forEach((link) => {
  link.addEventListener("click", closeSideNav);
});

/*Hero slider*/
const sliderImages = document.querySelectorAll(".slider-image");
const sliderLeft = document.getElementById("slider-left-activate");
const sliderRight = document.getElementById("slider-right-activate");
let currentSlide = 0;

function showSlide(index) {
  sliderImages.forEach((img, i) => img.classList.toggle("active", i === index));
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % sliderImages.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + sliderImages.length) % sliderImages.length;
  showSlide(currentSlide);
}

if (sliderRight) sliderRight.addEventListener("click", nextSlide);
if (sliderLeft) sliderLeft.addEventListener("click", prevSlide);

if (sliderImages.length) {
  setInterval(nextSlide, 5000);
}

/*Like buttons (Most Wanted)*/
document.querySelectorAll(".like-button").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    btn.classList.toggle("fa-regular");
    btn.classList.toggle("fa-solid");
  });
});

/*Newsletter form*/
const newsForm = document.getElementById("news-form");
const newsConfirm = document.getElementById("news-confirm");
if (newsForm) {
  newsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    newsConfirm.classList.add("show");
    newsForm.reset();
    setTimeout(() => newsConfirm.classList.remove("show"), 4000);
  });
}

/*Scroll reveal animation*/
const revealTargets = document.querySelectorAll(".initial-scroll-animate");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealTargets.forEach((el) => revealObserver.observe(el));