console.log("alif.js loaded");

/* =========================
   COUNTRY → CURRENCY
========================= */

const countryCurrencyMap = {
  PK: "PKR",
  AE: "AED",
  US: "USD",
  UK: "GBP"
};

const exchangeRates = {
  PKR: 1,
  AED: 0.013,
  USD: 0.0036,
  GBP: 0.0028
};

const currencySymbols = {
  PKR: "PKR",
  AED: "AED",
  USD: "$",
  GBP: "£"
};

const countrySelect = document.getElementById("countrySelect");
const currencySelect = document.getElementById("currencySelect");
const displayBtn = document.getElementById("displayBtn");

/* =========================
   CART & WISHLIST
========================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function updateCartCount() {
  const c = document.getElementById("cartCount");
  if (c) c.innerText = cart.length;
}
updateCartCount();

/* =========================
   RENDER PRODUCTS
========================= */

const grid = document.getElementById("productsGrid");

products.forEach(p => {
  grid.innerHTML += `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card product-card"
        data-id="${p.id}"
        data-name="${p.name}"
        data-price="${p.price}"
        data-img="${p.img}">

        <span class="discount">${p.discount}</span>
        <button class="wishlist-btn">♡</button>

        <img src="${p.img}" class="card-img-top">

        <div class="card-body text-center">
          <h6 class="product-name">${p.name}</h6>
          <p class="price" data-base-price="${p.price}">
            PKR ${p.price}
          </p>
          <button class="btn btn-danger btn-sm w-100 add-cart">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
});

/* =========================
   PRICE UPDATE (FIXED)
========================= */

function updatePrices(currency) {
  document.querySelectorAll(".product-card .price")
    .forEach(el => {

      const base = Number(el.dataset.basePrice);
      const converted =
        Math.round(base * exchangeRates[currency]);

      el.innerText =
        `${currencySymbols[currency]} ${converted}`;

      el.closest(".product-card").dataset.price = converted;
    });
}

function setCurrency() {
  if (!countrySelect) return;

  const currency =
    countryCurrencyMap[countrySelect.value];

  currencySelect.value = currency;
  displayBtn.innerText = `Deliver To | ${currency}`;
  updatePrices(currency);
}

setTimeout(setCurrency, 0);

countrySelect?.addEventListener("change", setCurrency);
currencySelect?.addEventListener("change", e => {
  displayBtn.innerText = `Deliver To | ${e.target.value}`;
  updatePrices(e.target.value);
});

/* =========================
   CART + WISHLIST EVENTS
========================= */

document.addEventListener("click", e => {

  // ADD TO CART
  if (e.target.classList.contains("add-cart")) {
    const c = e.target.closest(".product-card");

    cart.push({
      id: c.dataset.id,
      name: c.dataset.name,
      price: Number(
        c.querySelector(".price")
          .innerText.replace(/[^\d]/g, "")
      ),
      img: c.dataset.img,
      qty: 1
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Added to Cart 🛒");
  }

  // WISHLIST
  if (e.target.classList.contains("wishlist-btn")) {
    const c = e.target.closest(".product-card");
    const id = c.dataset.id;

    const index =
      wishlist.findIndex(p => p.id == id);

    if (index === -1) {
      wishlist.push({
        id,
        name: c.dataset.name,
        price: c.dataset.price,
        img: c.dataset.img
      });
      e.target.innerText = "♥";
      e.target.style.color = "red";
    } else {
      wishlist.splice(index, 1);
      e.target.innerText = "♡";
      e.target.style.color = "#000";
    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }
});

/* =========================
   SEARCH (PERFECT)
========================= */

document.addEventListener("DOMContentLoaded", () => {

  const input = document.getElementById("searchInput");
  const box = document.getElementById("suggestionBox");
  const noResult = document.getElementById("noResult");
  const cards = document.querySelectorAll(".product-card");

  if (!input || !box) return;

  const list = [...cards].map(card => ({
    name: card.querySelector(".product-name").innerText.toLowerCase(),
    card
  }));

  input.addEventListener("input", () => {
    const val = input.value.toLowerCase().trim();
    box.innerHTML = "";

    if (!val) {
      box.style.display = "none";
      noResult && (noResult.style.display = "none");
      list.forEach(p =>
        p.card.closest(".col-6").style.display = "block"
      );
      return;
    }

    const matched = list.filter(p =>
      p.name.includes(val)
    );

    if (!matched.length) {
      box.style.display = "none";
      noResult && (noResult.style.display = "block");
      return;
    }

    noResult && (noResult.style.display = "none");

    matched.forEach(p => {
      const li = document.createElement("li");
      li.className = "list-group-item list-group-item-action";
      li.innerText = p.name;

      li.onclick = () => {
        input.value = p.name;
        box.style.display = "none";

        list.forEach(x =>
          x.card.closest(".col-6").style.display =
            x === p ? "block" : "none"
        );

        p.card.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      };

      box.appendChild(li);
    });

    box.style.display = "block";
  });

  document.addEventListener("click", e => {
    if (!input.contains(e.target) &&
        !box.contains(e.target)) {
      box.style.display = "none";
    }
  });
});
