// script.js for Mina AbuSeifen Hanna Portfolio

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Toggle logic for Hero Section
    const instructorToggle = document.getElementById('instructor-toggle');
    const developerToggle = document.getElementById('developer-toggle');
    const instructorView = document.getElementById('instructor-view');
    const developerView = document.getElementById('developer-view');

    // Function to switch views
    function switchView(showInstructor) {
        if (showInstructor) {
            instructorView.style.display = 'block';
            developerView.style.display = 'none';
            instructorToggle.classList.add('btn-primary');
            instructorToggle.classList.remove('btn-outline-primary');
            developerToggle.classList.add('btn-outline-info');
            developerToggle.classList.remove('btn-info');
        } else {
            developerView.style.display = 'block';
            instructorView.style.display = 'none';
            developerToggle.classList.add('btn-info');
            developerToggle.classList.remove('btn-outline-info');
            instructorToggle.classList.add('btn-outline-primary');
            instructorToggle.classList.remove('btn-primary');
        }
    }

    // Event listeners for toggle buttons
    instructorToggle.addEventListener('click', function() {
        switchView(true);
    });

    developerToggle.addEventListener('click', function() {
        switchView(false);
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add hover effect for project cards (additional smooth animation)
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        });
    });

    // Placeholder for dynamic content loading (if needed in future)
    // For now, all content is static as per requirements
});