// Portfolio JavaScript - Simple and robust

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Handle all navigation clicks
    document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // If it's an anchor link (starts with #)
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    // Smooth scroll to the element
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
            // External links (like about.html, contact.html) will work normally
        });
    });

    // Active link highlighting on scroll (only on index.html)
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-list a[href^="#"]');

    if (sections.length > 0 && navLinks.length > 0) {
        function highlightActiveLink() {
            const scrollY = window.pageYOffset;

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                const correspondingLink = document.querySelector(`.nav-list a[href="#${sectionId}"]`);

                if (correspondingLink) {
                    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                        // Remove active class from all links
                        navLinks.forEach(link => link.classList.remove('active'));
                        // Add active class to current link
                        correspondingLink.classList.add('active');
                    }
                }
            });
        }

        // Run on scroll and initially
        window.addEventListener('scroll', highlightActiveLink);
        highlightActiveLink();
    }
});

console.log('Portfolio script loaded successfully');
