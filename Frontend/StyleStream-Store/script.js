// Products array
const products = [
  { id: 1, name: 'T-Shirt', price: 499, "imageUrl": "mens_shirt.jpg"},
  { id: 2, name: 'Jeans', price: 999, "imageUrl": "jeans_image.jpg"},
  { id: 3, name: 'Shoes', price: 1499,"imageUrl": "shoes_image.webp" },
  { id: 4, name: 'Frock', price: 1099, "imageUrl": "frok.webp"},
  { id: 5, name: 'Kurti', price: 509, "imageUrl": "kurti.webp"},
  { id: 6, name: 'Sandal', price: 2099,"imageUrl": "sandle.jfif"},
  {id: 7,  name: 'western',price:1000,  "imageUrl": "western.webp"},
  {id: 8,  name: 'paithani saree',price:5000,  "imageUrl": "paithani saree.webp"},
  {id: 9,  name: 'party wear saree',price:7000,  "imageUrl": "party wear saree.jfif"},
];

let cart = [];
const productsDiv = document.getElementById('products');

// Render products
products.forEach(p => {
  const card = document.createElement('div');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = `images/${p.imageUrl}`;
  img.className = 'product-img';

  const title = document.createElement('h3');
  title.textContent = p.name;

  const price = document.createElement('p');
  price.textContent = `Price: ₹${p.price}`;

  const btn = document.createElement('button');
  btn.textContent = 'Add to Cart';
  btn.addEventListener('click', () => addToCart(p));

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(price);
  card.appendChild(btn);

  productsDiv.appendChild(card);
});


// Add to Cart
function addToCart(product) {
  cart.push(product);
  renderCart();
}

// Render Cart
function renderCart() {
  const cartUl = document.getElementById('cart');
  cartUl.innerHTML = '';
  cart.forEach(c => {
    const li = document.createElement('li');
    li.textContent = `${c.name} - ₹${c.price}`;
    cartUl.appendChild(li);
  });
}
