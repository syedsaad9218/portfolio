// Scroll Reveal Animation Logic
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('opacity-0', 'translate-y-10');
                entry.target.classList.add('opacity-100', 'translate-y-0');
            }
        });
    }, observerOptions);

    // Select elements to animate
    document.querySelectorAll('section h2, .glass-card').forEach((el) => {
        el.classList.add('transition', 'duration-1000', 'opacity-0', 'translate-y-10');
        observer.observe(el);
    });
});