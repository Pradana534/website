// Sample menu data - Ganti dengan data Anda sendiri
const menuData = [
  {
    id: 1,
    name: "Nasi Kuning",
    price: 15000,
    description: "Nasi kuning tradisional dengan bumbu khas dan lauk lengkap",
    image: "menu-item-1.png",
  },
  {
    id: 2,
    name: "Ayam Bakar",
    price: 25000,
    description: "Ayam bakar marinade spesial dengan sambal",
    image: "menu-item-2.png",
  },
  {
    id: 3,
    name: "Soto Ayam",
    price: 12000,
    description: "Soto ayam hangat dengan telur dan jeruk nipis",
    image: "menu-item-3.png",
  },
  {
    id: 4,
    name: "Gado-gado",
    price: 14000,
    description: "Gado-gado dengan kacang goreng dan telur",
    image: "menu-item-4.png",
  },
  {
    id: 5,
    name: "Bakso Sapi",
    price: 16000,
    description: "Bakso sapi premium dengan kuah gurih",
    image: "menu-item-5.png",
  },
  {
    id: 6,
    name: "Nasi Padang",
    price: 18000,
    description: "Nasi padang dengan berbagai lauk pauk",
    image: "menu-item-6.png",
  }
];

// Cart array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Load cart count on page load
document.addEventListener("DOMContentLoaded", function () {
  updateCartCount();

  // Menu page initialization
  if (document.getElementById("menuItems")) {
    loadMenuItems();
  }

  // Navigation toggle
  setupNavigation();

  // Checkout modal handlers
  setupCheckoutModal();
});

// Navigation Toggle for mobile
function setupNavigation() {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
    });

    // Close menu when a link is clicked
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", function () {
        navMenu.classList.remove("active");
      });
    });
  }
}

// Load menu items dynamically
function loadMenuItems() {
  const menuItemsContainer = document.getElementById("menuItems");
  menuItemsContainer.innerHTML = "";

  menuData.forEach((item) => {
    const menuItemHTML = `
            <div class="menu-item">
                <img src="${item.image}" alt="${item.name}" class="menu-item-image">
                <div class="menu-item-content">
                    <h3>${item.name}</h3>
                    <p class="menu-item-desc">${item.description}</p>
                    <div class="menu-item-price">Rp ${item.price.toLocaleString("id-ID")}</div>
                    <div class="quantity-control">
                        <button class="qty-btn minus" onclick="changeQuantity(${item.id}, -1)">-</button>
                        <input type="number" class="qty-input" id="qty-${item.id}" value="1" min="1">
                        <button class="qty-btn plus" onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="add-to-cart" onclick="addToCart(${item.id})">Tambah ke Keranjang</button>
                </div>
            </div>
        `;
    menuItemsContainer.innerHTML += menuItemHTML;
  });
}

// Change quantity
function changeQuantity(itemId, change) {
  const input = document.getElementById(`qty-${itemId}`);
  let value = parseInt(input.value) + change;
  if (value < 1) value = 1;
  input.value = value;
}

// Add to cart
function addToCart(itemId) {
  const menuItem = menuData.find((item) => item.id === itemId);
  const quantityInput = document.getElementById(`qty-${itemId}`);
  const quantity = parseInt(quantityInput.value);

  if (!menuItem || quantity < 1) return;

  // Check if item already in cart
  const existingCartItem = cart.find((item) => item.id === itemId);

  if (existingCartItem) {
    existingCartItem.quantity += quantity;
  } else {
    cart.push({
      id: menuItem.id,
      name: menuItem.name,
      price: menuItem.price,
      quantity: quantity,
    });
  }

  // Reset quantity input
  quantityInput.value = 1;

  // Save to localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // Update display
  updateCartCount();
  updateCartDisplay();

  // Show success message
  showNotification(`${menuItem.name} ditambahkan ke keranjang!`);
}

// Remove from cart
function removeFromCart(itemId) {
  cart = cart.filter((item) => item.id !== itemId);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  updateCartDisplay();
}

// Update cart count in navbar
function updateCartCount() {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const cartCount = document.querySelector(".cart-count");
  if (cartCount) {
    cartCount.textContent = totalItems;
  }
}

// Update cart display in sidebar
function updateCartDisplay() {
  const cartItemsContainer = document.getElementById("cartItems");

  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-cart">Keranjang kosong</p>';
    updateCartSummary();
    return;
  }

  let cartHTML = "";
  cart.forEach((item) => {
    const subtotal = item.price * item.quantity;
    cartHTML += `
            <div class="cart-item">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">Rp ${item.price.toLocaleString("id-ID")}</div>
                <div class="cart-item-qty">
                    <span>Qty: ${item.quantity} x</span>
                    <span>Rp ${subtotal.toLocaleString("id-ID")}</span>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Hapus</button>
            </div>
        `;
  });

  cartItemsContainer.innerHTML = cartHTML;
  updateCartSummary();
}

// Update cart summary (subtotal, tax, total)
function updateCartSummary() {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  const subtotalElement = document.getElementById("subtotal");
  const taxElement = document.getElementById("tax");
  const totalElement = document.getElementById("total");

  if (subtotalElement) {
    subtotalElement.textContent = `Rp ${subtotal.toLocaleString("id-ID")}`;
    taxElement.textContent = `Rp ${Math.round(tax).toLocaleString("id-ID")}`;
    totalElement.textContent = `Rp ${Math.round(total).toLocaleString("id-ID")}`;
  }
}

// Clear cart
function clearCart() {
  if (confirm("Yakin ingin mengosongkan keranjang?")) {
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
  }
}

// Checkout Modal Setup
function setupCheckoutModal() {
  const checkoutBtn = document.getElementById("checkoutBtn");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutModal = document.getElementById("checkoutModal");
  const successModal = document.getElementById("successModal");
  const closeBtn = document.querySelector(".close");
  const confirmOrderBtn = document.getElementById("confirmOrderBtn");
  const cancelOrderBtn = document.getElementById("cancelOrderBtn");
  const continueShoppingBtn = document.getElementById("continueShopping Btn");

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", openCheckout);
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", clearCart);
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => closeModal(checkoutModal));
  }

  if (cancelOrderBtn) {
    cancelOrderBtn.addEventListener("click", () => closeModal(checkoutModal));
  }

  if (confirmOrderBtn) {
    confirmOrderBtn.addEventListener("click", processOrder);
  }

  if (continueShoppingBtn) {
    continueShoppingBtn.addEventListener("click", () => {
      closeModal(successModal);
      window.location.href = "menu.html";
    });
  }

  // Close modal when clicking outside
  window.addEventListener("click", (event) => {
    if (event.target === checkoutModal) {
      closeModal(checkoutModal);
    }
    if (event.target === successModal) {
      closeModal(successModal);
    }
  });
}

// Open checkout modal
function openCheckout() {
  if (cart.length === 0) {
    showNotification("Keranjang Anda kosong!", "error");
    return;
  }

  const checkoutModal = document.getElementById("checkoutModal");
  const checkoutItems = document.getElementById("checkoutItems");
  const checkoutTotal = document.getElementById("checkoutTotal");

  // Populate checkout items
  let itemsHTML = "";
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  cart.forEach((item) => {
    const subtotalItem = item.price * item.quantity;
    itemsHTML += `
            <div class="checkout-item">
                <span>${item.name} x${item.quantity}</span>
                <span>Rp ${subtotalItem.toLocaleString("id-ID")}</span>
            </div>
        `;
  });

  itemsHTML += `
        <div class="checkout-item" style="border-top: 2px solid var(--accent-brown); margin-top: 0.5rem; padding-top: 0.5rem;">
            <span><strong>Total</strong></span>
            <span><strong>Rp ${Math.round(total).toLocaleString("id-ID")}</strong></span>
        </div>
    `;

  checkoutItems.innerHTML = itemsHTML;
  checkoutTotal.textContent = `Rp ${Math.round(total).toLocaleString("id-ID")}`;

  openModal(checkoutModal);
}

// Process order
function processOrder() {
  const customerName = document.getElementById("customerName").value;
  const customerPhone = document.getElementById("customerPhone").value;
  const customerAddress = document.getElementById("customerAddress").value;
  const paymentMethod = document.querySelector(
    'input[name="payment"]:checked',
  ).value;

  // Validation
  if (!customerName || !customerPhone || !customerAddress) {
    showNotification("Mohon lengkapi semua data pelanggan!", "error");
    return;
  }

  if (cart.length === 0) {
    showNotification("Keranjang Anda kosong!", "error");
    return;
  }

  // Calculate totals
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  // Create order object
  const order = {
    orderNumber: "ORD-" + Date.now(),
    customerName: customerName,
    customerPhone: customerPhone,
    customerAddress: customerAddress,
    items: cart,
    subtotal: subtotal,
    tax: Math.round(tax),
    total: Math.round(total),
    paymentMethod: paymentMethod,
    orderDate: new Date().toLocaleString("id-ID"),
    status: "pending",
  };

  // Save order to localStorage
  let orders = JSON.parse(localStorage.getItem("orders")) || [];
  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  // Show success message
  let successMessage = `
        Pesanan berhasil diterima!
        <br><strong>No. Pesanan: ${order.orderNumber}</strong>
        <br>Total: Rp ${order.total.toLocaleString("id-ID")}
    `;

  if (paymentMethod === "mandiri") {
    successMessage += `
            <br><br><strong>Metode Pembayaran: Bank Mandiri</strong>
            <br>Rekening: 1230005647890
            <br>A/n: PT PAWON Jaya
            <br><em>Silakan lakukan transfer dan hubungi kami untuk konfirmasi.</em>
        `;
  } else {
    successMessage += `
            <br><br><strong>Metode Pembayaran: Bayar di Tempat</strong>
        `;
  }

  document.getElementById("successMessage").innerHTML = successMessage;

  // Clear cart
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  // Close checkout modal and show success modal
  closeModal(document.getElementById("checkoutModal"));
  openModal(document.getElementById("successModal"));

  // Reset form
  document.getElementById("customerName").value = "";
  document.getElementById("customerPhone").value = "";
  document.getElementById("customerAddress").value = "";
}

// Modal functions
function openModal(modal) {
  modal.classList.add("show");
}

function closeModal(modal) {
  modal.classList.remove("show");
}

// Show notification
function showNotification(message, type = "success") {
  const notification = document.createElement("div");
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${type === "success" ? "#27ae60" : "#e74c3c"};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add animation styles
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Update cart display when page loads
if (document.getElementById("cartItems")) {
  updateCartDisplay();
}

// Update cart count on every page
updateCartCount();
