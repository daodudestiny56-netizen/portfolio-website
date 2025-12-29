// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// ==========================================
// DOM CONTENT LOADED
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Elements
    const hiddenElements = document.querySelectorAll('section, .title, .about-containers, .experience-details-container, .contact-info-upper-container, .project-img');
    hiddenElements.forEach((el) => {
        el.classList.add('hidden');
        observer.observe(el);
    });

    // Typewriter Effect
    const textElement = document.querySelector('.section__text__p2');
    if (textElement) {
        const text = textElement.textContent;
        textElement.textContent = '';
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                textElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        typeWriter();
    }

    // Back to Top Button
    const backToTopButton = document.getElementById("back-to-top");
    
    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
                backToTopButton.style.display = "flex";
            } else {
                backToTopButton.style.display = "none";
            }
        });

        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================
    // THEME TOGGLE (Dark/Light Mode)
    // ==========================================
    const toggleSwitch = document.querySelector('#checkbox');
    const currentTheme = localStorage.getItem('theme');

    // Apply saved theme on load
    if (currentTheme) {
        document.documentElement.setAttribute('data-theme', currentTheme);
    
        if (currentTheme === 'light') {
            document.body.classList.add('light-mode');
            if (toggleSwitch) toggleSwitch.checked = true;
        }
    }

    // Theme switch function
    function switchTheme(e) {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'light');
            document.body.classList.add('light-mode');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.body.classList.remove('light-mode');
            localStorage.setItem('theme', 'dark');
        }
    }

    // Add event listener to toggle
    if (toggleSwitch) toggleSwitch.addEventListener('change', switchTheme, false);
});
