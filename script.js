/* =========================================
   ULTRA PREMIUM FOODIO ANIMATIONS
========================================= */

feather.replace();

/* =========================================
FEATHER ICONS
========================================= */

feather.replace();

/* =========================================
PREMIUM NAVBAR SCROLL EFFECT
========================================= */

const navbar = document.querySelector(".ultra-navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 40){

        navbar.style.background = `
        linear-gradient(
        135deg,
        rgba(10,12,28,0.92),
        rgba(20,18,40,0.82)
        )
        `;

        navbar.style.backdropFilter = "blur(35px)";

        navbar.style.boxShadow = `
        0 20px 60px rgba(0,0,0,0.55)
        `;

        navbar.style.transform = `
        translateX(-50%) scale(0.98)
        `;

    }else{

        navbar.style.background = `
        linear-gradient(
        135deg,
        rgba(255,255,255,0.08),
        rgba(255,255,255,0.03)
        )
        `;

        navbar.style.transform = `
        translateX(-50%) scale(1)
        `;

    }

});

/* =========================================
MAGNETIC BUTTON EFFECT
========================================= */

const magneticButtons =
document.querySelectorAll(
".gradient-btn,.icon-btn,.premium-btn"
);

magneticButtons.forEach((btn)=>{

    btn.addEventListener("mousemove",(e)=>{

        const rect = btn.getBoundingClientRect();

        const x =
        e.clientX - rect.left - rect.width/2;

        const y =
        e.clientY - rect.top - rect.height/2;

        btn.style.transform = `
        translate(${x * 0.15}px,
        ${y * 0.15}px)
        `;

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform = `
        translate(0px,0px)
        `;

    });

});

/* =========================================
   HERO PARALLAX EFFECT
========================================= */

const hero = document.querySelector(".hero");

hero.addEventListener("mousemove", (e) => {

  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  document.querySelector(".floating1").style.transform =
    `translate(${x * 40}px, ${y * 40}px)`;

  document.querySelector(".floating2").style.transform =
    `translate(${x * -50}px, ${y * -50}px)`;

  document.querySelector(".floating3").style.transform =
    `translate(${x * 30}px, ${y * -30}px)`;

});


/* =========================================
   REVEAL ON SCROLL
========================================= */

const revealElements = document.querySelectorAll(
  ".collection-card, .restaurant-card, .app-left, .app-right"
);

const revealOnScroll = () => {

  revealElements.forEach((el, index) => {

    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if(elementTop < windowHeight - 100){

      setTimeout(() => {

        el.classList.add("active");

      }, index * 120);

    }

  });

};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


/* =========================================
   MAGNETIC BUTTON EFFECT
========================================= */

const buttons = document.querySelectorAll(
  ".primary-btn, .glass-btn"
);

buttons.forEach((btn) => {

  btn.addEventListener("mousemove", (e) => {

    const rect = btn.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform =
      `translate(${x * 0.15}px, ${y * 0.15}px)`;

  });

  btn.addEventListener("mouseleave", () => {

    btn.style.transform = "translate(0px,0px)";

  });

});


/* =========================================
   PREMIUM CARD HOVER 3D EFFECT
========================================= */

const cards = document.querySelectorAll(
  ".restaurant-card, .collection-card"
);

cards.forEach((card) => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * 10;
    const rotateY = ((x / rect.width) - 0.5) * -10;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-10px)
    `;

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      translateY(0px)
    `;

  });

});


/* =========================================
   TYPING EFFECT
========================================= */

const heroTitle = document.querySelector(".hero h1");

const text = `
Discover the Best Food Around You
`;

let index = 0;

function typingEffect(){

  if(index < text.length){

    index++;

  }

}

typingEffect();


/* =========================================
   GLOW FOLLOWER
========================================= */

const glow = document.createElement("div");

glow.classList.add("cursor-glow");

document.body.appendChild(glow);

window.addEventListener("mousemove", (e) => {

  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";

});


/* =========================================
   AUTO FLOATING ANIMATION
========================================= */

gsapAnimation();

function gsapAnimation(){

  const cards = document.querySelectorAll(".restaurant-card");

  cards.forEach((card, index) => {

    card.animate(
      [
        {
          transform:"translateY(0px)"
        },
        {
          transform:"translateY(-10px)"
        },
        {
          transform:"translateY(0px)"
        }
      ],
      {
        duration:4000 + index * 500,
        iterations:Infinity
      }
    );

  });

}


/* =========================================
   SEARCH INPUT GLOW
========================================= */

const searchInputs = document.querySelectorAll(
  ".search-box input"
);

searchInputs.forEach((input) => {

  input.addEventListener("focus", () => {

    document.querySelector(".search-box").style.boxShadow =
      "0 0 40px rgba(255,122,24,0.35)";

  });

  input.addEventListener("blur", () => {

    document.querySelector(".search-box").style.boxShadow =
      "0 15px 50px rgba(0,0,0,0.35)";

  });

});


/* =========================================
   SMOOTH COUNTER ANIMATION
========================================= */

const ratings = document.querySelectorAll(".rating");

ratings.forEach((rating) => {

  const finalValue = parseFloat(rating.innerText);

  let start = 0;

  const counter = setInterval(() => {

    start += 0.1;

    rating.innerText = start.toFixed(1);

    if(start >= finalValue){

      rating.innerText = finalValue;
      clearInterval(counter);

    }

  }, 30);

});


/* =========================================
   BACKGROUND PARTICLES
========================================= */

for(let i = 0; i < 20; i++){

  const particle = document.createElement("span");

  particle.classList.add("particle");

  particle.style.left = Math.random() * 100 + "%";

  particle.style.animationDuration =
    5 + Math.random() * 10 + "s";

  particle.style.animationDelay =
    Math.random() * 5 + "s";

  document.body.appendChild(particle);

}
/* =========================================
ULTRA PREMIUM LOGO INTERACTION
========================================= */

const ultraLogo =
document.querySelector(".ultra-logo-wrap");

ultraLogo.addEventListener("mousemove",(e)=>{

    const box =
    document.querySelector(".ultra-logo-box");

    const rect =
    ultraLogo.getBoundingClientRect();

    const x =
    e.clientX - rect.left;

    const y =
    e.clientY - rect.top;

    const rotateY =
    ((x / rect.width) - 0.5) * 25;

    const rotateX =
    ((y / rect.height) - 0.5) * -25;

    box.style.transform = `
    perspective(1000px)
    rotateY(${rotateY}deg)
    rotateX(${rotateX}deg)
    scale(1.05)
    `;

});

ultraLogo.addEventListener("mouseleave",()=>{

    const box =
    document.querySelector(".ultra-logo-box");

    box.style.transform = `
    perspective(1000px)
    rotateY(0deg)
    rotateX(0deg)
    scale(1)
    `;

});
/* =========================================
ULTRA PREMIUM REELOADER SCRIPT
========================================= */

const hideLoader = () => {

    const loader = document.querySelector(".ultra-loader");

    if(loader){

        setTimeout(()=>{

            loader.style.transition = "all 1.2s cubic-bezier(.19,1,.22,1)";

            loader.style.opacity = "0";

            loader.style.visibility = "hidden";

            loader.style.transform = "scale(1.08)";

        }, 3500);

    }

};

if(document.readyState === "loading"){

    document.addEventListener("DOMContentLoaded", hideLoader);

} else {

    hideLoader();

}

/* =========================================
MOUSE INTERACTIVE GLOW
========================================= */

const ultraLoader =
document.querySelector(".ultra-loader");

if(ultraLoader){

    ultraLoader.addEventListener("mousemove",(e)=>{

        const glow =
        document.querySelector(".loader-main-glow");

        const x = e.clientX;
        const y = e.clientY;

        glow.style.left = x - 350 + "px";
        glow.style.top = y - 350 + "px";

    });

}

/* =========================================
DYNAMIC TEXT EFFECT
========================================= */

const loaderText =
document.querySelector(".loader-content p");

const words = [

    "Ultra Premium Experience Loading",
    "Initializing Luxury Interface",
    "Loading Cinematic Experience",
    "Preparing Future UI"

];

let loaderTextIndex = 0;

setInterval(()=>{

    loaderTextIndex++;

    if(loaderTextIndex >= words.length){
        loaderTextIndex = 0;
    }

    loaderText.style.opacity = "0";

    setTimeout(()=>{

        loaderText.innerText = words[loaderTextIndex];

        loaderText.style.opacity = "1";

    },300);

},2500);
/* =========================================
PREMIUM LOGO PAGE TRANSITION
========================================= */

const logoLink =
document.querySelector(".logo-home-link");

logoLink.addEventListener("click",(e)=>{

    e.preventDefault();

    /* PAGE FADE OUT */

    document.body.style.transition =
    "all 0.8s cubic-bezier(.19,1,.22,1)";

    document.body.style.opacity = "0";

    document.body.style.transform =
    "scale(1.04)";

    /* REDIRECT */

    setTimeout(()=>{

        window.location.href = "index.html";

    },700);

});