// Nomor WhatsApp untuk CTA
const whatsappNumber = "6282110985412"; // Format internasional (tanpa +)

// Fungsi untuk menangani Menu Toggle di Mobile
function setupMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Ganti ikon burger menjadi X saat menu terbuka
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Tutup menu saat link diklik (agar pengalaman mobile lebih baik)
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            });
        });
    }
}

// Fungsi untuk menangani Accordion (FAQ)
function setupAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const icon = header.querySelector('i');

            // Tutup semua item lain (opsional: buka hanya satu pada satu waktu)
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header) {
                    otherHeader.nextElementSibling.classList.remove('active');
                    otherHeader.querySelector('i').classList.remove('fa-chevron-up');
                    otherHeader.querySelector('i').classList.add('fa-chevron-down');
                }
            });

            // Toggle item yang diklik
            content.classList.toggle('active');
            icon.classList.toggle('fa-chevron-down');
            icon.classList.toggle('fa-chevron-up');
        });
    });
}

// Fungsi untuk menangani Buy Button (CTA WhatsApp)
function setupBuyButtons() {
    const buyButtons = document.querySelectorAll('.buy-button:not(.disabled)');

    buyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const ticketType = e.target.getAttribute('data-ticket-type') || 'General Inquiry';
            
            // Pesan WhatsApp dengan detail tiket
            const message = encodeURIComponent(
                `Hello, I would like to purchase tickets for the Hindia 'Menari Dengan Bayangan' tour. I am interested in the ${ticketType} package. Please provide the next steps for booking. (Via LieTIX.com)`
            );
            
            // URL WhatsApp
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;
            
            window.open(whatsappURL, '_blank');
        });
    });

    // Tambahkan fungsionalitas ke tombol CTA navigasi/fixed mobile
    const ctaButtons = document.querySelectorAll('.nav-cta, .fixed-cta');
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            if (e.target.tagName !== 'A' && e.target.tagName !== 'BUTTON') return;
            // Ini akan mengarahkan ke bagian #tickets, yang sudah di-handle oleh HTML anchor, 
            // tapi kita bisa tambahkan logika umum jika diperlukan
            console.log("Navigating to tickets section.");
        });
    });
}

// Fungsi untuk Animasi saat Scroll (membuat animasi hanya muncul ketika elemen terlihat)
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Hapus opacity: 0 yang diset di CSS
                entry.target.style.opacity = 1; 
                // Biarkan CSS menjalankan animasinya
            }
        });
    }, {
        rootMargin: '0px',
        threshold: 0.1 // Mulai animasi ketika 10% elemen terlihat
    });

    // Ambil semua elemen dengan class animasi
    const animatedElements = document.querySelectorAll('[class*="animate-"]');
    
    animatedElements.forEach(el => {
        // Set opacity 0 secara eksplisit jika belum diset oleh CSS
        if(window.getComputedStyle(el).opacity === '0') {
             observer.observe(el);
        }
    });
}


// Jalankan semua fungsi saat dokumen dimuat
document.addEventListener('DOMContentLoaded', () => {
    setupMenuToggle();
    setupAccordion();
    setupBuyButtons();
    // Inisialisasi animasi saat scroll
    setupScrollAnimations(); 
});