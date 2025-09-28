// Smooth scrolling for navigation
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// Fade-in effect for sections when scrolled into view
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight - 60) {
            sec.classList.add('visible');
        }
    });
});
window.dispatchEvent(new Event('scroll')); // initial load fade-in

// Theme Toggle (Light/Dark)
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

// Simple testimonial carousel (auto-slide)
const testimonials = document.querySelectorAll('.testimonial');
let activeIndex = 0;
function showTestimonial(idx) {
    testimonials.forEach((t, i) => t.classList.toggle('active', i === idx));
}
setInterval(() => {
    activeIndex = (activeIndex + 1) % testimonials.length;
    showTestimonial(activeIndex);
}, 5000); // change every 5 seconds
showTestimonial(activeIndex);

// Initialize particles.js for animated AI-themed background
window.onload = function() {
    particlesJS("particles-js", {
        "particles": {
            "number": {
                "value": 85,
                "density": { "enable": true, "value_area": 900 }
            },
            "color": { "value": "#00ffea" },
            "shape": {
                "type": "circle",
                "stroke": { "width": 0, "color": "#000" },
                "polygon": { "nb_sides": 5 }
            },
            "opacity": {
                "value": 0.28,
                "random": true,
                "anim": { "enable": true, "speed": 0.5, "opacity_min": 0.1, "sync": false }
            },
            "size": {
                "value": 5,
                "random": true,
                "anim": { "enable": false, "speed": 3, "size_min": 0.15, "sync": false }
            },
            "line_linked": {
                "enable": true,
                "distance": 155,
                "color": "#00ffea",
                "opacity": 0.13,
                "width": 1.5
            },
            "move": {
                "enable": true,
                "speed": 2.5,
                "direction": "none",
                "random": true,
                "straight": false,
                "out_mode": "out"
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": { "enable": true, "mode": "grab" },
                "onclick": { "enable": true, "mode": "repulse" }
            },
            "modes": {
                "grab": { "distance": 180, "line_linked": { "opacity": 0.24 } },
                "repulse": { "distance": 180, "duration": 0.6 }
            }
        },
        "retina_detect": true
    });
};
