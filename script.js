function nextPage(pageNum) {
    // Reset all pages
    const pages = document.querySelectorAll('.page');
    const dots = document.querySelectorAll('.dot');
    
    pages.forEach((page, index) => {
        const i = index + 1;
        page.classList.remove('active', 'hidden', 'upcoming');
        
        if (i < pageNum) {
            page.classList.add('hidden');
        } else if (i === pageNum) {
            page.classList.add('active');
        } else {
            page.classList.add('upcoming');
        }
    });

    // Update Dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', (index + 1) === pageNum);
    });
}

// Confetti Effect
document.getElementById('confettiBtn').addEventListener('click', () => {
    confetti({
        particleCount: 550,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#cb69f1', '#FD4DBA', '#ffffff']
    });
});