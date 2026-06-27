const products = [
{
id:1,
name:"Premium Sneakers",
price:2499,
category:"Fashion",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
},
{
id:2,
name:"Smart Watch",
price:3999,
category:"Electronics",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
},
{
id:3,
name:"Wireless Headphones",
price:2999,
category:"Electronics",
rating:"⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
},
{
id:4,
name:"Fashion Hoodie",
price:1499,
category:"Fashion",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
},
{
id:5,
name:"Backpack",
price:999,
category:"Accessories",
rating:"⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
},
{
id:6,
name:"Sunglasses",
price:799,
category:"Accessories",
rating:"⭐⭐⭐⭐⭐",
image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
}
];

// CART = [{product, qty}]
let cart = [];
let wishlist = [];

// ELEMENTS
const productContainer = document.getElementById("products-container");
const cartCount = document.getElementById("cart-count");
const wishlistCountSpan = document.getElementById("wishlist-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");


// ================= DISPLAY PRODUCTS =================
function displayProducts(items){

productContainer.innerHTML = "";

items.forEach(product => {

const inCart = cart.find(i => i.product.id === product.id);
const inWishlist = wishlist.find(i => i.id === product.id);

productContainer.innerHTML += `
<div class="product-card">

<img src="${product.image}" alt="">

<div class="product-info">

<h3>${product.name}</h3>

<div class="rating">${product.rating}</div>

<div class="price">₹${product.price}</div>

<div class="product-actions">

<button class="add-cart"
onclick="toggleCart(${product.id})">

${inCart ? "Go To Cart" : "Add To Cart"}

</button>

<button class="wishlist-btn"
onclick="toggleWishlist(${product.id})">

${inWishlist ? "❤️ Remove" : "🤍 Add"}

</button>

</div>

</div>
</div>
`;
});

}

displayProducts(products);


// ================= CART TOGGLE =================
function toggleCart(id){

const product = products.find(p => p.id === id);

const index = cart.findIndex(i => i.product.id === id);

if(index === -1){
cart.push({ product, qty: 1 });
showToast("Added To Cart");
}
else{
cart.splice(index,1);
showToast("Removed From Cart");
}

updateCartUI();
renderCart();
displayProducts(products);
}


// ================= QUANTITY + / - =================
function increaseQty(id){

const item = cart.find(i => i.product.id === id);

if(item){
item.qty++;
}

updateCartUI();
renderCart();
}

function decreaseQty(id){

const index = cart.findIndex(i => i.product.id === id);

if(index !== -1){

cart[index].qty--;

if(cart[index].qty === 0){
cart.splice(index,1);
}

}

updateCartUI();
renderCart();
}


// ================= RENDER CART =================
function renderCart(){

cartItems.innerHTML = "";
let total = 0;

cart.forEach(item => {

total += item.product.price * item.qty;

cartItems.innerHTML += `
<div class="cart-item">

<div>
<h4>${item.product.name}</h4>
<p>₹${item.product.price}</p>
</div>

<div style="display:flex; gap:10px; align-items:center;">
<button onclick="decreaseQty(${item.product.id})">-</button>

<span>${item.qty}</span>

<button onclick="increaseQty(${item.product.id})">+</button>
</div>

</div>
`;
});

cartTotal.textContent = total;
updateCartUI();
}


// ================= WISHLIST =================
function toggleWishlist(id){

const product = products.find(p => p.id === id);

const index = wishlist.findIndex(i => i.id === id);

if(index === -1){
wishlist.push(product);
showToast("Added To Wishlist");
}
else{
wishlist.splice(index,1);
showToast("Removed From Wishlist");
}

wishlistCountSpan.textContent = wishlist.length;
displayProducts(products);
}


// ================= UPDATE CART COUNT =================
function updateCartUI(){

let count = 0;
cart.forEach(i => count += i.qty);

cartCount.textContent = count;
}


// ================= SEARCH =================
document.getElementById("searchInput")
.addEventListener("keyup", e => {

const value = e.target.value.toLowerCase();

const filtered = products.filter(p =>
p.name.toLowerCase().includes(value)
);

displayProducts(filtered);
});


// ================= CATEGORY FILTER =================
document.querySelectorAll(".category-card")
.forEach(card => {

card.addEventListener("click", () => {

const category = card.dataset.category;

if(category === "All"){
displayProducts(products);
return;
}

const filtered = products.filter(p => p.category === category);
displayProducts(filtered);

});

});


// ================= CART SIDEBAR =================
const cartSidebar = document.getElementById("cart-sidebar");

document.getElementById("cart-btn")
.addEventListener("click", () => {
cartSidebar.classList.add("active");
});

document.getElementById("close-cart")
.addEventListener("click", () => {
cartSidebar.classList.remove("active");
});


// ================= TOAST =================
function showToast(msg){

const toast = document.getElementById("toast");

toast.textContent = msg;
toast.classList.add("show");

setTimeout(() => {
toast.classList.remove("show");
},2000);

}