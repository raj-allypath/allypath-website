// AllyPath - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'rgba(255, 255, 255, 0.9)';
        }

        lastScroll = currentScroll;
    });

    // ===== MOBILE MENU =====
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        });
    });

    // ===== FORM HANDLING =====
    const clinicForm = document.getElementById('clinicForm');
    const studentForm = document.getElementById('studentForm');

    if (clinicForm) {
        clinicForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Collect form data
            const formData = new FormData(clinicForm);
            const data = Object.fromEntries(formData);

            // Store in localStorage for now (replace with actual API call)
            const submissions = JSON.parse(localStorage.getItem('clinicSubmissions') || '[]');
            submissions.push({
                ...data,
                timestamp: new Date().toISOString(),
                type: 'clinic'
            });
            localStorage.setItem('clinicSubmissions', JSON.stringify(submissions));

            // Show success message
            showSuccessMessage(clinicForm, 'Thank you! We\'ll be in touch within 24 hours to discuss your clinic\'s needs.');
        });
    }

    if (studentForm) {
        studentForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Collect form data
            const formData = new FormData(studentForm);
            const data = Object.fromEntries(formData);

            // Store in localStorage for now (replace with actual API call)
            const submissions = JSON.parse(localStorage.getItem('studentSubmissions') || '[]');
            submissions.push({
                ...data,
                timestamp: new Date().toISOString(),
                type: 'student'
            });
            localStorage.setItem('studentSubmissions', JSON.stringify(submissions));

            // Calculate and show results
            showCareerReadinessResults(data);
        });
    }

    function showSuccessMessage(form, message) {
        const existingMessage = form.querySelector('.success-message');
        if (existingMessage) existingMessage.remove();

        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.style.cssText = `
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 1.5rem;
            border-radius: 12px;
            margin-top: 1rem;
            text-align: center;
            animation: fadeInUp 0.5s ease;
        `;
        successDiv.innerHTML = `
            <svg style="width: 48px; height: 48px; margin-bottom: 0.5rem;" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <p style="font-weight: 600; margin: 0;">${message}</p>
        `;

        form.appendChild(successDiv);
        form.reset();
    }

    function showCareerReadinessResults(data) {
        const form = document.getElementById('studentForm');
        const existingMessage = form.querySelector('.success-message');
        if (existingMessage) existingMessage.remove();

        // Calculate readiness score based on anxiety level
        let readinessLevel = 'High';
        let color = '#10b981';
        let message = 'You\'re well-prepared! Our program can help you stand out even more.';

        if (data.studentAnxiety === 'high' || data.studentAnxiety === 'critical') {
            readinessLevel = 'Needs Support';
            color = '#ec4899';
            message = 'You\'re exactly who we help! Our AllyPath Framework is designed for students like you.';
        } else if (data.studentAnxiety === 'medium') {
            readinessLevel = 'Moderate';
            color = '#f59e0b';
            message = 'Good foundation! Our program can give you the edge to feel confident.';
        }

        const resultDiv = document.createElement('div');
        resultDiv.className = 'success-message';
        resultDiv.style.cssText = `
            background: white;
            border: 2px solid ${color};
            padding: 2rem;
            border-radius: 16px;
            margin-top: 1rem;
            text-align: center;
            animation: fadeInUp 0.5s ease;
        `;
        resultDiv.innerHTML = `
            <div style="font-size: 0.875rem; color: #6b7280; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem;">Your Career Readiness</div>
            <div style="font-size: 2rem; font-weight: 800; color: ${color}; margin-bottom: 1rem;">${readinessLevel}</div>
            <p style="color: #374151; margin-bottom: 1.5rem;">${message}</p>
            <p style="font-size: 0.875rem; color: #6b7280;">We'll send a personalized report to <strong>${data.studentEmail}</strong></p>
        `;

        form.appendChild(resultDiv);
        form.reset();
    }

    // ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
    const animatedElements = document.querySelectorAll('.intro-card, .clinic-benefit, .feature-card, .testimonial-card, .form-card');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ===== COUNTER ANIMATION FOR STATS =====
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                const suffix = text.replace(/[0-9]/g, '');

                if (number && !target.classList.contains('counted')) {
                    target.classList.add('counted');
                    animateCounter(target, 0, number, 2000, suffix);
                }
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => counterObserver.observe(stat));

    function animateCounter(element, start, end, duration, suffix) {
        const range = end - start;
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + range * easeProgress);

            element.textContent = current + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }

        requestAnimationFrame(updateCounter);
    }

    // ===== PARALLAX EFFECT FOR HERO =====
    const heroShapes = document.querySelectorAll('.hero-shape');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        heroShapes.forEach((shape, index) => {
            const speed = 0.1 + (index * 0.05);
            shape.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    console.log('AllyPath - Website initialized successfully');
});
