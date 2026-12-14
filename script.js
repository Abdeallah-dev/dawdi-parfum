const products = [
  { id: 1, name: "Sauvage", category: "men", meta: "عطر رجالي • 20 مل", price: 25, tag: "الأكثر طلباً", image: "assets/product-1-a.png", variant: 1 },
  { id: 2, name: "Escada", category: "women", meta: "عطر نسائي • 20 مل", price: 25, tag: "جديد", image: "assets/product-2-a.png", variant: 2 },
  { id: 3, name: "Scandal Homme", category: "men", meta: "عطر رجالي • 20 مل", price: 24, tag: "مميز", image: "assets/product-3-a.png", variant: 3 },
  { id: 4, name: "Alur Chanelle", category: "unisex", meta: "عطر للجنسين • 20 مل", price: 23, tag: "فاخر", image: "assets/product-1-b.png", variant: 4 },
  { id: 5, name: "My Way", category: "women", meta: "عطر نسائي • 20 مل", price: 25, tag: "الشائع", image: "assets/product-2-b.png", variant: 5 },
  { id: 6, name: "Boss", category: "men", meta: "عطر رجالي • 20 مل", price: 22, tag: "عرض", image: "assets/product-3-b.png", variant: 6 },
  { id: 7, name: "Evidence", category: "unisex", meta: "عطر للجنسين • 20 مل", price: 24, tag: "فاخر", image: "assets/product-1-b.png", variant: 7 },
  { id: 8, name: "Jean Paul", category: "men", meta: "عطر رجالي • 20 مل", price: 21, tag: "جديد", image: "assets/product-2-b.png", variant: 8 }
];

const productsEl = document.getElementById("products");
const cart = [];

function renderProducts(items) {
  productsEl.innerHTML = items.map(product => `
    <article class="product-card" data-category="${product.category}" data-variant="${product.variant}">
      <div class="product-media">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.tag}</span>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <span class="product-meta">${product.meta}</span>
        <div class="product-bottom">
          <span class="product-price">${product.price} <small>د.م</small></span>
          <button class="add-product" data-id="${product.id}" aria-label="أضف ${product.name} للسلة">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

renderProducts(products);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    renderProducts(filter === "all" ? products : products.filter(p => p.category === filter));
  });
});

function addToCart(item) {
  const existing = cart.find(line => line.id === item.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...item, qty: 1 });
  renderCart();
  openCart();
}

productsEl.addEventListener("click", event => {
  const button = event.target.closest(".add-product");
  if (!button) return;
  addToCart(products.find(p => p.id === Number(button.dataset.id)));
});

const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("open");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("open");
}
document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = `${total.toFixed(2).replace(".00", "")} د.م`;
  document.getElementById("cartItems").innerHTML = cart.length ? cart.map(item => `
    <div class="cart-line">
      <img src="${item.image}" alt="${item.name}">
      <div><h4>${item.name}</h4><span>${item.qty} × ${item.price} د.م</span></div>
      <button class="remove-item" data-id="${item.id}" aria-label="حذف">×</button>
    </div>
  `).join("") : '<p class="empty-cart">سلتك فارغة حالياً</p>';
}

document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest(".remove-item");
  if (!button) return;
  const index = cart.findIndex(item => item.id === Number(button.dataset.id));
  if (index !== -1) cart.splice(index, 1);
  renderCart();
});

document.querySelectorAll(".size-options button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".size-options button").forEach(b => b.classList.remove("selected"));
    button.classList.add("selected");
  });
});

document.getElementById("addBox").addEventListener("click", () => {
  const selected = document.querySelector(".size-options button.selected");
  addToCart({
    id: 100,
    name: `عرض عبوات • ${selected.querySelector("strong").textContent}`,
    price: Number(selected.dataset.price),
    image: "assets/special.png"
  });
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) return;
  const lines = cart.map(item => `- ${item.name} × ${item.qty}`);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const message = `السلام عليكم، أريد طلب:\n${lines.join("\n")}\nالمجموع: ${total.toFixed(2)} د.م`;
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
});

const searchModal = document.getElementById("searchModal");
document.getElementById("searchBtn").addEventListener("click", () => searchModal.classList.add("open"));
document.getElementById("closeSearch").addEventListener("click", () => searchModal.classList.remove("open"));
document.getElementById("searchInput").addEventListener("input", event => {
  const query = event.target.value.trim().toLower();
  renderProducts(products.filter(p => `${p.name} ${p.category} ${p.meta}`.toLower().includes(query)));
  if (query) document.getElementById("collection").scrollIntoView({ behavior: "smooth" });
});
