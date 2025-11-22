// Menu toggle for mobile
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', () => {
  navbar.classList.toggle('active');
});

// Cart functionality
const cartBtns = document.querySelectorAll('.cart-btn');
const cartItemsList = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const clearCartBtn = document.getElementById('clear-cart');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart UI
function updateCartUI() {
  if (!cartItemsList) return;
  cartItemsList.innerHTML = '';
  let total = 0;
  cart.forEach((item, index) => {
    const li = document.createElement('li');
    li.innerHTML = `${item.name} - $${item.price} <button onclick="removeItem(${index})">Remove</button>`;
    cartItemsList.appendChild(li);
    total += Number(item.price);
  });
  if(cartTotal) cartTotal.textContent = total.toFixed(2);
  localStorage.setItem('cart', JSON.stringify(cart));
}

// Add item to cart
cartBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.dataset.name;
    const price = btn.dataset.price;
    cart.push({name, price});
    updateCartUI();
    alert(`${name} added to cart!`);
  });
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
cart.push({
  name: 'Mountain Bike Tire',
  price: 1200,
  image: 'images/tire1.jpg'  // <-- make sure this path is correct relative to cart.html
});
localStorage.setItem('cart', JSON.stringify(cart));

});

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  updateCartUI();
}

// Clear cart
if(clearCartBtn){
  clearCartBtn.addEventListener('click', () => {
    cart = [];
    updateCartUI();
  });
}

// Initialize cart UI on page load
updateCartUI();

// Contact form
const contactForm = document.getElementById('contact-form');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    alert("Thank you for contacting us!");
    contactForm.reset();
  });
}
