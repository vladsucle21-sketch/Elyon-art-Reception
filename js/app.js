// Menu mobile toggle
const menuBtn = document.getElementById('menu-btn');
const mainNav = document.getElementById('main-nav');

menuBtn.addEventListener('click', () => {
  mainNav.classList.toggle('active');
});

let cartItems = 0;
const cartCount = document.getElementById('cartCount');
const cartBtn = document.getElementById('cartBtn');

cartBtn.addEventListener('click', () => {
  alert('Panier : ' + cartItems + ' article(s)');
});

// Exemple : ajouter un produit (tu pourras relier ça aux boutons "Ajouter au panier")
function addToCart() {
  cartItems++;
  cartCount.textContent = cartItems;
}

// Exemple : relier tous les boutons Ajouter au panier
document.querySelectorAll('.primary-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    addToCart();
  });
});