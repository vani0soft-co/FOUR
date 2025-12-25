// Checkout Page JavaScript

// Charger le panier depuis localStorage
let cart = JSON.parse(localStorage.getItem('fourmaison_cart')) || [];

// Redirection si panier vide
if (cart.length === 0) {
    alert('Votre panier est vide !');
    window.location.href = 'index.html';
}

// Charger les items de la commande
function loadOrderItems() {
    const orderItems = document.getElementById('order-items');
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const itemEl = document.createElement('div');
        itemEl.className = 'order-item';
        itemEl.innerHTML = `
            <div class="order-item-info">
                <span class="item-name">${item.name}</span>
                <span class="item-quantity">x${item.quantity}</span>
            </div>
            <span class="item-price">${itemTotal}€</span>
        `;
        orderItems.appendChild(itemEl);
    });

    // Mettre à jour les totaux
    document.getElementById('subtotal-amount').textContent = subtotal + '€';
    document.getElementById('total-amount').textContent = subtotal + '€';
}

// Formatage automatique du numéro de carte
document.getElementById('cardNumber').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formattedValue;
});

// Formatage automatique de la date d'expiration
document.getElementById('cardExpiry').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
});

// Formatage du CVC (nombres uniquement)
document.getElementById('cardCvc').addEventListener('input', function (e) {
    e.target.value = e.target.value.replace(/\D/g, '');
});

// Formatage du téléphone
document.getElementById('phone').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 10) value = value.substring(0, 10);

    // Format: 06 12 34 56 78
    if (value.length >= 2) {
        let formatted = value.substring(0, 2);
        if (value.length > 2) formatted += ' ' + value.substring(2, 4);
        if (value.length > 4) formatted += ' ' + value.substring(4, 6);
        if (value.length > 6) formatted += ' ' + value.substring(6, 8);
        if (value.length > 8) formatted += ' ' + value.substring(8, 10);
        e.target.value = formatted;
    }
});

// Variables de state
let formDataState = {};

// Validation et transition vers Step 2 (Paiement)
document.getElementById('delivery-form').addEventListener('submit', function (e) {
    e.preventDefault();

    // Capturer les données
    formDataState = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        city: document.getElementById('city').value,
        postalCode: document.getElementById('postalCode').value,
        notes: document.getElementById('notes').value
    };

    // Mettre à jour la vue "Review"
    document.getElementById('review-email').textContent = formDataState.email;
    document.getElementById('review-address').textContent = `${formDataState.address}, ${formDataState.postalCode} ${formDataState.city}`;

    // Update Amount on Button
    const totalText = document.getElementById('total-amount').textContent;
    document.getElementById('pay-amount').textContent = totalText;

    // Transition
    document.getElementById('step-delivery').style.display = 'none';
    document.getElementById('step-payment').style.display = 'block';

    // Update Header Steps
    updateSteps(2);

    // Scroll to top
    window.scrollTo(0, 0);
});

// Boutons "Modifier" et "Retour"
function backToDelivery(e) {
    if (e) e.preventDefault();
    document.getElementById('step-payment').style.display = 'none';
    document.getElementById('step-delivery').style.display = 'block';
    updateSteps(1);
}

document.getElementById('edit-contact').addEventListener('click', backToDelivery);
document.getElementById('edit-address').addEventListener('click', backToDelivery);
document.getElementById('back-to-delivery').addEventListener('click', backToDelivery);

function updateSteps(activeStep) {
    const steps = document.querySelectorAll('.checkout-steps .step');
    steps.forEach((step, index) => {
        if (index + 1 <= activeStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Validation et soumission finale (Paiement)
document.getElementById('payment-form').addEventListener('submit', function (e) {
    e.preventDefault();

    const paymentData = {
        cardNumber: document.getElementById('cardNumber').value,
        cardExpiry: document.getElementById('cardExpiry').value,
        cardCvc: document.getElementById('cardCvc').value,
        acceptTerms: document.getElementById('acceptTerms').checked
    };

    // Validation
    if (!paymentData.acceptTerms) {
        alert('Vous devez accepter les conditions générales de vente.');
        return;
    }

    const cardNumberClean = paymentData.cardNumber.replace(/\s/g, '');
    if (cardNumberClean !== '4242424242424242') {
        alert('⚠️ Mode Démonstration\n\nVeuillez utiliser le numéro de carte de test :\n4242 4242 4242 4242');
        return;
    }

    // Afficher loader
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement...';
    submitBtn.disabled = true;

    // Calcul Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Créer commande finale
    const finalOrder = {
        orderNumber: 'FM-DEMO-' + Date.now(),
        customer: formDataState, // Données de l'étape 1
        items: cart,
        total: total,
        date: new Date().toISOString(),
        status: 'paid'
    };

    // Save
    localStorage.setItem('fourmaison_last_order', JSON.stringify(finalOrder));

    setTimeout(() => {
        localStorage.removeItem('fourmaison_cart');
        window.location.href = 'confirmation.html';
    }, 2000);
});

// Charger les items au chargement de la page
document.addEventListener('DOMContentLoaded', loadOrderItems);
