// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (navLinks && navLinks.classList.contains('active') && 
            !navLinks.contains(event.target) && 
            !menuToggle.contains(event.target)) {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    
    // Auto-hide flash messages after 5 seconds
    const flashMessages = document.querySelectorAll('.flash-message');
    flashMessages.forEach(message => {
        setTimeout(() => {
            message.style.opacity = '0';
            message.style.transform = 'translateX(100%)';
            setTimeout(() => message.remove(), 300);
        }, 5000);
    });
    
    // Form validation for test page
    const personalityForm = document.getElementById('personalityForm');
    if (personalityForm) {
        personalityForm.addEventListener('submit', function(e) {
            const unanswered = [];
            const questions = document.querySelectorAll('.question-card');
            
            questions.forEach((question, index) => {
                const inputs = question.querySelectorAll('input[type="radio"]');
                const checked = Array.from(inputs).some(input => input.checked);
                
                if (!checked) {
                    unanswered.push(index + 1);
                    question.style.border = '2px solid var(--danger)';
                    question.style.animation = 'shake 0.5s ease';
                } else {
                    question.style.border = '';
                    question.style.animation = '';
                }
            });
            
            if (unanswered.length > 0) {
                e.preventDefault();
                alert(`Please answer question(s): ${unanswered.join(', ')}`);
            }
        });
    }
    
    // Add shake animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Question option selection animation
    document.querySelectorAll('.option-label').forEach(label => {
        label.addEventListener('click', function() {
            // Remove active class from all options in this question
            const parentCard = this.closest('.question-card');
            parentCard.querySelectorAll('.option-label').forEach(opt => {
                opt.style.background = '';
                opt.style.borderColor = 'var(--border-light)';
                opt.style.transform = '';
            });
            
            // Add animation to selected option
            this.style.background = 'rgba(99, 102, 241, 0.1)';
            this.style.borderColor = 'var(--accent-primary)';
            this.style.transform = 'translateX(10px)';
        });
    });
    
    // Contact form validation
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const name = this.querySelector('#name');
            const email = this.querySelector('#email');
            const message = this.querySelector('#message');
            let isValid = true;
            
            // Reset styles
            [name, email, message].forEach(input => {
                input.style.borderColor = '';
            });
            
            // Validate name
            if (!name.value.trim()) {
                name.style.borderColor = 'var(--danger)';
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) {
                email.style.borderColor = 'var(--danger)';
                isValid = false;
            }
            
            // Validate message
            if (!message.value.trim()) {
                message.style.borderColor = 'var(--danger)';
                isValid = false;
            }
            
            if (!isValid) {
                e.preventDefault();
                alert('Please fill in all required fields correctly.');
            }
        });
    }
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const submitBtn = this.querySelector('button');
            
            if (emailInput.value) {
                // Simulate submission
                submitBtn.innerHTML = '<i class="fas fa-check"></i>';
                submitBtn.style.background = 'var(--success)';
                
                setTimeout(() => {
                    emailInput.value = '';
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
                    submitBtn.style.background = '';
                    
                    // Show success message
                    const successMsg = document.createElement('div');
                    successMsg.className = 'flash-message success';
                    successMsg.style.cssText = `
                        position: fixed;
                        bottom: 20px;
                        right: 20px;
                        z-index: 1000;
                        animation: slideIn 0.3s ease;
                    `;
                    successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Subscribed successfully!';
                    
                    document.body.appendChild(successMsg);
                    setTimeout(() => successMsg.remove(), 3000);
                }, 1500);
            }
        });
    }
    
    // Add hover effects to cards
    document.querySelectorAll('.feature-card, .science-item, .step, .faq-item').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = 'var(--glow)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
    
    // Add particle effect to CTA sections
    function addParticles(selector) {
        const element = document.querySelector(selector);
        if (element) {
            particlesJS(selector.replace('.', ''), {
                particles: {
                    number: { value: 30, density: { enable: true, value_area: 800 } },
                    color: { value: "#6366f1" },
                    shape: { type: "circle" },
                    opacity: { value: 0.2, random: true },
                    size: { value: 2, random: true },
                    line_linked: {
                        enable: true,
                        distance: 150,
                        color: "#6366f1",
                        opacity: 0.1,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 1,
                        direction: "none",
                        random: true,
                        straight: false,
                        out_mode: "out",
                        bounce: false
                    }
                }
            });
        }
    }
    
    // Initialize particles on CTA sections
    addParticles('.cta');
    
    // Typing effect for hero sections
    function typeEffect(element, texts, speed = 100) {
        if (!element) return;
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isWaiting = false;
        
        function type() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                element.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                element.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            
            if (!isDeleting && charIndex === currentText.length) {
                isWaiting = true;
                setTimeout(() => {
                    isWaiting = false;
                    isDeleting = true;
                    setTimeout(type, 500);
                }, 1500);
                return;
            }
            
            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }
            
            const typeSpeed = isDeleting ? 50 : isWaiting ? 1000 : speed;
            setTimeout(type, typeSpeed);
        }
        
        type();
    }
    
    // Initialize typing effect if element exists
    const typingElement = document.querySelector('.typing-effect');
    if (typingElement) {
        const texts = typingElement.getAttribute('data-texts').split('|');
        typeEffect(typingElement, texts);
    }
});

// Add to DOMContentLoaded function:

// Smooth reveal animations for new sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            if (entry.target.dataset.aos) {
                // Trigger custom animations
                const animation = entry.target.dataset.aos;
                entry.target.style.animation = `${animation} 0.6s ease forwards`;
            }
        }
    });
}, observerOptions);

// Observe all new sections
document.querySelectorAll('.testimonials, .how-it-works, .personality-types, .faq-preview').forEach(section => {
    sectionObserver.observe(section);
});

// FAQ accordion functionality
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', function() {
        this.classList.toggle('active');
        const answer = this.querySelector('p');
        if (this.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
            answer.style.opacity = '1';
        } else {
            answer.style.maxHeight = '0';
            answer.style.opacity = '0';
        }
    });
});

// Personality type cards hover effect
document.querySelectorAll('.type-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        const icon = this.querySelector('.type-icon i');
        icon.style.transform = 'scale(1.2) rotate(5deg)';
        icon.style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        const icon = this.querySelector('.type-icon i');
        icon.style.transform = 'scale(1) rotate(0)';
    });
});

// Add scroll progress indicator
function addScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: var(--bg-gradient);
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Initialize scroll progress
addScrollProgress();

// Add to DOMContentLoaded function:

// Tab functionality for applications section
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanes = document.querySelectorAll('.tab-pane');

if (tabBtns.length) {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Show corresponding pane
            const tabId = btn.getAttribute('data-tab');
            const tabPane = document.getElementById(tabId);
            if (tabPane) {
                tabPane.classList.add('active');
            }
        });
    });
}

// FAQ accordion functionality for about page
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        // Toggle active class
        question.classList.toggle('active');
        
        // Toggle answer visibility
        const answer = question.nextElementSibling;
        if (question.classList.contains('active')) {
            answer.style.maxHeight = answer.scrollHeight + 'px';
        } else {
            answer.style.maxHeight = '0';
        }
        
        // Close other FAQ items
        faqQuestions.forEach(q => {
            if (q !== question && q.classList.contains('active')) {
                q.classList.remove('active');
                const otherAnswer = q.nextElementSibling;
                otherAnswer.style.maxHeight = '0';
            }
        });
    });
});

// Animate timeline items on scroll
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0)';
        }
    });
}, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
});

timelineItems.forEach(item => {
    item.style.opacity = '0';
    const isEven = Array.from(timelineItems).indexOf(item) % 2 === 0;
    item.style.transform = isEven ? 'translateX(-50px)' : 'translateX(50px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    timelineObserver.observe(item);
});

// Team member hover effects
const teamMembers = document.querySelectorAll('.team-member');
teamMembers.forEach(member => {
    member.addEventListener('mouseenter', () => {
        const image = member.querySelector('.member-image img');
        image.style.transform = 'scale(1.05)';
    });
    
    member.addEventListener('mouseleave', () => {
        const image = member.querySelector('.member-image img');
        image.style.transform = 'scale(1)';
    });
});

// Statistics counter animation
const statNumbers = document.querySelectorAll('.stat-number');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const target = parseInt(entry.target.textContent.replace(/[^0-9.]/g, ''));
            const suffix = entry.target.textContent.replace(/[0-9.]/g, '');
            const duration = 2000; // 2 seconds
            const step = target / (duration / 16); // 60fps
            
            let current = 0;
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                    entry.target.classList.add('animated');
                }
                entry.target.textContent = Math.floor(current) + suffix;
            }, 16);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statObserver.observe(stat);
});

// Science points animation
const sciencePoints = document.querySelectorAll('.science-point');
sciencePoints.forEach((point, index) => {
    point.style.opacity = '0';
    point.style.transform = 'translateX(20px)';
    point.style.transitionDelay = `${index * 100}ms`;
    
    const pointObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, { threshold: 0.3 });
    
    pointObserver.observe(point);
});

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent event bubbling
            navLinks.classList.toggle('active');
            this.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        if (navLinks && navLinks.classList.contains('active') && 
            !navLinks.contains(event.target) && 
            !menuToggle.contains(event.target)) {
            navLinks.classList.remove('active');
            if (menuToggle) {
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (menuToggle) {
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
    
    // ... rest of your existing JavaScript code
});