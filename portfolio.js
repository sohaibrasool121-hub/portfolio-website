/* Scroll reveal */
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  sections.forEach((sec) => {
    const top = window.scrollY;
    const offset = sec.offsetTop - 400;

    if (top > offset) {
      sec.classList.add("active");
    }
  });
});

/* MOBILE MENU */
const menuBtn = document.getElementById("menu-btn");
const navLinksContainer = document.getElementById("nav-links");

menuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  navLinksContainer.classList.toggle("active");
  
  if (navLinksContainer.classList.contains("active")) {
    menuBtn.innerHTML = "✕";
  } else {
    menuBtn.innerHTML = "☰";
  }
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinksContainer.classList.remove("active");
    menuBtn.innerHTML = "☰";
  });
});

document.addEventListener("click", (e) => {
  if (navLinksContainer.classList.contains("active") && 
      !navLinksContainer.contains(e.target) && 
      !menuBtn.contains(e.target)) {
    navLinksContainer.classList.remove("active");
    menuBtn.innerHTML = "☰";
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navLinksContainer.classList.remove("active");
    menuBtn.innerHTML = "☰";
  }
});

/* Nav active state */
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 300;

    if (scrollY >= sectionTop) {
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

/* Nav scroll effect */
const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* Typing effect */
const text = "Elite Frontend Developer";
let i = 0;

function typing() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 80);
  }
}

typing();