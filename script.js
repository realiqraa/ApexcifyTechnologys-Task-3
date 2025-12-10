const products = [
    { title: "Casual Shirt", owner: "Alex Fashion", price: "$25", rating: "4.5", category: "clothes", img: "https://plus.unsplash.com/premium_photo-1718913931807-4da5b5dd27fa?w=500&auto=format&fit=crop&q=60" },
    { title: "Running Shoes", owner: "Sporty", price: "$50", rating: "4.8", category: "shoes", img: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&auto=format&fit=crop&q=60" },
    { title: "Leather Bag", owner: "BagWorld", price: "$70", rating: "4.6", category: "bags", img: "https://images.unsplash.com/photo-1691480150204-66dd1eb77391?w=500&auto=format&fit=crop&q=60" },
    { title: "Formal Pants", owner: "Alex Fashion", price: "$40", rating: "4.3", category: "clothes", img: "https://images.unsplash.com/photo-1638396637969-956ca903df87?w=500&auto=format&fit=crop&q=60" },
    { title: "High Heels", owner: "GlamShoes", price: "$60", rating: "4.7", category: "shoes", img: "https://images.unsplash.com/photo-1591884807537-0bce39888fe0?w=500&auto=format&fit=crop&q=60" },
    { title: "Backpack", owner: "TravelGear", price: "$45", rating: "4.4", category: "bags", img: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=500&auto=format&fit=crop&q=60" },
    { title: "Summer Dress", owner: "Alex Fashion", price: "$35", rating: "4.5", category: "clothes", img: "https://images.unsplash.com/photo-1702468519552-fea1216f50af?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0" },
    { title: "Sneakers", owner: "Sporty", price: "$55", rating: "4.6", category: "shoes", img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0" },
    { title: "Handbag", owner: "BagWorld", price: "$80", rating: "4.7", category: "bags", img: "https://images.unsplash.com/photo-1683921590274-a83862cb11c3?w=500&auto=format&fit=crop&q=60" }
];

let filteredProducts = [...products];
let cartCount = 0;
const wishlist = new Set();
const productContainer = document.getElementById('product-container');
const cartCountEl = document.getElementById('cart-count');

function renderProducts() {
    productContainer.innerHTML = '';
    filteredProducts.forEach((product, index) => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <span class="wishlist ${wishlist.has(index)?'active':''}" onclick="toggleWishlist(${index},event)">♥</span>
            <img src="${product.img}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>Owner: ${product.owner}</p>
            <p>Price: ${product.price}</p>
            <p>Rating: ${product.rating} ⭐</p>
            <button onclick="addToCart('${product.title}')">Add to Cart</button>
            <button class="quick-view-btn" onclick="openPopup(${index})">Quick View</button>
        `;
        productContainer.appendChild(card);
    });
}

function filterProducts(category) { filteredProducts = category==='all'? [...products]: products.filter(p=>p.category===category); renderProducts(); }
function searchProducts() { const query=document.getElementById('search-bar').value.toLowerCase(); filteredProducts=products.filter(p=>p.title.toLowerCase().includes(query)||p.owner.toLowerCase().includes(query)); renderProducts(); }

function addToCart(productTitle) {
    cartCount++;
    cartCountEl.innerText = cartCount;
    const toast = document.getElementById('toast');
    toast.innerText = `${productTitle} added to cart!`;
    toast.classList.add('show');
    setTimeout(()=>toast.classList.remove('show'),2000);
}

function toggleWishlist(index,e) { e.stopPropagation(); wishlist.has(index)? wishlist.delete(index): wishlist.add(index); renderProducts(); }

const popup=document.getElementById('popup');
const popupImg=document.getElementById('popup-img');
const popupTitle=document.getElementById('popup-title');
const popupOwner=document.getElementById('popup-owner');
const popupPrice=document.getElementById('popup-price');
const popupRating=document.getElementById('popup-rating');

function openPopup(index) {
    const product = filteredProducts[index];
    popupImg.src = product.img;
    popupTitle.innerText = product.title;
    popupOwner.innerText = `Owner: ${product.owner}`;
    popupPrice.innerText = `Price: ${product.price}`;
    popupRating.innerText = `Rating: ${product.rating} ⭐`;
    popup.style.display = 'flex';
}
function closePopup() { popup.style.display = 'none'; }

document.getElementById('dark-mode-toggle').addEventListener('click',()=>document.body.classList.toggle('dark-mode'));

function toggleMobileMenu() { document.querySelector('.nav-links').classList.toggle('show'); }

renderProducts();
const sliderImages = [
    "https://images.unsplash.com/photo-1540221652346-e5dd6b50f3e7?w=1200",
    "https://plus.unsplash.com/premium_photo-1670984222499-b566bf5cef69?w=1200",
    "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=1200",
    "https://images.unsplash.com/photo-1544441893-675973e31985?w=1200&auto=format&fit=crop&q=60"
];

let currentSlide = 2;
const slide1 = document.getElementById('slide1');
const slide2 = document.getElementById('slide2');

slide1.style.backgroundImage = `url(${sliderImages[0]})`;
slide1.classList.add('active');
slide2.style.backgroundImage = `url(${sliderImages[1]})`;

setInterval(() => {
    const nextImage = sliderImages[currentSlide % sliderImages.length];

    if (slide1.classList.contains('active')) {
        slide2.style.backgroundImage = `url(${nextImage})`;
        slide2.classList.add('active');
        slide1.classList.remove('active');
    } else {
        slide1.style.backgroundImage = `url(${nextImage})`;
        slide1.classList.add('active');
        slide2.classList.remove('active');
    }
    currentSlide++;
}, 5000);
