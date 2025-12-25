// Données des produits
const products = [
    {
        id: 1,
        name: "Four Électrique Multi-Fonctions",
        price: 599,
        description: "Four électrique avec 8 fonctions de cuisson, capacité 65L",
        category: "encastrable",
        images: [
            "assets/images/oven-electric.png",
            "assets/images/oven-electric.png",
            "assets/images/oven-electric.png"
        ],
        inStock: true,
        stockCount: 12,
        deliveryDays: "2-3 jours",
        energyClass: "A++",
        specs: { capacity: "65L", power: "3200W", dimensions: "59.5x59.5x56.5cm", weight: "32kg", functions: "8 modes", warranty: "2 ans" },
        features: ["Chaleur tournante 3D", "Nettoyage pyrolyse", "Porte froide", "Éclairage LED"]
    },
    {
        id: 2,
        name: "Four à Gaz Traditionnel",
        price: 449,
        description: "Four à gaz avec allumage électronique, sécurité thermocouple",
        category: "gaz",
        images: [
            "assets/images/oven-gas.png",
            "assets/images/oven-gas.png",
            "assets/images/oven-gas.png"
        ],
        inStock: true,
        stockCount: 8,
        deliveryDays: "2-3 jours",
        energyClass: "A",
        specs: { capacity: "58L", power: "Gaz", dimensions: "59.5x59.5x55cm", weight: "35kg", functions: "Brûleurs gaz", warranty: "2 ans" },
        features: ["Allumage électronique", "Sécurité thermocouple", "Grille émaillée", "Four catalyse"]
    },
    {
        id: 3,
        name: "Four Micro-ondes Gril",
        price: 199,
        description: "Micro-ondes avec fonction gril, 23L, 800W",
        category: "micro-ondes",
        images: [
            "assets/images/oven-microwave.png",
            "assets/images/oven-microwave.png"
        ],
        inStock: true,
        stockCount: 25,
        deliveryDays: "24h",
        energyClass: "B",
        specs: { capacity: "23L", power: "800W", dimensions: "48x35x28cm", weight: "12kg", functions: "10 programmes", warranty: "2 ans" },
        features: ["Gril quartz", "Plateau 27cm", "Décongélation auto", "Minuteur 95min"]
    },
    {
        id: 4,
        name: "Four à Pizza Professionnel",
        price: 899,
        description: "Four spécial pizza, température jusqu'à 400°C",
        category: "pro",
        images: [
            "assets/images/oven-pizza.png",
            "assets/images/oven-pizza.png"
        ],
        inStock: true,
        stockCount: 5,
        deliveryDays: "3-5 jours",
        energyClass: "A",
        specs: { capacity: "70L", power: "3500W", dimensions: "65x60x58cm", weight: "45kg", functions: "Pierre réfractaire", warranty: "3 ans" },
        features: ["Température 400°C", "Pierre cordiérite", "Sole/voûte indép.", "Minuteur pro"]
    },
    {
        id: 5,
        name: "Four Combiné Vapeur",
        price: 1299,
        description: "Four combiné chaleur tournante + vapeur, 70L",
        category: "encastrable",
        images: [
            "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1544250074-934c9ad9c012?q=80&w=800&auto=format&fit=crop"
        ],
        inStock: true,
        stockCount: 6,
        deliveryDays: "3-5 jours",
        energyClass: "A+++",
        specs: { capacity: "70L", power: "3600W", dimensions: "59.5x59.5x56.8cm", weight: "38kg", functions: "12 modes", warranty: "3 ans" },
        features: ["Vapeur 100%", "Sonde cuisson", "Nettoyage vapeur", "Écran tactile"]
    },
    {
        id: 6,
        name: "Four Encastrable Design",
        price: 799,
        description: "Four encastrable inox, design moderne, 67L",
        category: "encastrable",
        images: ["https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 10, deliveryDays: "2-3 jours", energyClass: "A+",
        specs: { capacity: "67L", power: "3300W", dimensions: "59.5x59.5x56.5cm", weight: "34kg", functions: "10 modes", warranty: "2 ans" },
        features: ["Inox anti-traces", "Commandes tactiles", "Rails télescopiques", "Porte escamotable"]
    },
    // Nouveaux produits (7-20)
    {
        id: 7,
        name: "Four Double Cavité",
        price: 1499,
        description: "Deux fours indépendants pour cuisiner simultanément",
        category: "encastrable",
        images: ["https://images.unsplash.com/photo-1544250074-934c9ad9c012?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 3, deliveryDays: "5-7 jours", energyClass: "A",
        specs: { capacity: "45L + 45L", power: "5000W", dimensions: "88x59.5x56cm", weight: "55kg", functions: "Double cuisson", warranty: "3 ans" },
        features: ["Double cavité", "Cuisson simultanée", "Chaleur tournante", "Gril indépendant"]
    },
    {
        id: 8,
        name: "Mini Four Rétro",
        price: 129,
        description: "Petit four style vintage, idéal pour studios",
        category: "pose-libre",
        images: ["https://images.unsplash.com/photo-1610473215682-6f2964e52fdb?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 15, deliveryDays: "24h", energyClass: "B",
        specs: { capacity: "18L", power: "1200W", dimensions: "40x30x25cm", weight: "8kg", functions: "Convection", warranty: "1 an" },
        features: ["Design vintage", "Compact", "Thermostat réglable", "Minuteur"]
    },
    {
        id: 9,
        name: "Four à Pain Pro",
        price: 699,
        description: "Spécial boulangerie avec injection de buée",
        category: "pro",
        images: ["https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=800&auto=format&fit=crop"],
        inStock: false, stockCount: 0, deliveryDays: "Sur commande", energyClass: "A",
        specs: { capacity: "60L", power: "3000W", dimensions: "60x60x60cm", weight: "40kg", functions: "Injection buée", warranty: "2 ans" },
        features: ["Fonction buée", "Sole réfractaire", "Programmes pain", "Levée pâte"]
    },
    {
        id: 10,
        name: "Micro-ondes Encastrable",
        price: 299,
        description: "Design noir pur, s'intègre parfaitement",
        category: "micro-ondes",
        images: ["https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 18, deliveryDays: "2-3 jours", energyClass: "A",
        specs: { capacity: "25L", power: "900W", dimensions: "59.5x38x32cm", weight: "15kg", functions: "Auto-cook", warranty: "2 ans" },
        features: ["Full Black", "Tactile", "Décongélation rapide", "Mémoire recettes"]
    },
    {
        id: 11,
        name: "Four XXL Familial",
        price: 649,
        description: "Capacité géante de 90L pour les grandes familles",
        category: "encastrable",
        images: ["https://images.unsplash.com/photo-1626708704479-281b3765e903?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 4, deliveryDays: "3-5 jours", energyClass: "A+",
        specs: { capacity: "90L", power: "3800W", dimensions: "90x60x60cm", weight: "50kg", functions: "Rotissoire", warranty: "2 ans" },
        features: ["Grande largeur 90cm", "Tournebroche", "Double ventilateur", "Rails télescopiques"]
    },
    {
        id: 12,
        name: "Pierre à Pizza Cordiérite",
        price: 39,
        description: "Accessoire pour transformer votre four en four à pizza",
        category: "accessoires",
        images: ["https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 100, deliveryDays: "24h", energyClass: "N/A",
        specs: { capacity: "N/A", power: "N/A", dimensions: "38x30x1.5cm", weight: "2kg", functions: "Cuisson pierre", warranty: "1 an" },
        features: ["Cordiérite naturelle", "Compatible tous fours", "Pâte croustillante", "Chauffe rapide"]
    },
    {
        id: 13,
        name: "Kit Nettoyage Four",
        price: 24,
        description: "Produits professionnels pour un four toujours propre",
        category: "accessoires",
        images: ["https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 50, deliveryDays: "24h", energyClass: "N/A",
        specs: { capacity: "500ml", power: "N/A", dimensions: "N/A", weight: "1kg", functions: "Dégraissant", warranty: "N/A" },
        features: ["Spray décapant", "Éponge spéciale", "Microfibre", "Bio-dégradable"]
    },
    {
        id: 14,
        name: "Four Connecté WiFi",
        price: 899,
        description: "Contrôlez votre cuisson depuis votre smartphone",
        category: "encastrable",
        images: ["https://images.unsplash.com/photo-1594008653299-ccf023675e07?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 7, deliveryDays: "2-3 jours", energyClass: "A++",
        specs: { capacity: "71L", power: "3400W", dimensions: "59.5x59.5x56cm", weight: "36kg", functions: "WiFi + App", warranty: "2 ans" },
        features: ["Application mobile", "Recettes intégrées", "Notifications fin cuisson", "Commande vocale"]
    },
    {
        id: 15,
        name: "Mini Four grille-pain",
        price: 89,
        description: "Le compagnon idéal du petit déjeuner",
        category: "pose-libre",
        images: ["https://images.unsplash.com/photo-1584622781564-1d9876a1efd1?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 30, deliveryDays: "24h", energyClass: "B",
        specs: { capacity: "10L", power: "1000W", dimensions: "35x25x20cm", weight: "4kg", functions: "Grille-pain", warranty: "1 an" },
        features: ["Chauffe rapide", "Ramasse-miettes", "Format compact", "Minuteur"]
    },
    {
        id: 16,
        name: "Four Vapeur Compact",
        price: 599,
        description: "La cuisson saine dans un format réduit (45cm)",
        category: "encastrable",
        images: ["https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 5, deliveryDays: "2-3 jours", energyClass: "A+",
        specs: { capacity: "45L", power: "2800W", dimensions: "45x59.5x55cm", weight: "28kg", functions: "Vapeur", warranty: "2 ans" },
        features: ["Hauteur 45cm", "100% Vapeur", "Réservoir amovible", "Programmes santé"]
    },
    {
        id: 17,
        name: "Plat à Rôtir Deluxe",
        price: 49,
        description: "Grand plat profond anti-adhésif avec grille",
        category: "accessoires",
        images: ["https://images.unsplash.com/photo-1584346133934-a3afd2a33c4c?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 40, deliveryDays: "24h", energyClass: "N/A",
        specs: { capacity: "XL", power: "N/A", dimensions: "40x30x8cm", weight: "1.5kg", functions: "Rôtisserie", warranty: "2 ans" },
        features: ["Anti-adhésif", "Grille incluse", "Compatible lave-vaisselle", "Poignées robustes"]
    },
    {
        id: 18,
        name: "Four Pyrolyse Noir Mat",
        price: 549,
        description: "L'élégance du noir mat avec nettoyage automatique",
        category: "encastrable",
        images: ["https://images.unsplash.com/photo-1521203004558-18e3848b598d?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 9, deliveryDays: "2-3 jours", energyClass: "A",
        specs: { capacity: "65L", power: "3200W", dimensions: "59.5x59.5x56cm", weight: "33kg", functions: "Pyrolyse", warranty: "2 ans" },
        features: ["Finition Noir Mat", "Nettoyage Pyrolyse", "Porte froide", "Chaleur pulsée"]
    },
    {
        id: 19,
        name: "Thermomètre de Four",
        price: 15,
        description: "Précision professionnelle pour vos cuissons délicates",
        category: "accessoires",
        images: ["https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 80, deliveryDays: "24h", energyClass: "N/A",
        specs: { capacity: "N/A", power: "N/A", dimensions: "7cm", weight: "0.1kg", functions: "Mesure", warranty: "2 ans" },
        features: ["Acier inoxydable", "Jusqu'à 300°C", "Accroche grille", "Grand cadran"]
    },
    {
        id: 20,
        name: "Four Dual Cook",
        price: 999,
        description: "Flexibilité totale : une porte, deux zones de cuisson",
        category: "encastrable",
        images: ["https://images.unsplash.com/photo-1556760544-740d8a7f2058?q=80&w=800&auto=format&fit=crop"],
        inStock: true, stockCount: 6, deliveryDays: "2-3 jours", energyClass: "A+",
        specs: { capacity: "75L", power: "3600W", dimensions: "59.5x59.5x57cm", weight: "42kg", functions: "Dual Cook", warranty: "2 ans" },
        features: ["Porte flexible", "Double cavité", "Rail télescopique", "75 Litres"]
    }
];

// Panier
let cart = JSON.parse(localStorage.getItem('fourmaison_cart')) || [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartModal = document.getElementById('cart-modal');
const cartBtn = document.querySelector('.cart-btn');
const closeCart = document.querySelector('.close-cart');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.querySelector('.cart-count');
const productModal = document.getElementById('product-modal');
const closeModal = document.querySelector('.close-modal');
const productModalBody = document.getElementById('product-modal-body');

// Initialisation
document.addEventListener('DOMContentLoaded', function () {
    // Déterminer sur quelle page on est
    const path = window.location.pathname;
    if (path.includes('products.html')) {
        loadCatalogProducts();
    } else {
        loadFeaturedProducts();
        initHeroSlideshow();
    }

    updateCartUI();
    setupEventListeners();
});

// Slideshow de la page d'accueil
function initHeroSlideshow() {
    const slideshow = document.getElementById('hero-slideshow');
    if (!slideshow) return;

    // Sélectionner des images de produits variées pour le slideshow
    const slideImages = [
        products[0].images[0],
        products[3].images[0],
        products[4].images[0],
        products[5].images[0]
    ];

    slideImages.forEach((img, index) => {
        const slide = document.createElement('div');
        slide.className = `hero-slide ${index === 0 ? 'active' : ''}`;
        slide.style.backgroundImage = `url('${img}')`;
        slideshow.appendChild(slide);
    });

    let currentSlide = 0;
    const slides = document.querySelectorAll('.hero-slide');

    if (slides.length > 1) {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000);
    }
}

// Charger les produits en vedette (Homepage)
function loadFeaturedProducts() {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';
    // Afficher les 6 premiers produits
    const featured = products.slice(0, 6);
    featured.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Charger tous les produits (Page Catalogue)
let currentCategory = 'all';
let currentSort = 'default';

function loadCatalogProducts() {
    if (!productsGrid) return;
    productsGrid.innerHTML = '';

    let filteredProducts = products;

    // Filtrage par catégorie
    if (currentCategory !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }

    // Tri
    if (currentSort === 'price-asc') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    // Affichage
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = '<p class="no-results">Aucun produit ne correspond à votre recherche.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });

    // Mettre à jour le compteur
    const countEl = document.getElementById('products-count');
    if (countEl) countEl.textContent = `${filteredProducts.length} produits trouvés`;
}

// Fonction de filtrage
function filterProducts(category) {
    currentCategory = category;

    // Mettre à jour les boutons actifs
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        }
    });

    loadCatalogProducts();
}

// Fonction de tri
function sortProducts(sortType) {
    currentSort = sortType;
    loadCatalogProducts();
}

// Créer une carte produit
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    // Badge SVG pour les catégories spéciales
    let categoryBadge = '';
    if (product.category === 'pro') categoryBadge = '<span class="category-badge pro">PRO</span>';

    const stockBadge = product.inStock
        ? `<span class="stock-badge in-stock"><i class="fas fa-check-circle"></i> En stock (${product.stockCount})</span>`
        : `<span class="stock-badge out-of-stock"><i class="fas fa-times-circle"></i> Rupture de stock</span>`;

    // Utiliser la première image
    const mainImage = product.images && product.images.length > 0 ? product.images[0] : 'placeholder.jpg';

    card.innerHTML = `
        <div class="product-image-container" onclick="showProductDetails(${product.id})" style="cursor: pointer;">
            <img src="${mainImage}" alt="${product.name}" class="product-image">
            ${product.energyClass !== 'N/A' ? `<span class="energy-badge">Classe ${product.energyClass}</span>` : ''}
            ${stockBadge}
            ${categoryBadge}
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">${product.price}€</p>
            <p class="product-description">${product.description}</p>
            <div class="product-meta">
                <span class="delivery-info"><i class="fas fa-truck"></i> ${product.deliveryDays}</span>
                <span class="warranty-info"><i class="fas fa-shield-alt"></i> ${product.specs.warranty}</span>
            </div>
            <div class="product-actions">
                <button class="btn btn-primary" onclick="addToCart(${product.id})" ${!product.inStock ? 'disabled' : ''}>
                    <i class="fas fa-cart-plus"></i>
                </button>
                <button class="btn btn-secondary btn-details" onclick="showProductDetails(${product.id})">
                    <i class="far fa-eye"></i> Détails
                </button>
            </div>
        </div>
    `;
    return card;
}

// Configurer les écouteurs d'événements
function setupEventListeners() {
    // Header Scroll Effect - Altech Style
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Cart modal
    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (closeCart) closeCart.addEventListener('click', closeCartModal);

    // Product modal
    if (closeModal) closeModal.addEventListener('click', closeProductModal);

    // Close modals when clicking outside
    window.addEventListener('click', function (e) {
        if (e.target === cartModal) closeCartModal();
        if (e.target === productModal) closeProductModal();
    });

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href.length <= 1) return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) checkoutBtn.addEventListener('click', checkout);

    // Filter UI events (if on products page)
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => sortProducts(e.target.value));
    }
}

// Ajouter au panier
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();

    // Animation visuelle
    showNotification('Produit ajouté au panier !');

    // Sauvegarde auto
    localStorage.setItem('fourmaison_cart', JSON.stringify(cart));
}

// Afficher les détails du produit
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    const images = product.images && product.images.length > 0 ? product.images : ['placeholder.jpg'];
    const mainImage = images[0];

    const stockStatus = product.inStock
        ? `<span class="stock-status available"><i class="fas fa-check-circle"></i> En stock - ${product.stockCount} disponibles</span>`
        : `<span class="stock-status unavailable"><i class="fas fa-times-circle"></i> Rupture de stock</span>`;

    const specsHTML = Object.entries(product.specs).map(([key, value]) => {
        const labels = {
            capacity: 'Capacité',
            power: 'Puissance',
            dimensions: 'Dimensions',
            weight: 'Poids',
            functions: 'Fonctions',
            warranty: 'Garantie'
        };
        const label = labels[key] || key.charAt(0).toUpperCase() + key.slice(1);
        return `<li><strong>${label}:</strong> ${value}</li>`;
    }).join('');

    const featuresHTML = product.features.map(feature => `<li>${feature}</li>`).join('');

    // Gallery Thumbnails HTML
    const thumbnailsHTML = images.map((img, index) => `
        <img src="${img}" 
             class="gallery-thumb ${index === 0 ? 'active' : ''}" 
             onclick="switchImage(this, '${img}')" 
             alt="${product.name} view ${index + 1}">
    `).join('');

    productModalBody.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-left">
                <div class="gallery-container">
                    <div class="main-image-wrapper" onclick="toggleZoom(this)">
                        <img src="${mainImage}" id="main-product-image" alt="${product.name}" class="product-detail-image">
                        <div class="zoom-hint"><i class="fas fa-search-plus"></i></div>
                    </div>
                    <div class="gallery-thumbnails">
                        ${thumbnailsHTML}
                    </div>
                </div>
                <div class="product-badges">
                    ${product.energyClass !== 'N/A' ? `<span class="badge energy">Classe ${product.energyClass}</span>` : ''}
                    <span class="badge delivery"><i class="fas fa-truck"></i> Livraison ${product.deliveryDays}</span>
                </div>
            </div>
            <div class="product-detail-right">
                <h2>${product.name}</h2>
                <div class="product-detail-price-section">
                    <span class="product-detail-price">${product.price}€</span>
                    ${stockStatus}
                </div>
                <p class="product-detail-description">${product.description}</p>
                
                <div class="product-detail-specs">
                    <h3><i class="fas fa-cog"></i> Spécifications Techniques</h3>
                    <ul class="specs-list">
                        ${specsHTML}
                    </ul>
                </div>
                
                <div class="product-detail-features">
                    <h3><i class="fas fa-star"></i> Points Forts</h3>
                    <ul class="features-list">
                        ${featuresHTML}
                    </ul>
                </div>
                
                <div class="product-detail-actions">
                    <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}); closeProductModal();" ${!product.inStock ? 'disabled' : ''}>
                        <i class="fas fa-cart-plus"></i> Ajouter au panier - ${product.price}€
                    </button>
                </div>
                
                <div class="product-guarantees">
                    <div class="guarantee-item">
                        <i class="fas fa-shipping-fast"></i>
                        <span>Livraison gratuite</span>
                    </div>
                    <div class="guarantee-item">
                        <i class="fas fa-undo"></i>
                        <span>Retour 30 jours</span>
                    </div>
                    <div class="guarantee-item">
                        <i class="fas fa-shield-alt"></i>
                        <span>Garantie ${product.specs.warranty}</span>
                    </div>
                    <div class="guarantee-item">
                        <i class="fas fa-lock"></i>
                        <span>Paiement sécurisé</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    productModal.style.display = 'block';
}

// Fonction pour changer l'image principale
window.switchImage = function (thumb, src) {
    const mainImg = document.getElementById('main-product-image');
    if (mainImg) {
        mainImg.style.opacity = '0.5';
        setTimeout(() => {
            mainImg.src = src;
            mainImg.style.opacity = '1';
        }, 200);
    }
    // Update active class
    document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
};

// Fonction pour le zoom
window.toggleZoom = function (wrapper) {
    const img = wrapper.querySelector('.product-detail-image');
    if (img) {
        img.classList.toggle('zoomed');
    }
};

// Ouvrir le panier
function openCart() {
    cartModal.style.display = 'block';
    updateCartDisplay();
}

// Fermer le panier
function closeCartModal() {
    cartModal.style.display = 'none';
}

// Fermer le modal produit
function closeProductModal() {
    productModal.style.display = 'none';
}

// Mettre à jour l'affichage du panier
function updateCartDisplay() {
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Votre panier est vide</p>';
        cartTotal.textContent = '0€';
        return;
    }

    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price}€</p>
            </div>
            <div class="cart-item-actions">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="btn btn-secondary" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    updateCartTotal();
}

// Mettre à jour la quantité
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartDisplay();
            updateCartUI();
            localStorage.setItem('fourmaison_cart', JSON.stringify(cart));
        }
    }
}

// Retirer du panier
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartDisplay();
    updateCartUI();
    localStorage.setItem('fourmaison_cart', JSON.stringify(cart));
}

// Calculer le total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `${total}€`;
}

// Mettre à jour l'UI du panier
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;
}

// Afficher une notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 24px;
        background: #1E293B;
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        z-index: 3000;
        animation: slideIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        box-shadow: 0 10px 30px rgba(0,0,0,0.15);
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 12px;
    `;
    notification.innerHTML = `<i class="fas fa-check-circle" style="color: #27ae60;"></i> ${message}`;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Commande
function checkout() {
    if (cart.length === 0) {
        alert('Votre panier est vide !');
        return;
    }

    // Sauvegarder le panier dans localStorage
    localStorage.setItem('fourmaison_cart', JSON.stringify(cart));

    // Rediriger vers la page de commande
    window.location.href = 'checkout.html';
}
