// =========================
// Cart System with localStorage
// =========================

// Get cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Add product to cart
function addToCart(name, price) {
  let cart = getCart();

  // Check if product already in cart
  let existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1; // increase qty
  } else {
    cart.push({ name, price, quantity: 1 });
  }

  saveCart(cart);
  alert(`✅ ${name} added to your cart!`);
}

// =========================
// Order Page Functions
// =========================
function renderCart() {
  let cart = getCart();
  let cartContainer = document.getElementById("cart-items");
  let totalContainer = document.getElementById("grand-total");

  if (!cartContainer || !totalContainer) return; // Only run on order.html

  cartContainer.innerHTML = "";
  let grandTotal = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = `<tr><td colspan="5">🛒 Your cart is empty</td></tr>`;
    totalContainer.textContent = "0.00";
    return;
  }

  cart.forEach((item, index) => {
    let total = item.price * item.quantity;
    grandTotal += total;

    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>$${item.price.toFixed(2)}</td>
      <td>
        <input type="number" value="${item.quantity}" min="1"
          onchange="updateQuantity(${index}, this.value)">
      </td>
      <td>$${total.toFixed(2)}</td>
      <td><button class="btn" onclick="removeFromCart(${index})">❌</button></td>
    `;
    cartContainer.appendChild(row);
  });

  totalContainer.textContent = grandTotal.toFixed(2);
}

// Update quantity
function updateQuantity(index, qty) {
  let cart = getCart();
  cart[index].quantity = parseInt(qty);
  saveCart(cart);
  renderCart();
}

// Remove item
function removeFromCart(index) {
  let cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
}

// Confirm Order
function confirmOrder() {
  let cart = getCart();
  if (cart.length === 0) {
    alert("⚠️ Your cart is empty!");
    return;
  }

  let orderNumber = "ORD" + Math.floor(Math.random() * 1000000);
  alert(`🎉 Order Confirmed!\nYour Order ID: ${orderNumber}`);

  // Clear cart after confirmation
  localStorage.removeItem("cart");

  // Redirect to Home
  window.location.href = "index.html";
}

// =========================
// Auto-run on order.html
// =========================
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("cart-items")) {
    renderCart();
  }
});
