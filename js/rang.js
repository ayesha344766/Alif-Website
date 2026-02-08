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
   PRICE UPDATE (h6 FIX)
========================= */

function updatePrices(currency) {
  document
    .querySelectorAll(".product-card h6")
    .forEach(priceEl => {

      if (!priceEl.dataset.basePrice) {
        priceEl.dataset.basePrice =
          Number(priceEl.innerText.replace(/[^\d]/g, ""));
      }

      const base = priceEl.dataset.basePrice;
      const converted =
        (base * exchangeRates[currency]).toFixed(0);

      priceEl.innerText =
        `${currencySymbols[currency]} ${converted}`;
    });
}

/* =========================
   AUTO LOAD + CHANGE
========================= */

function setCurrency() {
  const currency =
    countryCurrencyMap[countrySelect.value];

  currencySelect.value = currency;
  displayBtn.innerText = `Deliver To | ${currency}`;
  updatePrices(currency);
}

document.addEventListener("DOMContentLoaded", () => {
  if (!countrySelect) return;
  setCurrency();
});

countrySelect.addEventListener("change", setCurrency);

currencySelect.addEventListener("change", function () {
  displayBtn.innerText = `Deliver To | ${this.value}`;
  updatePrices(this.value);
});

/* =========================
   CART & WISHLIST
========================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function updateCartCount() {
  const c = document.getElementById("cartCount");
  if (c) c.innerText = cart.reduce((t, i) => t + i.qty, 0);
}
updateCartCount();

function getProduct(card) {
  return {
    id: card.querySelector(".add-cart-btn").dataset.id,

    name: card.querySelector(".product-name")?.innerText,
    price: Number(
      card.querySelector("h6").dataset.basePrice ||
      card.querySelector("h6").innerText.replace(/[^\d]/g, "")
    ),
    img: card.querySelector("img").src,
    qty: 1
  };
}

document.addEventListener("click", e => {

  if (e.target.classList.contains("add-cart-btn")) {
    const card = e.target.closest(".product-card");
    const p = getProduct(card);

    const exist = cart.find(i => i.id === p.id);
    exist ? exist.qty++ : cart.push(p);

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Added to Cart 🛒");
  }

  const wishBtn = e.target.closest(".wishlist-btn");
if (wishBtn) {
    const card = e.target.closest(".product-card");
    const id = card.querySelector("img").src;

    const index = wishlist.findIndex(p => p.id === id);

    if (index === -1) {
      wishlist.push(getProduct(card));
     wishBtn.innerText = "♥";
wishBtn.style.color = "red";

    } else {
      wishlist.splice(index, 1);
      wishBtn.innerText = "♡";
wishBtn.style.color = "#000";

    }

    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }
});


/* =========================
   SEARCH (CLEAN)
========================= */

/* =========================
   SEARCH (FIXED & WORKING)
========================= */

document.addEventListener("DOMContentLoaded", () => {

  const input = document.getElementById("searchInput");
  const box = document.getElementById("suggestionBox");
  const cards = document.querySelectorAll(".product-card");

  if (!input || !box || cards.length === 0) return;

  const products = [...cards].map(card => {
    const nameEl =
      card.querySelector(".product-name") ||
      card.querySelector("p.small");

    return {
      name: nameEl ? nameEl.innerText.toLowerCase() : "",
      card
    };
  });

  input.addEventListener("input", () => {
    const val = input.value.toLowerCase().trim();
    box.innerHTML = "";

    if (!val) {
      box.style.display = "none";
      products.forEach(p =>
        p.card.closest(".col-6").style.display = "block"
      );
      return;
    }

    const matched = products.filter(p =>
      p.name.includes(val)
    );

    if (matched.length === 0) {
      box.style.display = "none";
      products.forEach(p =>
        p.card.closest(".col-6").style.display = "none"
      );
      return;
    }

    matched.forEach(p => {
      const li = document.createElement("li");
      li.className = "list-group-item list-group-item-action";
      li.innerText = p.name;

      li.onclick = () => {
        input.value = p.name;
        box.style.display = "none";

        products.forEach(x =>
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
});

