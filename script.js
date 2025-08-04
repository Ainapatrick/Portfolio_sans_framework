//scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    window.scrollY > 50
        ? navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.98)'
        : navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
});


// animation section projets
const projectCards = document.querySelectorAll(".project-card");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

projectCards.forEach(card => {
    observer.observe(card);
});

// animation section contact
const contactSection = document.querySelector(".contact");

const contactObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            contactSection.classList.add("show");
            contactObserver.unobserve(contactSection);
        }
    });
}, {
    threshold: 0.2
});

if (contactSection) {
    contactObserver.observe(contactSection);
}

//bouton menu
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

const navLinksList = document.querySelectorAll(".nav-links li a");

navLinksList.forEach(link => {
  link.addEventListener("click", () => {
    navLinksList.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});

//icone mode styles 
const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  
  const icon = themeToggle.querySelector('i');
  if (document.body.classList.contains('light')) {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  } else {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  }
});
