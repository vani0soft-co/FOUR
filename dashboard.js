// Mock Data for the Dashboard
const mockOrders = [
    {
        id: 'ORD-7890',
        customer: 'Jean Dupont',
        email: 'jean.dupont@email.com',
        product: 'Four à Pizza Pro',
        date: '24 Déc 2024',
        amount: '299.00 €',
        status: 'paid',
        avatar: 'JD'
    },
    {
        id: 'ORD-7889',
        customer: 'Sophie Martin',
        email: 'sophie.m@email.com',
        product: 'Four Vapeur Deluxe',
        date: '23 Déc 2024',
        amount: '450.00 €',
        status: 'pending',
        avatar: 'SM'
    },
    {
        id: 'ORD-7888',
        customer: 'Pierre Durand',
        email: 'p.durand@email.com',
        product: 'Four Encastrable',
        date: '23 Déc 2024',
        amount: '180.00 €',
        status: 'paid',
        avatar: 'PD'
    },
    {
        id: 'ORD-7887',
        customer: 'Marie Leroy',
        email: 'marie.l@email.com',
        product: 'Accessoires Pizza',
        date: '22 Déc 2024',
        amount: '45.00 €',
        status: 'paid',
        avatar: 'ML'
    },
    {
        id: 'ORD-7886',
        customer: 'Lucas Bernard',
        email: 'l.bernard@email.com',
        product: 'Four Gaz Tradition',
        date: '21 Déc 2024',
        amount: '320.00 €',
        status: 'pending',
        avatar: 'LB'
    }
];

// Helper to generate Table Row HTML
function generateRowHTML(order) {
    return `
        <tr>
            <td><strong>#${order.id}</strong></td>
            <td>
                <div class="client-cell">
                    <div class="client-avatar">${order.avatar}</div>
                    <span>${order.customer}</span>
                </div>
            </td>
            <td>${order.product}</td>
            <td>${order.date}</td>
            <td>${order.amount}</td>
            <td>
                <span class="status-badge ${order.status === 'paid' ? 'status-paid' : 'status-pending'}">
                    ${order.status === 'paid' ? 'Payé' : 'En attente'}
                </span>
            </td>
            <td>
                <button class="action-btn" onclick="openOrderModal('${order.id}')" title="Voir les détails">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        </tr>
    `;
}

// Populate Tables
function loadOrders(filter = '') {
    const tableBodies = [
        document.getElementById('orders-table-body'),
        document.getElementById('all-orders-table-body')
    ];

    // Merge Mock Data with LocalStorage Data
    let allOrders = [...mockOrders];
    const lastOrder = localStorage.getItem('fourmaison_last_order');
    if (lastOrder) {
        const order = JSON.parse(lastOrder);
        const newOrder = {
            id: order.orderNumber.replace('FM-DEMO-', ''),
            customer: order.customer.firstName + ' ' + order.customer.lastName,
            email: order.customer.email,
            product: 'Commande Web (' + order.items.length + ' items)',
            date: 'Aujourd\'hui',
            amount: order.total + ' €',
            status: 'paid',
            avatar: 'NEW'
        };
        allOrders.unshift(newOrder); // Add to top
    }

    // Filter
    if (filter) {
        const lowerFilter = filter.toLowerCase();
        allOrders = allOrders.filter(o =>
            o.customer.toLowerCase().includes(lowerFilter) ||
            o.id.toLowerCase().includes(lowerFilter) ||
            o.product.toLowerCase().includes(lowerFilter)
        );
    }

    // Render
    tableBodies.forEach(tbody => {
        if (!tbody) return;
        tbody.innerHTML = allOrders.map(generateRowHTML).join('');
    });
}

// Navigation Logic
function navigateTo(viewName) {
    // Hide all views
    document.querySelectorAll('.view-section').forEach(el => el.style.display = 'none');

    // Show target view
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.style.display = 'block';

    // Update Sidebar Active State
    document.querySelectorAll('.sidebar-nav li').forEach(li => li.classList.remove('active'));
    const activeLink = document.querySelector(`.sidebar-nav a[data-view="${viewName}"]`);
    if (activeLink) activeLink.parentElement.classList.add('active');

    // Close mobile sidebar
    document.getElementById('sidebar').classList.remove('active');
}

// Attach click handlers to sidebar
document.querySelectorAll('.sidebar-nav a[data-view]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const view = link.getAttribute('data-view');
        navigateTo(view);
    });
});

// Modal Logic
function openOrderModal(orderId) {
    // Find order
    let order = mockOrders.find(o => o.id === orderId);

    // Check local storage if not found
    if (!order) {
        const lastOrderData = localStorage.getItem('fourmaison_last_order');
        if (lastOrderData) {
            const lo = JSON.parse(lastOrderData);
            if (lo.orderNumber.includes(orderId)) {
                order = {
                    id: orderId,
                    customer: lo.customer.firstName + ' ' + lo.customer.lastName,
                    email: lo.customer.email,
                    product: 'Commande Web',
                    amount: lo.total + ' €',
                    status: 'paid',
                    date: 'Aujourd\'hui'
                };
            }
        }
    }

    if (!order) return;

    document.getElementById('modal-order-id').textContent = `Commande #${order.id}`;
    document.getElementById('modal-order-details').innerHTML = `
        <p><strong>Client:</strong> ${order.customer}</p>
        <p><strong>Email:</strong> ${order.email}</p>
        <p><strong>Produit:</strong> ${order.product}</p>
        <p><strong>Montant:</strong> ${order.amount}</p>
        <p><strong>Date:</strong> ${order.date}</p>
        <p><strong>Statut:</strong> <span class="status-badge ${order.status === 'paid' ? 'status-paid' : 'status-pending'}">${order.status}</span></p>
    `;

    document.getElementById('order-modal').classList.add('active');
}

// Close Modal
document.querySelector('.close-modal').addEventListener('click', () => {
    document.getElementById('order-modal').classList.remove('active');
});

// Settings Form
document.getElementById('settings-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
});

// Search functionality
document.querySelector('.search-bar input').addEventListener('input', (e) => {
    loadOrders(e.target.value);
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadOrders();

    // Sidebar mechanics
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('sidebar-toggle');
    const closeBtn = document.getElementById('close-sidebar');

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.add('active');
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            sidebar.classList.remove('active');
        });
    }

    // Header Actions
    // Notification Toggle
    const notifBtn = document.getElementById('notif-btn');
    const notifDropdown = document.getElementById('notif-dropdown');

    if (notifBtn && notifDropdown) {
        notifBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            notifDropdown.classList.toggle('show');
        });

        document.addEventListener('click', (e) => {
            if (!notifBtn.contains(e.target) && !notifDropdown.contains(e.target)) {
                notifDropdown.classList.remove('show');
            }
        });
    }

    // Message Alert
    const msgBtn = document.getElementById('msg-btn');
    if (msgBtn) {
        msgBtn.addEventListener('click', () => {
            alert('Pas de nouveaux messages.');
        });
    }

    // Date Filters (Visual only)
    const dateButtons = document.querySelectorAll('.date-filter button');
    dateButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            dateButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // Here you would trigger data reload logic
        });
    });
});
