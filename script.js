const products = [
    { id: 1, name: "Headphones", price: 50 },
    { id: 2, name: "Mouse", price: 25 },
    { id: 3, name: "Keyboard", price: 75 }
    
];

let cart = [];

// 1. Display Products
const productGrid = document.getElementById('product-grid');
products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <h3>${product.name}</h3>
        <p>$${product.price}</p>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productGrid.appendChild(card);
});

// 2. Add to Cart Logic
function addToCart(productId) {
    const item = products.find(p => p.id === productId);
    cart.push(item);
    updateUI();
}

// 3. Update the Screen
function updateUI() {
    document.getElementById('cart-count').innerText = cart.length;
    
    const cartList = document.getElementById('cart-items');
    cartList.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const li = document.createElement('li');
        li.innerText = `${item.name} - $${item.price}`;
        cartList.appendChild(li);
        total += item.price;
    });

    document.getElementById('total-price').innerText = total;
}