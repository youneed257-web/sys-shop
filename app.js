// ==================== GLOBAL VARIABLES ====================
let products = [];
let carts = 0;

// ==================== DOM ELEMENTS ====================
const productsContainer = document.getElementById("products");
const panelItems = document.getElementById("panelItems");
const count = document.getElementById("count");
const cartPanel = document.getElementById("cartPanel");
const btnBuyAll = document.getElementById("btnBuyAll");
const alertBox = document.getElementById("alertBox");
const alertMessage = document.getElementById("alertMessage");

// ==================== LOAD PRODUCTS ====================
async function loadProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    products = await response.json();

    productsContainer.innerHTML = ""; // Clear before adding

    products.forEach((item) => {
      productsContainer.innerHTML += `
        <div class="card">
          <img src="${item.image}" alt="${item.title}">
          <h2>${item.title}</h2>
          <p class="price">$${item.price}</p>
          <button class="add-cart" data-id="${item.id}">
            Add to Cart
          </button>
        </div>
      `;
    });
  } catch (error) {
    console.error("Failed to load products:", error);
    productsContainer.innerHTML = "<p>Error loading products.</p>";
  }
}

// ==================== ADD TO CART ====================
productsContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-cart")) {
    const id = Number(e.target.dataset.id);
    const product = products.find((p) => p.id === id);

    if (product) {
      carts++;
      count.textContent = carts;

      panelItems.innerHTML += `
        <div class="cart-item">
          <h3>${product.title}</h3>
          <p class="price">$${product.price}</p>
          <button class="buy-btn">Buy Now</button>
          <button class="remove-btn">Cancel</button>
        </div>
      `;
    }
  }
});

// ==================== CART ITEM BUTTONS ====================
panelItems.addEventListener("click", (e) => {
  const cartItem = e.target.closest(".cart-item");

  if (e.target.classList.contains("buy-btn")) {
    const name = cartItem.querySelector("h3").textContent;
    const price = cartItem.querySelector(".price").textContent;

    showAlert(`✅ You bought ${name} for ${price}`, "success");

    cartItem.remove();
    carts--;
    count.textContent = carts;
  }

  if (e.target.classList.contains("remove-btn")) {
    cartItem.remove();
    carts--;
    count.textContent = carts;
  }
});

// ==================== BUY ALL ====================
btnBuyAll.addEventListener("click", () => {
  if (carts === 0) {
    showAlert("🛒 Cart is Empty", "error");
    return;
  }

  showAlert(`🛍️ You bought ${carts} items successfully!`, "success");

  panelItems.innerHTML = "";
  carts = 0;
  count.textContent = carts;
});

// ==================== UTILITY FUNCTIONS ====================
function toggleCart() {
  cartPanel.classList.toggle("active");
}

function showAlert(message, type = "success") {
  alertMessage.textContent = message;
  alertBox.className = `alert-box alert-${type}`;
  alertBox.style.display = "block";

  setTimeout(() => {
    alertBox.style.display = "none";
  }, 3000);
}

// ==================== INITIALIZE ====================
loadProducts();