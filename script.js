// TYPING EFFECT

var typed = new Typed(".typing", {
strings: [
"Python Developer",
"Frontend Developer",
"Web Developer"
],
typeSpeed: 60,
backSpeed: 40,
loop: true
});


// NAVBAR ACTIVE LINK

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach((section) => {

const sectionTop = section.offsetTop - 100;
const sectionHeight = section.clientHeight;

if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
current = section.getAttribute("id");
}

});

navLinks.forEach((link) => {

link.classList.remove("active");

if (link.getAttribute("href") === "#" + current) {
link.classList.add("active");
}

});

});


// SMOOTH SCROLL

document.querySelectorAll("nav a").forEach(anchor => {

anchor.addEventListener("click", function(e) {

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior: "smooth"
});

});

});


// BUTTON CLICK SCROLL TO CONTACT

const btn = document.querySelector(".btn");

if(btn){
btn.addEventListener("click", () => {

document.querySelector("#contact").scrollIntoView({
behavior: "smooth"
});

});
}


// SCROLL ANIMATION

const cards = document.querySelectorAll(".project-card, .education-card, .skill-box");

const observer = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if(entry.isIntersecting){
entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0)";
}
});
});

cards.forEach(card => {
observer.observe(card);
});


// INITIAL STYLE

cards.forEach((card) => {

card.style.opacity = "0";
card.style.transform = "translateY(40px)";
card.style.transition = "0.6s";

});

const toggleBtn = document.getElementById("theme-toggle");

if(toggleBtn){
toggleBtn.addEventListener("click", () => {
document.body.classList.toggle("light");
});
}
