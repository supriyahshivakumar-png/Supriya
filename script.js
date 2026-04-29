document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-links');

    // Mobile Menu Toggle
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('ph-list');
            icon.classList.add('ph-x');
        } else {
            icon.classList.remove('ph-x');
            icon.classList.add('ph-list');
        }
    });

    // Navigation logic
    function navigateTo(targetId) {
        // Remove active class from all links and sections
        navLinks.forEach(link => link.classList.remove('active'));
        sections.forEach(section => section.classList.remove('active'));

        // Add active class to target
        const targetLink = document.querySelector(`.nav-links a[data-target="${targetId}"]`);
        const targetSection = document.getElementById(targetId);

        if (targetLink) targetLink.classList.add('active');
        if (targetSection) targetSection.classList.add('active');

        // Close mobile menu if open
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('ph-x');
        icon.classList.add('ph-list');

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Event listeners for navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            navigateTo(targetId);
            // Update URL hash without jumping
            history.pushState(null, null, `#${targetId}`);
        });
    });

    // Event listeners for internal buttons
    const ctaButtons = document.querySelectorAll('[data-target]');
    ctaButtons.forEach(btn => {
        if(!btn.classList.contains('nav-link')) { // avoid double binding
            btn.addEventListener('click', (e) => {
                if(btn.tagName === 'A' && btn.getAttribute('href') && !btn.getAttribute('href').startsWith('#')) return; // ignore real links like mailto
                
                const targetId = btn.getAttribute('data-target');
                if(targetId) {
                    e.preventDefault();
                    navigateTo(targetId);
                    history.pushState(null, null, `#${targetId}`);
                }
            });
        }
    });

    // Handle initial load based on hash
    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && document.getElementById(initialHash)) {
        navigateTo(initialHash);
    } else {
        navigateTo('home');
    }

    // Handle back/forward browser buttons
    window.addEventListener('popstate', () => {
        const hash = window.location.hash.replace('#', '');
        if (hash && document.getElementById(hash)) {
            navigateTo(hash);
        } else {
            navigateTo('home');
        }
    });

    // Handle Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;
            
            btn.textContent = 'Sending...';
            btn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                btn.textContent = 'Message Sent Successfully!';
                btn.classList.remove('btn-primary');
                btn.style.backgroundColor = '#10b981'; // Success color
                btn.style.color = '#fff';
                btn.style.borderColor = '#10b981';
                
                contactForm.reset();

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.classList.add('btn-primary');
                    btn.style = ''; // reset inline styles
                }, 3000);
            }, 1500);
        });
    }
});
