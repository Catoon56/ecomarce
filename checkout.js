// Checkout functionality
function initCheckout() {
    updateCheckoutTotals();

    // Payment method switching
    document.querySelectorAll('input[name="payment"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            // Hide all payment details
            document.querySelectorAll('.payment-details').forEach(detail => {
                detail.style.display = 'none';
            });

            // Show selected payment details
            if (e.target.value === 'mpesa') {
                document.getElementById('mpesaDetails').style.display = 'block';
            } else if (e.target.value === 'cod') {
                document.getElementById('codDetails').style.display = 'block';
            }
        });
    });

    // Delivery option switching
    document.querySelectorAll('input[name="delivery"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const deliveryFee = e.target.value === 'express' ? 25000 : 15000;
            document.getElementById('deliveryFee').textContent = `TZS ${deliveryFee.toLocaleString()}`;
            document.getElementById('sidebarDelivery').textContent = `TZS ${deliveryFee.toLocaleString()}`;
            updateCheckoutTotals();
        });
    });

    // Form validation
    document.querySelector('.delivery-form').addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateDeliveryForm()) {
            nextStep('payment');
        }
    });
}

function nextStep(step) {
    // Hide all sections
    document.querySelectorAll('.checkout-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    document.getElementById(`${step}Section`).classList.add('active');

    // Update steps
    document.querySelectorAll('.step').forEach((stepEl, index) => {
        const steps = ['delivery', 'payment', 'confirm'];
        if (steps[index] === step) {
            stepEl.classList.add('active');
        } else {
            stepEl.classList.remove('active');
        }
    });

    // If moving to confirm step, update final total
    if (step === 'confirm') {
        document.getElementById('finalTotal').textContent = document.getElementById('orderTotal').textContent;
    }
}

function prevStep(step) {
    nextStep(step);
}

function updateCheckoutTotals() {
    const cart = JSON.parse(localStorage.getItem('techconnect_cart')) || [];
    const subtotal = cart.reduce((sum, item) => {
        const price = parseInt(item.price.replace(/[^0-9]/g, ''));
        return sum + (price * item.quantity);
    }, 0);

    const deliveryText = document.getElementById('deliveryFee').textContent;
    const deliveryFee = parseInt(deliveryText.replace(/[^0-9]/g, ''));
    const total = subtotal + deliveryFee;

    // Update all total displays
    document.getElementById('subtotal').textContent = `TZS ${subtotal.toLocaleString()}`;
    document.getElementById('orderTotal').textContent = `TZS ${total.toLocaleString()}`;
    document.getElementById('sidebarSubtotal').textContent = `TZS ${subtotal.toLocaleString()}`;
    document.getElementById('sidebarTotal').textContent = `TZS ${total.toLocaleString()}`;

    // Update order items
    const orderItems = document.getElementById('orderItems');
    orderItems.innerHTML = cart.map(item => `
        <div class="order-item">
            <img src="${item.image}" alt="${item.name}">
            <div>
                <div class="product-name">${item.name}</div>
                <div class="product-price">${item.price} x ${item.quantity}</div>
            </div>
        </div>
    `).join('');
}

function validateDeliveryForm() {
    const requiredFields = ['fullName', 'phoneNumber', 'deliveryRegion', 'district', 'streetAddress'];
    let isValid = true;

    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            field.style.borderColor = 'red';
            isValid = false;
        } else {
            field.style.borderColor = '';
        }
    });

    if (!isValid) {
        alert('Please fill in all required fields');
    }

    return isValid;
}

function printReceipt() {
    const orderDetails = {
        number: 'TC-2023-001234',
        date: new Date().toLocaleDateString(),
        items: JSON.parse(localStorage.getItem('techconnect_cart')) || [],
        total: document.getElementById('finalTotal').textContent
    };

    const receiptWindow = window.open('', '_blank');
    receiptWindow.document.write(`
        <html>
            <head>
                <title>Order Receipt - TechConnect</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .header { text-align: center; margin-bottom: 20px; }
                    .item { display: flex; justify-content: space-between; margin: 10px 0; }
                    .total { border-top: 1px solid #000; padding-top: 10px; font-weight: bold; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h2>TechConnect Tanzania</h2>
                    <p>Order Receipt</p>
                    <p>Order #: ${orderDetails.number}</p>
                    <p>Date: ${orderDetails.date}</p>
                </div>
                <div class="items">
                    ${orderDetails.items.map(item => `
                        <div class="item">
                            <span>${item.name} x ${item.quantity}</span>
                            <span>${item.price}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="total">
                    <span>Total: ${orderDetails.total}</span>
                </div>
                <p>Thank you for your order!</p>
            </body>
        </html>
    `);
    receiptWindow.document.close();
    receiptWindow.print();
}

// Initialize checkout when DOM is loaded
if (document.querySelector('.checkout-page')) {
    document.addEventListener('DOMContentLoaded', initCheckout);
}