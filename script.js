const form = document.getElementById("checkout-form");
const totalPriceEl = document.getElementById("total-price");
const discountMsg = document.getElementById("discount-message");

let originalPrice = 1000;
let discountedPrice = originalPrice;

const validCodes = {
  "SAVE10": 0.10,
  "WELCOME5": 0.05
};

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const address = document.getElementById("address").value.trim();
  const card = document.getElementById("card").value.trim();

  if (!name || !email || !address || !card) {
    alert("Please fill out all fields.");
    return;
  }

  if (!validateEmail(email)) {
    alert("Invalid email format.");
    return;
  }

  if (!validateCard(card)) {
    alert("Invalid credit card number.");
    return;
  }

  alert("Form submitted successfully!");
});

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateCard(card) {
  return /^\d{16}$/.test(card);
}

function applyDiscount() {
  const code = document.getElementById("discount-code").value.trim().toUpperCase();
  if (validCodes[code]) {
    const discount = validCodes[code];
    discountedPrice = originalPrice - (originalPrice * discount);
    totalPriceEl.textContent = discountedPrice.toFixed(2);
    discountMsg.textContent = `Code applied! You saved ₹${(originalPrice * discount).toFixed(2)}.`;
    discountMsg.style.color = "green";
  } else {
    totalPriceEl.textContent = originalPrice.toFixed(2);
    discountMsg.textContent = "Invalid discount code.";
    discountMsg.style.color = "red";
  }
}
