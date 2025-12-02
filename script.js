// script.js

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Animasi Fade-in Hero Content (Index Page Only) ---
    const heroContent = document.querySelector('.hero-content');
    
    setTimeout(() => {
        if (heroContent) {
            heroContent.classList.add('loaded');
        }
    }, 100); 


    // --- 2. Navbar Berubah Saat Scroll (Index Page Only) ---
    const header = document.querySelector('.main-header:not(.fixed-header)');

    window.addEventListener('scroll', () => {
        if (header) {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });

    // --- 3. Logika Search Bar (Front-End Simulasi) ---
    // Mencakup semua input search dengan ID yang berbeda
    const searchInputs = [
        document.getElementById('search-input'), 
        document.getElementById('search-input-categories'),
        document.getElementById('search-input-contact'),
        document.getElementById('search-input-favorite')
    ];

    searchInputs.forEach(input => {
        if (input) {
            input.addEventListener('keypress', function (e) {
                if (e.key === 'Enter') {
                    handleSearch(input.value.trim());
                }
            });
        }
    });


    function handleSearch(query) {
        if (query) {
            console.log(`Pencarian dipicu untuk: ${query}`);
            
            // Redirect ke halaman categories dengan parameter query
            window.location.href = `categories.html?q=${encodeURIComponent(query)}`;

        } else {
            alert('Silakan masukkan nama air terjun atau lokasi yang ingin dicari.');
        }
    }
});