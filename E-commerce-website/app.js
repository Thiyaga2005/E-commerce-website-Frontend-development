// Switch Pages
function showLogin() {
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("dashboardPage").classList.add("hidden");
    document.getElementById("cartPage").classList.add("hidden");
    document.getElementById("ordersPage").classList.add("hidden");
}

function showRegister() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.remove("hidden");
}

function showDashboard() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("registerPage").classList.add("hidden");
    document.getElementById("dashboardPage").classList.remove("hidden");
    document.getElementById("cartPage").classList.add("hidden");
    document.getElementById("ordersPage").classList.add("hidden");
    loadDashboard();
}

function showCart() {
    document.getElementById("dashboardPage").classList.add("hidden");
    document.getElementById("cartPage").classList.remove("hidden");
    loadCart();
}

function showOrders() {
    document.getElementById("dashboardPage").classList.add("hidden");
    document.getElementById("ordersPage").classList.remove("hidden");
    loadOrders();
}

// Registration
document.getElementById("registerForm")?.addEventListener("submit", function (e) {
    e.preventDefault();
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let exists = users.find(u => u.username === username);

    if (exists) {
        alert("User already exists!");
        return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful! Please login.");
    showLogin();
});

// Login
document.getElementById("loginForm")?.addEventListener("submit", function (e) {
    e.preventDefault();
    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let validUser = users.find(u => u.username === username && u.password === password);

    if (validUser) {
        localStorage.setItem("loggedInUser", username);
        showDashboard();
    } else {
        alert("Invalid credentials!");
    }
});

// Logout
function logout() {
    localStorage.removeItem("loggedInUser");
    showLogin();
}

// Products with categories + images
const products = [
    { id: 1, name: "Laptop", price: 50000, img: "https://media.istockphoto.com/id/469943087/photo/black-laptop-with-icon.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZeIfptqiTxzeGMvf3GtW4hbO_iyCbhNTSYvhlooyCJY=" },
    { id: 2, name: "Smartphone", price: 20000, img: "https://i.insider.com/66e447d7bf0250c214932f39?width=1200&format=jpeg" },
    { id: 3, name: "Headphones", price: 2500, img: "https://images-na.ssl-images-amazon.com/images/G/02/aplusautomation/vendorimages/fe5dc7f8-6738-42d9-b20d-0120eceef1ec.jpg._CB274416035_.jpg" },
    { id: 4, name: "T-shirt", price: 799, img: "https://cdn.pixabay.com/photo/2023/05/06/01/34/t-shirt-7973404_1280.jpg" },
    { id: 5, name: "Shoes", price: 2500, img: "https://m.media-amazon.com/images/I/41ilLNCTgQL._SR290,290_.jpg" },
    { id: 6, name: "Wrist Watch", price: 3000, img: "https://watchesprime.com/wp-content/uploads/2023/01/nf9170-rg-be-naviforce-watch-men-blue-dial-metal-strap-quartz-battery-digital-analog-chronograph-for-dream_4.jpg" },
    { id: 7, name: "Rice 5kg", price: 450, img: "https://assets.woolworthsstatic.co.za/Tastic-Rice-5-kg-6001231012798.jpg?V=GaPl&o=eyJidWNrZXQiOiJ3dy1vbmxpbmUtaW1hZ2UtcmVzaXplIiwia2V5IjoiaW1hZ2VzL2VsYXN0aWNlcmEvcHJvZHVjdHMvaGVyby8yMDE1LTExLTI2LzYwMDEyMzEwMTI3OThfaGVyby5qcGcifQ&" },
    { id: 8, name: "Milk (1L)", price: 50, img: "https://5.imimg.com/data5/SELLER/Default/2021/2/ZT/DJ/OO/61504141/whatsapp-image-2021-02-08-at-12-20-22-1000x1000.jpg" },
    { id: 9, name: "Coffee Powder", price: 300, img: "https://m.media-amazon.com/images/I/71Bc4NkUrpL.jpg" },
    { id: 10, name: "Shirt", price: 600, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtuEcIw1UHwRGbjBMQMWD8htmnNXQpK_hXNQ&s"},
    { id: 10, name: "Bag", price: 500, img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsITvAeEKYSrmt5hfARzxrHeSO3lCm1ryEuA&s"},
    { id: 10, name: "Waterbottle", price: 300, img:"https://images.unsplash.com/photo-1544003484-3cd181d17917?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d2F0ZXIlMjBib3R0bGV8ZW58MHx8MHx8fDA%3D"}
];

function loadDashboard() {
    let loggedInUser = localStorage.getItem("loggedInUser");
    if (!loggedInUser) {
        showLogin();
        return;
    }
    document.getElementById("welcomeUser").innerText = loggedInUser;

    let list = document.getElementById("productList");
    list.innerHTML = "";
    products.forEach(p => {
        let div = document.createElement("div");
        div.classList.add("product");
        div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p class="price">₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
        list.appendChild(div);
    });
}

// Add to Cart
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(product.name + " added to cart!");
}

// Load Cart
function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartItems = document.getElementById("cartItems");
    let cartTotal = document.getElementById("cartTotal");
    cartItems.innerHTML = "";
    let total = 0;
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Cart is empty.</p>";
        cartTotal.innerText = "";
        return;
    }
    cart.forEach((item, index) => {
        total += item.price;
        let div = document.createElement("div");
        div.classList.add("list-item");
        div.innerHTML = `${item.name} - ₹${item.price} 
      <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>`;
        cartItems.appendChild(div);
    });
    cartTotal.innerText = "Total: ₹" + total;
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

// Place Order
function placeOrder() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let loggedInUser = localStorage.getItem("loggedInUser");
    orders.push({ user: loggedInUser, items: cart, date: new Date().toLocaleString() });
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");
    alert("Order placed successfully!");
    showOrders();
}

// Load Orders
function loadOrders() {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let loggedInUser = localStorage.getItem("loggedInUser");
    let userOrders = orders.filter(o => o.user === loggedInUser);
    let orderList = document.getElementById("orderList");
    orderList.innerHTML = "";
    if (userOrders.length === 0) {
        orderList.innerHTML = "<p>No orders yet.</p>";
        return;
    }
    userOrders.forEach(order => {
        let div = document.createElement("div");
        div.innerHTML = `<p><b>${order.date}</b></p>` +
            order.items.map(i => `${i.name} - ₹${i.price}`).join("<br>") + "<hr>";
        orderList.appendChild(div);
    });
}

// On Load
window.onload = function () {
    let loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
        showDashboard();
    } else {
        showRegister();
    }
};
