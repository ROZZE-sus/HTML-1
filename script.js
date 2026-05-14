  const modal = document.getElementById("productModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalPrice = document.getElementById("modalPrice");
  const modalDescription = document.getElementById("modalDescription");
  const closeBtn = document.querySelector(".close");

  document.querySelectorAll(".product").forEach(product => {
    product.addEventListener("click", (e) => {
      if(e.target.classList.contains("btn")) return;

      modalImg.src = product.querySelector("img").src;
      modalTitle.innerText = product.querySelector("h3").innerText;
      modalPrice.innerText = product.querySelector(".price").innerText;
      modalDescription.innerText = product.dataset.description;

      modal.style.display = "flex";
    });
  });

  closeBtn.onclick = () => modal.style.display = "none";

  window.onclick = e => {
    if (e.target === modal) modal.style.display = "none";
  };

  const cartModal = document.getElementById("cartModal");
  const cartItemsContainer = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const closeCart = document.getElementById("closeCart");
  const checkoutBtn = document.getElementById("checkoutBtn");

  let cart = [];

  function openCart() {
    renderCart();
    cartModal.style.display = "flex";
  }

  closeCart.onclick = () => cartModal.style.display = "none";
  window.onclick = e => { if(e.target === cartModal) cartModal.style.display = "none"; }

  document.querySelectorAll(".product .btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const product = e.target.closest(".product");
      const title = product.querySelector("h3").innerText;
      const price = parseInt(product.querySelector(".price").innerText.replace(/\D/g,''));
      addToCart(title, price);
    });
  });

function addToCart(title, price) {
  const existing = cart.find(item => item.title === title);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ title, price, quantity: 1 });
  }
}


  function removeFromCart(title) {
    cart = cart.filter(item => item.title !== title);
    renderCart();
  }

  function renderCart() {
    cartItemsContainer.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
      total += item.price * item.quantity;
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <span>${item.title} x ${item.quantity}</span>
        <span>${item.price * item.quantity} сом</span>
        <button class="btn removeBtn">Удалить</button>
      `;
      div.querySelector(".removeBtn").addEventListener("click", () => removeFromCart(item.title));
      cartItemsContainer.appendChild(div);
    });
    cartTotal.innerText = total;
  }

  checkoutBtn.onclick = () => {
    if(cart.length === 0) { alert("Корзина пустая!"); return; }
    alert("Спасибо за заказ!");
    cart = [];
    renderCart();
    cartModal.style.display = "none";
  }
document.getElementById("cartBtn").onclick = e => {
    e.preventDefault();
    openCart();
  };
    const cartBtn = document.getElementById("cartBtn");

  cartBtn.onclick = e => {
    e.preventDefault();
    openCart();
  };
  function googleTranslateElementInit() {
    new google.translate.TranslateElement({
      pageLanguage: 'ru',
      includedLanguages: 'ru,en,ky',
      autoDisplay: false
    }, 'google_translate_element');
  }