// Loading Screen dan Transisi
document.addEventListener('DOMContentLoaded', function() {
    // Inisialisasi AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // Loading screen
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Simulasi loading
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        
        // Hapus loading screen setelah animasi selesai
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 2000);

    // Smooth scrolling untuk anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar active state update
    function updateActiveNav() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // Form submission handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simpan data form (bisa diganti dengan AJAX request)
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Tampilkan pesan sukses
            alert('Terima kasih! Pesan Anda telah berhasil dikirim. Kami akan menghubungi Anda segera.');
            this.reset();
        });
    }

    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Parallax effect untuk hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-section');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
});

// Refresh page dengan smooth transition
window.addEventListener('beforeunload', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease-in-out';
});

// Handle page refresh
if (performance.navigation.type === performance.navigation.TYPE_RELOAD) {
    document.body.style.animation = 'none';
    setTimeout(() => {
        document.body.style.animation = 'fadeIn 1s ease-in-out forwards';
    }, 100);
}
// Catalog Functionality
class CatalogManager {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.catalogItems = document.querySelectorAll('.catalog-item');
        this.catalogGrid = document.getElementById('catalogItems');
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.addCategoryBadges();
    }

    setupEventListeners() {
        // Filter buttons
        this.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleFilterClick(e.target);
            });
        });

        // Catalog item hover effects
        this.catalogItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                this.animateCard(item, true);
            });

            item.addEventListener('mouseleave', () => {
                this.animateCard(item, false);
            });
        });

        // Keyboard navigation for filters
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.resetFilters();
            }
        });
    }

    handleFilterClick(button) {
        // Remove active class from all buttons
        this.filterButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        });

        // Add active class to clicked button
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

        const filterValue = button.getAttribute('data-filter');
        this.filterItems(filterValue);
    }

    filterItems(filterValue) {
        let visibleItems = 0;

        this.catalogItems.forEach(item => {
            const category = item.getAttribute('data-category');
            const shouldShow = filterValue === 'all' || category === filterValue;

            if (shouldShow) {
                this.showItem(item);
                visibleItems++;
            } else {
                this.hideItem(item);
            }
        });

        this.showNoResultsMessage(visibleItems === 0);
        this.animateGrid();
    }

    showItem(item) {
        item.style.display = 'block';
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
            item.classList.remove('hidden');
        }, 50);
    }

    hideItem(item) {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        setTimeout(() => {
            item.style.display = 'none';
            item.classList.add('hidden');
        }, 300);
    }

    showNoResultsMessage(show) {
        let noResults = document.querySelector('.no-results');
        
        if (show && !noResults) {
            noResults = this.createNoResultsMessage();
            this.catalogGrid.appendChild(noResults);
        } else if (!show && noResults) {
            noResults.remove();
        }
    }

    createNoResultsMessage() {
        const noResults = document.createElement('div');
        noResults.className = 'no-results';
        noResults.innerHTML = `
            <i class="fas fa-search"></i>
            <h3>Tidak ada hasil ditemukan</h3>
            <p>Coba gunakan filter yang berbeda atau lihat semua koleksi kami.</p>
            <button class="btn btn-primary-custom mt-3" onclick="catalogManager.resetFilters()">
                Tampilkan Semua
            </button>
        `;
        return noResults;
    }

    resetFilters() {
        const allButton = document.querySelector('.filter-btn[data-filter="all"]');
        if (allButton) {
            this.handleFilterClick(allButton);
        }
    }

    animateCard(card, isHovering) {
        if (isHovering) {
            card.style.transform = 'translateY(-10px)';
        } else {
            card.style.transform = 'translateY(0)';
        }
    }

    animateGrid() {
        this.catalogGrid.style.opacity = '0.7';
        setTimeout(() => {
            this.catalogGrid.style.opacity = '1';
        }, 300);
    }

    addCategoryBadges() {
        this.catalogItems.forEach(item => {
            const category = item.getAttribute('data-category');
            const card = item.querySelector('.catalog-card');
            const badge = this.createCategoryBadge(category);
            card.appendChild(badge);
        });
    }

    createCategoryBadge(category) {
        const badge = document.createElement('div');
        badge.className = 'catalog-badge';
        
        const categoryNames = {
            'pelaminan': 'Pelaminan',
            'backdrop': 'Backdrop',
            'dekorasi': 'Dekorasi',
            'aksesoris': 'Aksesoris'
        };

        badge.textContent = categoryNames[category] || category;
        return badge;
    }

    // Method to dynamically add new catalog items
    addCatalogItem(itemData) {
        const itemElement = this.createCatalogItemElement(itemData);
        this.catalogGrid.appendChild(itemElement);
        
        // Re-initialize event listeners for new item
        this.catalogItems = document.querySelectorAll('.catalog-item');
        this.setupEventListenersForItem(itemElement);
    }

    createCatalogItemElement(itemData) {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6 catalog-item';
        col.setAttribute('data-category', itemData.category);
        col.setAttribute('data-aos', 'fade-up');

        col.innerHTML = `
            <div class="catalog-card">
                <img src="${itemData.image}" alt="${itemData.title}" class="catalog-image">
                <div class="catalog-content">
                    <h3 class="catalog-title">${itemData.title}</h3>
                    <div class="catalog-details">
                        ${itemData.details.map(detail => `
                            <div class="detail-item">
                                <span class="detail-label">${detail.label}:</span>
                                <span class="detail-value">${detail.value}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="budget-info">
                        <div class="budget-title">Budget Mulai Dari:</div>
                        <div class="budget-range">${itemData.budget}</div>
                    </div>
                    <div class="free-items">
                        <div class="free-title">Gratis:</div>
                        ${itemData.freeItems.map(item => `
                            <div class="free-item">${item}</div>
                        `).join('')}
                    </div>
                    <p class="catalog-note">${itemData.note}</p>
                </div>
            </div>
        `;

        return col;
    }

    setupEventListenersForItem(item) {
        item.addEventListener('mouseenter', () => {
            this.animateCard(item, true);
        });

        item.addEventListener('mouseleave', () => {
            this.animateCard(item, false);
        });
    }

    // Search functionality
    searchItems(searchTerm) {
        searchTerm = searchTerm.toLowerCase();
        let visibleItems = 0;

        this.catalogItems.forEach(item => {
            const title = item.querySelector('.catalog-title').textContent.toLowerCase();
            const details = item.querySelector('.catalog-details').textContent.toLowerCase();
            const matches = title.includes(searchTerm) || details.includes(searchTerm);

            if (matches) {
                this.showItem(item);
                visibleItems++;
            } else {
                this.hideItem(item);
            }
        });

        this.showNoResultsMessage(visibleItems === 0);
    }
}

// Initialize Catalog Manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.catalogManager = new CatalogManager();

    // Add search functionality if search input exists
    const searchInput = document.getElementById('catalogSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            catalogManager.searchItems(e.target.value);
        });
    }

    // Add loading simulation for catalog
    simulateCatalogLoading();
});

// Simulate catalog loading (optional)
function simulateCatalogLoading() {
    const catalogSection = document.querySelector('.catalog-section');
    if (catalogSection) {
        catalogSection.style.opacity = '0';
        
        setTimeout(() => {
            catalogSection.style.transition = 'opacity 0.5s ease';
            catalogSection.style.opacity = '1';
        }, 500);
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CatalogManager;
}