const cart = {};

function addToCart(name, price) {
  if (cart[name]) cart[name].quantity += 1;
  else cart[name] = { price, quantity: 1 };
  updateCart();
}

function changeQuantity(name, amount) {
  if (!cart[name]) return;
  cart[name].quantity += amount;
  if (cart[name].quantity <= 0) delete cart[name];
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  let totalItems = 0;
  let totalPrice = 0;
  let html = "";

  for (const name in cart) {
    const item = cart[name];
    const itemTotal = item.price * item.quantity;
    totalItems += item.quantity;
    totalPrice += itemTotal;
    html += `
      <div class="cart-row">
        <div><div class="cart-name">${name}</div>
        <div>₹${item.price} × ${item.quantity} = ₹${itemTotal}</div></div>
        <div class="cart-controls">
          <button type="button" aria-label="Decrease ${name}" onclick="changeQuantity('${name}',-1)">−</button>
          <span>${item.quantity}</span>
          <button type="button" aria-label="Increase ${name}" onclick="changeQuantity('${name}',1)">+</button>
        </div>
      </div>`;
  }

  cartItems.innerHTML = html || '<p class="empty-cart">Your cart is empty. Add some food!</p>';
  document.getElementById("cart-count").textContent = totalItems;
  document.getElementById("cart-total").textContent = `₹${totalPrice}`;
}

function placeOrder(event) {
  event.preventDefault();

  const items = Object.entries(cart);
  if (items.length === 0) {
    alert("Please add at least one food item to your cart.");
    return;
  }

  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const address = document.getElementById("customer-address").value.trim();

  if (!/^[6-9][0-9]{9}$/.test(phone)) {
    alert("Please enter a valid 10-digit Indian mobile number.");
    return;
  }

  const orderLines = items.map(([food, item]) =>
    `${food} x ${item.quantity} = ₹${item.price * item.quantity}`
  );
  const total = items.reduce((sum, [, item]) =>
    sum + item.price * item.quantity, 0
  );

  const message = [
    "Hello! I would like to place a food order.",
    "",
    "ORDER DETAILS:",
    ...orderLines,
    `Total: ₹${total}`,
    "",
    "CUSTOMER DETAILS:",
    `Name: ${name}`,
    `Mobile: ${phone}`,
    `Delivery address: ${address}`
  ].join("\n");

  // Replace with the restaurant owner's WhatsApp number, including country code.
  const restaurantWhatsApp = "919398033605";
  const whatsappURL = `https://wa.me/${restaurantWhatsApp}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
}
