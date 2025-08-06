// Default products
  const defaultProducts = [
    { 
      id: 1,
      name: "Phone",
      price: 299,
      description: "A cool smartphone.",
      image: "https://via.placeholder.com/300x200?text=Phone"
    },
    {
      id: 2,
      name: "Laptop",
      price: 999,
      description: "A powerful laptop.",
      image: "https://via.placeholder.com/300x200?text=Laptop"
    },
    {
      id: 3,
      name: "Headphones",
      price: 99,
      description: "Noise-cancelling headphones.",
      image: "https://via.placeholder.com/300x200?text=Headphones"
    }
  ];

  const customProducts = JSON.parse(localStorage.getItem('customProducts')) || [];
  const allProducts = [...defaultProducts, ...customProducts];

// Simple cart (in-memory for now)
let cart = [];

function addToCart(productId) {
  const product = allProducts.find(p => p.id === productId);

  if (!product) return;

  const alreadyInCart = cart.find(item => item.id === productId);

  if (alreadyInCart) {
    alert(`${product.name} is already in the cart.`);
  } else {
    cart.push(product);
    alert(`${product.name} added to cart!`);
    console.log("Cart:", cart);
  }
}


function displayProducts() {
  const list = document.getElementById('product-list');
  list.innerHTML = '';

  
  allProducts.forEach(p => {
    const div = document.createElement('div');
    div.className = 'col-md-4 mb-4';
    div.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${p.image}" class="card-img-top" alt="${p.name}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text">$${p.price}</p>
          <div class="d-flex justify-content-between gap-2 mt-auto">
            <button class="btn btn-primary w-50" onClick="displayDetails(${p.id})">View Details</button>
            <button class="btn btn-success w-50" onClick="addToCart(${p.id})">Add to Cart</button>
          </div>
            </div>
      </div>
    `;
    list.appendChild(div);
  });
}

function displayDetails(productId) {
  const p = allProducts.find(product => product.id === productId);
  if (!p) return;

  const p_details = document.getElementById('product-details');
  p_details.innerHTML = ''; // Clear any previous content

  const div = document.createElement('div');
  div.className = 'row align-items-center mb-5';

 div.innerHTML = `
  <div class="card shadow-lg p-4">
    <div class="row g-4 align-items-center">
      <div class="col-md-6">
        <img src="${p.image}" alt="${p.name}" class="img-fluid rounded shadow" />
      </div>
      <div class="col-md-6">
        <h2 class="mb-3">${p.name}</h2>
        <h4 class="text-success mb-3">$${p.price}</h4>
        <p class="lead">${p.description}</p>
        <div class="d-flex flex-wrap gap-3">
          <a href="product.html?id=${p.id}" class="btn btn-outline-primary btn-lg flex-grow-1 flex-md-grow-0">Go to Product Page</a>
          <button class="btn btn-success btn-lg flex-grow-1 flex-md-grow-0" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  </div>
`;


  p_details.appendChild(div);
}

function displayCard() {
  const cartItems = cart; // your cart array
  const cardList = document.getElementById('card-list');

  // Clear previous content
  cardList.innerHTML = '';

  if (!cartItems || cartItems.length === 0) {
    cardList.innerHTML = '<p>Your cart is empty.</p>';
    return;
  }

  cartItems.forEach(p => {
    const div = document.createElement('div');
    div.className = 'card mb-3';

    div.innerHTML = `
      <div class="row g-0">
        <div class="col-md-4">
          <img src="${p.image || 'https://via.placeholder.com/150'}" class="img-fluid rounded-start" alt="${p.name}">
        </div>
        <div class="col-md-8">
          <div class="card-body">
            <h5 class="card-title">${p.name}</h5>
            <p class="card-text text-success">$${p.price}</p>
            <p class="card-text">${p.description || ''}</p>
            <button class="btn btn-sm btn-danger" onclick="removeFromCart(${p.id})">Remove</button>
          </div>
        </div>
      </div>
    `;

    cardList.appendChild(div);
  });
}

function toggleSidebar() {

  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('show');
 displayCard() ;
}
//add data
// productFormHandler.js

/*const ProductFormHandler = {
  init: function () {
    const form = document.getElementById('productForm');
    const responseMessage = document.getElementById('responseMessage');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const price = parseFloat(form.price.value);
      const description = form.description.value.trim();
      const image = form.image.value.trim();

      const storedProducts = JSON.parse(localStorage.getItem('products')) || [];

      const newProduct = {
        id: Date.now(), // Unique ID
        name,
        price,
        description,
        image
      };

      storedProducts.push(newProduct);
      localStorage.setItem('products', JSON.stringify(storedProducts));

      responseMessage.innerHTML = `<div class="alert alert-success">Product added successfully!</div>`;
      form.reset();

      // Redirect to homepage after a short delay
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 2000);
    });
  }
};

window.onload = ProductFormHandler.init;
*/