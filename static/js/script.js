// Animasi scroll untuk semua section
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
});
// ==================== KOMPOSISI SECTION FUNCTIONALITY ====================

// Data manfaat untuk setiap komposisi
const benefits = {
    'jahe': {
        title: 'Jahe',
        icon: '🌿',
        text: `Jahe merupakan bahan utama yang kaya akan manfaat kesehatan:
        <ul>
            <li>Mengurangi mual dan muntah secara efektif</li>
            <li>Meredakan nyeri otot dan peradangan sendi</li>
            <li>Meningkatkan sistem kekebalan tubuh</li>
            <li>Membantu pencernaan dan mengurangi gas</li>
            <li>Menghangatkan tubuh secara alami</li>
        </ul>`
    },
    'gula-aren': {
        title: 'Gula Aren',
        icon: '🍯',
        text: `Pemanis alami yang lebih sehat dibanding gula putih:
        <ul>
            <li>Indeks glikemik lebih rendah untuk diabetisi</li>
            <li>Kaya akan mineral seperti potasium dan zat besi</li>
            <li>Mengandung vitamin B kompleks</li>
            <li>Memberikan rasa manis alami tanpa bahan kimia</li>
            <li>Sumber energi yang lebih stabil dan tahan lama</li>
        </ul>`
    },
    'kayu-manis': {
        title: 'Kayu Manis',
        icon: '🥢',
        text: `Rempah aromatik dengan berbagai khasiat:
        <ul>
            <li>Membantu mengontrol kadar gula darah</li>
            <li>Kaya antioksidan yang melawan radikal bebas</li>
            <li>Memiliki sifat anti-inflamasi yang kuat</li>
            <li>Meningkatkan sensitivitas insulin</li>
            <li>Memberikan aroma dan rasa yang khas</li>
        </ul>`
    },
    'sereh': {
        title: 'Sereh',
        icon: '🌾',
        text: `Tanaman herbal dengan aroma segar dan menenangkan:
        <ul>
            <li>Membantu meredakan stres dan kecemasan</li>
            <li>Melancarkan sistem pencernaan</li>
            <li>Memiliki sifat antimikroba alami</li>
            <li>Membantu mengurangi demam</li>
            <li>Memberikan efek relaksasi dan menenangkan</li>
        </ul>`
    },
    'kencur': {
        title: 'Kencur',
        icon: '🥔',
        text: `Rimpang tradisional dengan khasiat khusus:
        <ul>
            <li>Meredakan batuk dan masuk angin</li>
            <li>Meningkatkan nafsu makan secara alami</li>
            <li>Melancarkan peredaran darah</li>
            <li>Membantu mengatasi sakit kepala</li>
            <li>Memberikan aroma dan rasa khas Indonesia</li>
        </ul>`
    },
    'kunyit': {
        title: 'Kunyit',
        icon: '✨',
        text: `Superfood dengan kandungan kurkumin tinggi:
        <ul>
            <li>Anti-inflamasi alami yang sangat kuat</li>
            <li>Meningkatkan fungsi hati dan detoksifikasi</li>
            <li>Membantu mencegah penyakit kronis</li>
            <li>Meningkatkan kesehatan dan kecantikan kulit</li>
            <li>Mendukung kesehatan sendi dan tulang</li>
        </ul>`
    },
    'madu': {
        title: 'Madu',
        icon: '🍯',
        text: `Pemanis alami dengan segudang manfaat:
        <ul>
            <li>Kaya antioksidan dan enzim pencernaan</li>
            <li>Membantu meredakan batuk dan sakit tenggorokan</li>
            <li>Meningkatkan sistem imun tubuh</li>
            <li>Sumber energi cepat yang alami</li>
            <li>Memiliki sifat antibakteri dan antijamur</li>
        </ul>`
    },
    'cengkeh': {
        title: 'Cengkeh',
        icon: '🌸',
        text: `Rempah dengan aroma kuat dan manfaat luar biasa:
        <ul>
            <li>Mengandung eugenol sebagai anti-inflamasi</li>
            <li>Membantu meredakan sakit gigi secara alami</li>
            <li>Meningkatkan kesehatan mulut dan gigi</li>
            <li>Kaya antioksidan untuk kesehatan</li>
            <li>Membantu melancarkan sistem pencernaan</li>
        </ul>`
    }
};

// Function untuk menampilkan manfaat
function showBenefits(type) {
    const benefit = benefits[type];
    const benefitsContainer = document.getElementById('benefitsContainer');
    
    if (!benefit || !benefitsContainer) return;
    
    benefitsContainer.innerHTML = `
        <div class="benefit-card">
            <div class="benefit-title">
                <span class="benefit-icon">${benefit.icon}</span>
                ${benefit.title}
            </div>
            <div class="benefit-text">${benefit.text}</div>
        </div>
    `;
    
    // Trigger animation
    setTimeout(() => {
        const card = benefitsContainer.querySelector('.benefit-card');
        if (card) {
            card.classList.add('show');
        }
    }, 10);
}

// Initialize komposisi section
function initKomposisiSection() {
    const ingredients = document.querySelectorAll('.ingredient');
    
    if (ingredients.length === 0) return;
    
    // Add click event to each ingredient
    ingredients.forEach(ingredient => {
        ingredient.addEventListener('click', function() {
            const type = this.getAttribute('data-ingredient');
            
            // Remove active class from all
            ingredients.forEach(ing => ing.classList.remove('active'));
            
            // Add active to clicked
            this.classList.add('active');
            
            // Show benefits
            showBenefits(type);
        });
    });
    
    // Show first benefit by default (Jahe)
    if (ingredients[0]) {
        ingredients[0].classList.add('active');
        showBenefits('jahe');
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initKomposisiSection);
} else {
    initKomposisiSection();
}

// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Active Link on Click & Smooth Scroll
const links = document.querySelectorAll('.nav-link');

links.forEach(link => {
    link.addEventListener('click', function(e) {
        // Hapus active dari semua link
        links.forEach(l => l.classList.remove('active'));
        
        // Tambah active ke link yang diklik
        this.classList.add('active');
        
        // Tutup mobile menu jika terbuka
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Optional: Active link berdasarkan scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    if (current) {
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
});