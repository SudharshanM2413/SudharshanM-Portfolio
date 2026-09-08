// Navigation Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active Link Highlighting
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Scroll Reveal Animations
ScrollReveal().reveal('.hero-content > *', {
    origin: 'left',
    distance: '50px',
    duration: 1000,
    delay: 200,
    interval: 100,
    easing: 'ease-out'
});

ScrollReveal().reveal('.hero-visual', {
    origin: 'right',
    distance: '100px',
    duration: 1200,
    delay: 400,
    easing: 'ease-out'
});

ScrollReveal().reveal('.section-title', {
    origin: 'bottom',
    distance: '30px',
    duration: 800,
    easing: 'ease-out'
});

ScrollReveal().reveal('.project-card', {
    origin: 'bottom',
    distance: '50px',
    duration: 1000,
    interval: 200,
    easing: 'ease-out'
});

ScrollReveal().reveal('.skill-category', {
    origin: 'bottom',
    distance: '30px',
    duration: 800,
    interval: 150,
    easing: 'ease-out'
});

ScrollReveal().reveal('.achievement-item', {
    origin: 'right',
    distance: '50px',
    duration: 1000,
    interval: 200,
    easing: 'ease-out'
});

// Contact Form Handling
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        
        // Formspree Integration
        // IMPORTANT: Replace 'YOUR_FORMSPREE_ID' with your actual Formspree ID
        // Create an account at https://formspree.io/ to get your ID
        const FORMSPREE_ID = 'mnjgwvrq'; 
        const formAction = `https://formspree.io/f/${FORMSPREE_ID}`;
        
        if (FORMSPREE_ID === 'YOUR_FORMSPREE_ID') {
            alert('Please configure your Formspree ID in assets/js/script.js to receive messages.');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        try {
            const formData = new FormData(contactForm);
            const response = await fetch(formAction, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                alert('Thank you for your message! I will get back to you soon.');
                contactForm.reset();
            } else {
                const data = await response.json();
                if (Object.hasOwn(data, 'errors')) {
                    alert(data["errors"].map(error => error["message"]).join(", "));
                } else {
                    alert('Oops! There was a problem submitting your form.');
                }
            }
        } catch (error) {
            alert('Oops! There was a problem submitting your form. Please try again later.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });
}
