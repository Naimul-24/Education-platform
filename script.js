/* ==========================================
   eLearning Academy
   Main JavaScript
========================================== */

// ==============================
// Mobile Menu
// ==============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuBtn.innerHTML = navLinks.classList.contains("active")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});

// ==============================
// Close Menu on Link Click
// ==============================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});

// ==============================
// Sticky Header
// ==============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.classList.add("sticky");

    }else{

        header.classList.remove("sticky");

    }

});

// ==============================
// Scroll to Top Button
// ==============================

const topBtn = document.createElement("button");

topBtn.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

topBtn.className = "scroll-top";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        topBtn.classList.add("show");

    }else{

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ==============================
// Reveal Animation
// ==============================

const revealElements =
document.querySelectorAll(".reveal");

const reveal = ()=>{

    revealElements.forEach(el=>{

        const windowHeight =
        window.innerHeight;

        const top =
        el.getBoundingClientRect().top;

        if(top < windowHeight - 100){

            el.classList.add("active");

        }

    });

};

window.addEventListener("scroll",reveal);

reveal();

// ==============================
// Counter Animation
// ==============================

const counters =
document.querySelectorAll(".counter");

const speed = 80;

counters.forEach(counter=>{

    const update = ()=>{

        const target =
        +counter.dataset.target;

        const current =
        +counter.innerText;

        const increment =
        Math.ceil(target / speed);

        if(current < target){

            counter.innerText =
            current + increment;

            setTimeout(update,25);

        }else{

            counter.innerText =
            target;

        }

    };

    update();

});

// ==============================
// Active Nav Link
// ==============================

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const top=
        section.offsetTop-120;

        const height=
        section.clientHeight;

        if(scrollY >= top){

            current=section.getAttribute("id");

        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#"+current){

            link.classList.add("active");

        }

    });

});

// ==============================
// Smooth Scroll
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
        document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ==============================
// Hero Typing Effect
// ==============================

const typingText =
document.querySelector(".typing-text");

if(typingText){

    const words = [

        "Learn New Skills",
        "Build Your Career",
        "Study Anytime",
        "Join eLearning Academy"

    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect(){

        const currentWord =
        words[wordIndex];

        if(isDeleting){

            typingText.textContent =
            currentWord.substring(0,charIndex--);

        }else{

            typingText.textContent =
            currentWord.substring(0,charIndex++);

        }

        let speed = isDeleting ? 60 : 120;

        if(!isDeleting && charIndex === currentWord.length + 1){

            isDeleting = true;

            speed = 1500;

        }

        if(isDeleting && charIndex === 0){

            isDeleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

        setTimeout(typeEffect,speed);

    }

    typeEffect();

}

// ==============================
// FAQ Accordion
// ==============================

const faqItems =
document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

    const question =
    item.querySelector(".faq-question");

    question.addEventListener("click",()=>{

        item.classList.toggle("active");

    });

});

// ==============================
// Testimonial Slider
// ==============================

const slides =
document.querySelectorAll(".testimonial");

let slideIndex = 0;

function showSlides(){

    slides.forEach(slide=>{

        slide.classList.remove("active");

    });

    slideIndex++;

    if(slideIndex > slides.length){

        slideIndex = 1;

    }

    slides[slideIndex-1].classList.add("active");

}

if(slides.length){

    showSlides();

    setInterval(showSlides,5000);

}

// ==============================
// Preloader
// ==============================

window.addEventListener("load",()=>{

    const loader =
    document.querySelector(".preloader");

    if(loader){

        loader.classList.add("hide");

        setTimeout(()=>{

            loader.remove();

        },600);

    }

});

// ==============================
// Current Year
// ==============================

const year =
document.querySelector(".current-year");

if(year){

    year.textContent =
    new Date().getFullYear();

}

// ==============================
// Contact Form Validation
// ==============================

const contactForm =
document.querySelector(".contact-form");

if(contactForm){

    contactForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const name =
        contactForm.querySelector("[name='name']");

        const email =
        contactForm.querySelector("[name='email']");

        const message =
        contactForm.querySelector("[name='message']");

        if(
            name.value.trim() === "" ||
            email.value.trim() === "" ||
            message.value.trim() === ""
        ){

            alert("Please fill in all fields.");

            return;

        }

        const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailPattern.test(email.value)){

            alert("Please enter a valid email.");

            return;

        }

        alert("Message sent successfully!");

        contactForm.reset();

    });

}

// ==============================
// Course Search
// ==============================

const searchInput =
document.querySelector("#courseSearch");

const courseCards =
document.querySelectorAll(".course-card");

if(searchInput){

    searchInput.addEventListener("keyup",()=>{

        const value =
        searchInput.value.toLowerCase();

        courseCards.forEach(card=>{

            const text =
            card.innerText.toLowerCase();

            if(text.includes(value)){

                card.style.display = "block";

            }else{

                card.style.display = "none";

            }

        });

    });

}

// ==============================
// Course Filter
// ==============================

const filterButtons =
document.querySelectorAll(".filter-btn");

if(filterButtons.length){

    filterButtons.forEach(button=>{

        button.addEventListener("click",()=>{

            document
            .querySelector(".filter-btn.active")
            ?.classList.remove("active");

            button.classList.add("active");

            const category =
            button.dataset.filter;

            courseCards.forEach(card=>{

                if(
                    category === "all" ||
                    card.dataset.category === category
                ){

                    card.style.display = "block";

                }else{

                    card.style.display = "none";

                }

            });

        });

    });

}

// ==============================
// Image Lightbox
// ==============================

const galleryImages =
document.querySelectorAll(".gallery img");

if(galleryImages.length){

    const lightbox =
    document.createElement("div");

    lightbox.className =
    "lightbox";

    document.body.appendChild(lightbox);

    galleryImages.forEach(image=>{

        image.addEventListener("click",()=>{

            lightbox.classList.add("show");

            lightbox.innerHTML = `
                <img src="${image.src}">
            `;

        });

    });

    lightbox.addEventListener("click",()=>{

        lightbox.classList.remove("show");

    });

}

// ==============================
// Scroll Progress Bar
// ==============================

const progress =
document.createElement("div");

progress.className =
"scroll-progress";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

    const scrollTop =
    document.documentElement.scrollTop;

    const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const percent =
    (scrollTop / height) * 100;

    progress.style.width =
    percent + "%";

});

// ==============================
// Lazy Loading Images
// ==============================

const lazyImages =
document.querySelectorAll("img[data-src]");

const lazyObserver =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const img =
            entry.target;

            img.src =
            img.dataset.src;

            img.removeAttribute("data-src");

            lazyObserver.unobserve(img);

        }

    });

});

lazyImages.forEach(img=>{

    lazyObserver.observe(img);

});

// ==============================
// Copy Email Button
// ==============================

const copyButton =
document.querySelector(".copy-email");

if(copyButton){

    copyButton.addEventListener("click",()=>{

        navigator.clipboard.writeText(
            copyButton.dataset.email
        );

        copyButton.innerText =
        "Copied!";

        setTimeout(()=>{

            copyButton.innerText =
            "Copy Email";

        },2000);

    });

}

/* ==========================================
   Premium JavaScript Features
========================================== */

// ==============================
// Dark Mode Toggle
// ==============================

const themeToggle =
document.querySelector(".theme-toggle");

if(themeToggle){

    const savedTheme =
    localStorage.getItem("theme");

    if(savedTheme === "dark"){

        document.body.classList.add("dark-mode");

    }

    themeToggle.addEventListener("click",()=>{

        document.body.classList.toggle("dark-mode");

        localStorage.setItem(

            "theme",

            document.body.classList.contains("dark-mode")
            ? "dark"
            : "light"

        );

    });

}

// ==============================
// Auto Theme Detection
// ==============================

if(

    window.matchMedia("(prefers-color-scheme: dark)").matches &&

    !localStorage.getItem("theme")

){

    document.body.classList.add("dark-mode");

}

// ==============================
// Reading Progress Circle
// ==============================

const progressCircle =
document.querySelector(".progress-circle");

if(progressCircle){

    window.addEventListener("scroll",()=>{

        const totalHeight =

        document.documentElement.scrollHeight -

        window.innerHeight;

        const progress =

        window.scrollY / totalHeight;

        const degree =

        progress * 360;

        progressCircle.style.background =

        `conic-gradient(var(--primary) ${degree}deg,#ddd ${degree}deg)`;

    });

}

// ==============================
// Animated Skill Bars
// ==============================

const skills =
document.querySelectorAll(".skill-progress");

const skillObserver =
new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.width =

            entry.target.dataset.width;

        }

    });

});

skills.forEach(skill=>{

    skillObserver.observe(skill);

});

// ==============================
// Floating Elements Animation
// ==============================

const floatingItems =
document.querySelectorAll(".floating");

floatingItems.forEach((item,index)=>{

    let direction = 1;

    let position = 0;

    setInterval(()=>{

        position += direction;

        item.style.transform =

        `translateY(${position}px)`;

        if(position > 15 || position < -15){

            direction *= -1;

        }

    },60);

});

// ==============================
// Mouse Glow Effect
// ==============================

const glow =
document.querySelector(".cursor-glow");

if(glow){

    document.addEventListener("mousemove",(e)=>{

        glow.style.left =
        e.clientX + "px";

        glow.style.top =
        e.clientY + "px";

    });

}

// ==============================
// Animated Numbers On Scroll
// ==============================

const numbers =
document.querySelectorAll(".stat-number");

const numberObserver =
new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const el = entry.target;

            const target =
            +el.dataset.target;

            let count = 0;

            const increment =

            target / 100;

            const timer = setInterval(()=>{

                count += increment;

                el.innerText =

                Math.floor(count);

                if(count >= target){

                    el.innerText = target;

                    clearInterval(timer);

                }

            },20);

        }

    });

});

numbers.forEach(number=>{

    numberObserver.observe(number);

});

// ==============================
// Countdown Timer
// ==============================

const countdown =
document.querySelector(".countdown");

if(countdown){

    const endDate =

    new Date("December 31, 2026 23:59:59");

    setInterval(()=>{

        const now =
        new Date().getTime();

        const distance =

        endDate - now;

        const days =

        Math.floor(distance / (1000*60*60*24));

        const hours =

        Math.floor(

        (distance%(1000*60*60*24))/

        (1000*60*60));

        countdown.innerHTML =

        `${days} Days ${hours} Hours`;

    },1000);

}

// ==============================
// Infinite Logo Slider Pause
// ==============================

const logoSlider =
document.querySelector(".logo-track");

if(logoSlider){

    logoSlider.addEventListener("mouseenter",()=>{

        logoSlider.style.animationPlayState =
        "paused";

    });

    logoSlider.addEventListener("mouseleave",()=>{

        logoSlider.style.animationPlayState =
        "running";

    });

}

// ==============================
// Button Ripple Effect
// ==============================

document.querySelectorAll(".btn").forEach(button=>{

    button.addEventListener("click",(e)=>{

        const ripple =
        document.createElement("span");

        ripple.className = "ripple";

        ripple.style.left =
        e.offsetX + "px";

        ripple.style.top =
        e.offsetY + "px";

        button.appendChild(ripple);

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});

// ==============================
// Page Loader Percentage
// ==============================

const loaderText =
document.querySelector(".loader-percent");

if(loaderText){

    let value = 0;

    const timer =
    setInterval(()=>{

        value++;

        loaderText.innerHTML =
        value + "%";

        if(value >= 100){

            clearInterval(timer);

        }

    },20);

}

/* ==========================================
   Part 5 - Professional Features
========================================== */

// ==============================
// Navbar Shadow
// ==============================

const navbar = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 20){

        navbar.classList.add("shadow");

    }else{

        navbar.classList.remove("shadow");

    }

});

// ==============================
// Disable Right Click (Optional)
// ==============================

// document.addEventListener("contextmenu",(e)=>{
//     e.preventDefault();
// });

// ==============================
// Disable Image Drag
// ==============================

document.querySelectorAll("img").forEach(img=>{

    img.setAttribute("draggable","false");

});

// ==============================
// External Links
// ==============================

document.querySelectorAll("a").forEach(link=>{

    if(

        link.hostname &&

        link.hostname !== location.hostname

    ){

        link.setAttribute("target","_blank");

        link.setAttribute(

            "rel",

            "noopener noreferrer"

        );

    }

});

// ==============================
// Video Autoplay Pause
// ==============================

const videos =
document.querySelectorAll("video");

const videoObserver =
new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.play();

        }else{

            entry.target.pause();

        }

    });

});

videos.forEach(video=>{

    videoObserver.observe(video);

});

// ==============================
// Keyboard Shortcut
// ==============================

document.addEventListener("keydown",(e)=>{

    if(e.key === "Escape"){

        navLinks.classList.remove("active");

    }

});

// ==============================
// Window Resize
// ==============================

window.addEventListener("resize",()=>{

    if(window.innerWidth > 992){

        navLinks.classList.remove("active");

    }

});

// ==============================
// Page Visibility
// ==============================

document.addEventListener(

    "visibilitychange",

    ()=>{

        if(document.hidden){

            document.title =

            "Come Back 😊";

        }else{

            document.title =

            "eLearning Academy";

        }

    }

);

// ==============================
// Console Message
// ==============================

console.log(

"%cWelcome to eLearning Academy",

"color:#4f46e5;font-size:18px;font-weight:bold;"

);

console.log(

"Designed with HTML CSS & JavaScript"

);

// ==============================
// Finished
// ==============================

console.log(

"All Scripts Loaded Successfully."

);