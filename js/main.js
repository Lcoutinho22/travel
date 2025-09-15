const swiper = new Swiper('.swiper', {
    slidesPerView: 3,
    spaceBetween: 0,
    loop: true,
});

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-linkss");
const menuBtnIcon = document.querySelector("i");

menuBtn.addEventListener("click", (e) => {
    navLinks.classList.toggle("open");

    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute(
        "class",
        isOpen ? "ri-close-line" : "ri-menu-3-line"
    );
});

navLinks.addEventListener("click", (e) => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class" , "ri-menu-3-line");
});

const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
};

ScrollReveal().reveal(".header-image img",{
    ...scrollRevealOption,
    origin: "right",
    interval: 500,
});
ScrollReveal().reveal(".header-content h1", {
    ...scrollRevealOption,
    delay: 1500,
});
ScrollReveal().reveal(".header-content .section-description", {
    ...scrollRevealOption,
    delay: 2000,
});
ScrollReveal().reveal(".header-content form" , {
    ...scrollRevealOption,
    delay: 2500,
});
ScrollReveal().reveal(".choose-image img" , {
    ...scrollRevealOption,
    origin: "left",
});
ScrollReveal().reveal(".choose-content .section-subheader" , {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".choose-content .section-header" , {
    ...scrollRevealOption,
    delay: 1000,
});
ScrollReveal().reveal(".choose-list li" , {
    ...scrollRevealOption,
    delay: 1500,
    interval: 500,
});
ScrollReveal().reveal(".explore-image img" , {
    ...scrollRevealOption,
    origin: "right",
});
ScrollReveal().reveal(".explore-content .section-subheader" , {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".explore-content .section-header" , {
    ...scrollRevealOption,
    delay: 1000,
});
ScrollReveal().reveal(".explore-content .explore-btn" , {
    ...scrollRevealOption,
    delay: 2000,
});
ScrollReveal().reveal(".explore-grid div" , {
    duration: 1000,
    delay: 2500,
    interval: 500,
});
ScrollReveal().reveal(".subscribe-container .section-header" , {
    ...scrollRevealOption,
});
ScrollReveal().reveal(".subscribe-container .section-description" , {
    ...scrollRevealOption,
    delay: 500,
});
ScrollReveal().reveal(".subscribe-container form" , {
    ...scrollRevealOption,
    delay: 1000,
});

const next = document.getElementById("next");
const prev = document.getElementById("prev");
const clientsCards = Array.from(document.querySelectorAll(".client-card"));

next.addEventListener("click" , (e) => {
    for(let index = 0; index < clientsCards.length; index++){
        if(clientsCards[index].classList.contains("active")){
            const nextIndex = (index + 1) % clientsCards.length;
            clientsCards[index].classList.remove("active");
            clientsCards[nextIndex].classList.add("active");
            break;
        }
    }
});

prev.addEventListener("click", (e) => {
    for(let index = 0; index < clientsCards.length; index++){
        if(clientsCards[index].classList.contains("active")){
            const prevIndex = (index ? index : clientsCards.length) - 1;
            clientsCards[index].classList.remove("active");
            clientsCards[prevIndex].classList.add("active");
            break;
        }
    }
});