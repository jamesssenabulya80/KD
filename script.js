
const navToggle = document.getElementById('navToggle');
const navPopup = document.getElementById('navPopup');
const navClose = document.getElementById('navClose');
const navLinks = document.querySelectorAll('.nav-popup__link');
const loginForm = document.getElementById('loginForm');
navToggle.addEventListener('click', () => {
    navPopup.classList.add('active');
    navToggle.classList.add('active');
    document.body.style.overflow = 'hidden';
});
function closeNavigation() {
    navPopup.classList.remove('active');
    navToggle.classList.remove('active');
    document.body.style.overflow = 'auto';
}
navClose.addEventListener('click', closeNavigation);
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeNavigation();
    });
});
navPopup.addEventListener('click', (e) => {
    if (e.target === navPopup) {
        closeNavigation();
    }
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navPopup.classList.contains('active')) {
        closeNavigation();
    }
});
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;
    }
    alert(`Welcome! You're logged in with: ${email}`);
    loginForm.reset();
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.animation = 'slideInUp 0.6s ease forwards';
        }
    });
}, observerOptions);
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});
document.querySelector('.header__cta').addEventListener('click', () => {
    document.querySelector('.login-section').scrollIntoView({ behavior: 'smooth' });
});
document.querySelectorAll('.gallery__item').forEach(item => {
    item.addEventListener('click', () => {
        console.log('Gallery item clicked');
    });
});
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        navToggle.style.background = 'linear-gradient(135deg, var(--pastel-pink), var(--pastel-purple))';
        navToggle.style.boxShadow = '0 10px 30px rgba(255, 179, 217, 0.3)';
    } else {
        navToggle.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)';
    }
});
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
                imageObserver.unobserve(img);
            }
        });
    });
    document.querySelectorAll('img').forEach(img => {
        if (img.getAttribute('src')) {
            imageObserver.observe(img);
        }
    });
}
const rememberCheckbox = document.getElementById('remember');
const emailInput = document.getElementById('email');
window.addEventListener('load', () => {
    const savedEmail = localStorage.getItem('savedEmail');
    if (savedEmail) {
        emailInput.value = savedEmail;
        rememberCheckbox.checked = true;
    }
});
loginForm.addEventListener('submit', (e) => {
    if (rememberCheckbox.checked) {
        localStorage.setItem('savedEmail', emailInput.value);
    } else {
        localStorage.removeItem('savedEmail');
    }
});
function toggleBodyScroll(disable) {
    if (disable) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}
navPopup.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        const focusableElements = navPopup.querySelectorAll('a, button');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
});
const formInputs = document.querySelectorAll('.form-group__input');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = 'var(--pastel-pink)';
    });
    input.addEventListener('blur', function() {
        this.style.borderColor = '#E0E0E0';
    });
});
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        if (!name || !email || !subject || !message) {
            alert('Please fill in all required fields (marked with *)');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        alert(`Thank you, ${name}! We've received your message and will get back to you soon.`);
        contactForm.reset();
    });
}
const enrollmentBtn = document.getElementById('enrollmentBtn');
if (enrollmentBtn) {
    enrollmentBtn.addEventListener('click', () => {
        alert('Enrollment form download feature will be available soon!\nPlease contact us at (555) 123-4567 or admissions@sunshinekindergarten.edu');
    });
}
console.log('Sunshine Kindergarten website loaded successfully! 🌈');

