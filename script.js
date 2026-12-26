// Smooth navigation
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', function() {
        console.log('Navigating to:', this.textContent);
    });
});

// Welcome message
window.addEventListener('load', () => {
    console.log('Welcome to Vasanth Kumar Portfolio!');
});

// Project card animation
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = '0.3s ease';
    });
});
