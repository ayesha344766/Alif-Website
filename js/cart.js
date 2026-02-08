let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cartItems");
const subtotalEl = document.getElementById("subtotal");
const totalEl = document.getElementById("total");

function renderCart() {
  cartItems.innerHTML = "";
  let subtotal = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    subtotalEl.innerText = 0;
    totalEl.innerText = 250;
    return;
  }

  cart.forEach((item, index) => {
    subtotal += item.price * item.qty;

    cartItems.innerHTML += `
      <div class="card mb-3 p-3">
        <div class="row align-items-center">
          <div class="col-md-2">
            <img src="${item.img}" class="img-fluid">
          </div>

          <div class="col-md-4">
            <h6>${item.name}</h6>
            <p class="text-muted">PKR ${item.price}</p>
          </div>

          <div class="col-md-3">
            <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index},-1)">−</button>
            <span class="mx-2">${item.qty}</span>
            <button class="btn btn-sm btn-outline-secondary" onclick="changeQty(${index},1)">+</button>
          </div>

          <div class="col-md-2">
            <strong>PKR ${item.price * item.qty}</strong>
          </div>

          <div class="col-md-1">
            <button class="btn btn-sm btn-outline-danger" onclick="removeItem(${index})">✕</button>
          </div>
        </div>
      </div>
    `;
  });

  subtotalEl.innerText = subtotal;
  totalEl.innerText = subtotal + 250;
}

function changeQty(index, change) {
  cart[index].qty += change;
  if (cart[index].qty < 1) cart[index].qty = 1;
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function placeOrder(e) {
  e.preventDefault();
  alert("Order placed successfully 🎉");
  localStorage.removeItem("cart");
  window.location.href = "index.html";
}

renderCart();
