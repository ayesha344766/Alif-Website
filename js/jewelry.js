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
   PRICE UPDATE (FIXED)
========================= */

function updatePrices(currency) {
  document
    .querySelectorAll(".product-card p.text-success")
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

function setCurrency() {
  const currency = countryCurrencyMap[countrySelect.value];
  currencySelect.value = currency;
  displayBtn.innerText = `Deliver To | ${currency}`;
  updatePrices(currency);
}

document.addEventListener("DOMContentLoaded", () => {
  if (countrySelect) setCurrency();
});

countrySelect.addEventListener("change", setCurrency);

currencySelect.addEventListener("change", function () {
  displayBtn.innerText = `Deliver To | ${this.value}`;
  updatePrices(this.value);
});

/* =========================
   CART
========================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const c = document.getElementById("cartCount");
  if (c) c.innerText = cart.reduce((t, i) => t + i.qty, 0);
}
updateCartCount();

function getProduct(card) {
  return {
    id: card.querySelector("img").src,
    name: card.querySelector(".product-name").innerText,
    price: Number(
      card.querySelector("p.text-success")
        .dataset.basePrice ||
      card.querySelector("p.text-success")
        .innerText.replace(/[^\d]/g, "")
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
});

/* =========================
   SEARCH (FULLY FIXED)
========================= */

document.addEventListener("DOMContentLoaded", () => {

  const input = document.getElementById("searchInput");
  const box = document.getElementById("suggestionBox");
  const cards = document.querySelectorAll(".product-card");

  if (!input || !box) return;

  const products = [...cards].map(card => ({
    name: card.querySelector(".product-name").innerText.toLowerCase(),
    card
  }));

  input.addEventListener("input", () => {
    const val = input.value.toLowerCase().trim();
    box.innerHTML = "";

    if (!val) {
      box.style.display = "none";
      products.forEach(p =>
        p.card.closest(".col-md-3").style.display = "block"
      );
      return;
    }

    const matched = products.filter(p =>
      p.name.includes(val)
    );

    matched.forEach(p => {
      const li = document.createElement("li");
      li.className = "list-group-item list-group-item-action";
      li.innerText = p.name;

      li.onclick = () => {
        input.value = p.name;
        box.style.display = "none";

        products.forEach(x =>
          x.card.closest(".col-md-3").style.display =
            x === p ? "block" : "none"
        );

        p.card.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      };

      box.appendChild(li);
    });

    box.style.display = matched.length ? "block" : "none";
  });
});
