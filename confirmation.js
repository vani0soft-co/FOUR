// Confirmation Page JavaScript

// Récupérer les données de commande depuis localStorage
const orderData = JSON.parse(localStorage.getItem('fourmaison_last_order'));

// Redirection si pas de commande
if (!orderData) {
    alert('Aucune commande trouvée.');
    window.location.href = 'index.html';
}

// Afficher les informations de la commande
document.addEventListener('DOMContentLoaded', function () {
    // Numéro de commande
    document.getElementById('orderNumber').textContent = orderData.orderNumber;

    // Email du client
    document.getElementById('customerEmail').textContent = orderData.customer.email;

    // Adresse de livraison
    const deliveryAddress = `
        ${orderData.customer.address}<br>
        ${orderData.customer.postalCode} ${orderData.customer.city}
    `;
    document.getElementById('deliveryAddress').innerHTML = deliveryAddress;

    // Calculer le délai de livraison maximum
    const maxDelivery = Math.max(...orderData.items.map(item => {
        if (item.deliveryDays.includes('24h')) return 1;
        if (item.deliveryDays.includes('2-3')) return 3;
        return 5;
    }));
    document.getElementById('deliveryTime').textContent =
        maxDelivery === 1 ? '24h' : `${maxDelivery} jours ouvrés`;

    // Afficher les items de la commande
    const orderSummary = document.getElementById('orderSummary');
    orderData.items.forEach(item => {
        const itemEl = document.createElement('div');
        itemEl.className = 'summary-item';
        itemEl.innerHTML = `
            <div class="summary-item-info">
                <strong>${item.name}</strong>
                <span class="summary-quantity">Quantité: ${item.quantity}</span>
            </div>
            <span class="summary-price">${item.price * item.quantity}€</span>
        `;
        orderSummary.appendChild(itemEl);
    });

    // Total payé
    document.getElementById('totalPaid').textContent = orderData.total + '€';

    // Simuler l'envoi d'un email (log dans la console)
    console.log('📧 Email de confirmation envoyé à:', orderData.customer.email);
    console.log('📦 Commande:', orderData);

    // Nettoyer la commande du localStorage après 5 minutes (optionnel)
    setTimeout(() => {
        localStorage.removeItem('fourmaison_last_order');
    }, 300000);
});
