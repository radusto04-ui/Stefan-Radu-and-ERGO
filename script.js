function navigateTo(page) {
    window.location.href = page;
}

document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header');
    const sections = document.querySelectorAll('section');
    const footer = document.querySelector('footer');

    // Animate header
    header.style.animation = 'slideDown 0.8s ease-out';

    // Animate sections with delay
    sections.forEach((section, index) => {
        section.style.animation = `fadeInUp 0.8s ease-out ${index * 0.2}s both`;
        
        // Hover effects
        section.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
            this.style.transition = 'all 0.3s ease';
        });
        
        section.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        });
    });

    // Animate footer
    footer.style.animation = 'slideUp 0.8s ease-out';
});