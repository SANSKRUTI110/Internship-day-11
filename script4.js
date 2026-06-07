// Food Items Array of Objects
let foods = [
    {
        id: 1,
        name: "Burger",
        price: 120,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
        description: "Cheesy Burger with fresh veggies"
    },

    {
        id: 2,
        name: "Pizza",
        price: 250,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591",
        description: "Delicious Cheese Pizza"
    },

    {
        id: 3,
        name: "Pasta",
        price: 180,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9",
        description: "Creamy White Sauce Pasta"
    },

    {
        id: 4,
        name: "French Fries",
        price: 99,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877",
        description: "Crispy Hot Fries"
    },

    {
        id: 5,
        name: "Cold Drink",
        price: 60,
        rating: 4.0,
        image: "https://images.unsplash.com/photo-1581006852262-e4307cf6283a",
        description: "Refreshing Soft Drink"
    },

    {
        id: 6,
        name: "Sandwich",
        price: 140,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af",
        description: "Healthy Veg Sandwich"
    }
];

let cart = [];

// Display Food Cards
function displayFoods() {

    let foodContainer =
        document.getElementById("food-container");

    foods.forEach((food) => {

        foodContainer.innerHTML += `
        
        <div class="food-card">
            <img src="${food.image}">

            <h3>${food.name}</h3>

            <p>${food.description}</p>

            <p>₹${food.price}</p>

            <p>⭐ ${food.rating}</p>

            <button onclick="showDetails(${food.id})">
                View Details
            </button>

            <button onclick="addToCart(${food.id})">
                Add To Cart
            </button>
        </div>
        `;
    });
}

// Show Food Details
function showDetails(id) {

    let food = foods.find(item => item.id === id);

    document.getElementById(
        "food-details"
    ).innerHTML = `
    
    <h2>${food.name}</h2>

    <img src="${food.image}" width="250">

    <p>${food.description}</p>

    <p>Price: ₹${food.price}</p>

    <p>Rating: ⭐ ${food.rating}</p>
    `;
}

// Add To Cart
function addToCart(id) {

    let food = foods.find(item => item.id === id);

    let existing =
        cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    }
    else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();
}

// Update Cart
function updateCart() {

    let cartItems =
        document.getElementById("cart-items");

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
        
        <div>
            <h3>${item.name}</h3>

            <p>₹${item.price}</p>

            <button onclick="decreaseQty(${item.id})">
                -
            </button>

            ${item.quantity}

            <button onclick="increaseQty(${item.id})">
                +
            </button>
        </div>
        `;
    });

    document.getElementById(
        "total"
    ).innerText = total;

    document.getElementById(
        "cart-count"
    ).innerText = cart.length;
}

// Increase Quantity
function increaseQty(id) {

    let item =
        cart.find(food => food.id === id);

    item.quantity++;

    updateCart();
}

// Decrease Quantity
function decreaseQty(id) {

    let item =
        cart.find(food => food.id === id);

    if (item.quantity > 1) {
        item.quantity--;
    }
    else {
        cart = cart.filter(
            food => food.id !== id
        );
    }

    updateCart();
}

// Order Summary
function showSummary() {

    let summary =
        document.getElementById(
            "summary-items"
        );

    summary.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        summary.innerHTML += `
        
        <p>
        ${item.name}
        x ${item.quantity}
        = ₹${item.price * item.quantity}
        </p>
        `;
    });

    document.getElementById(
        "summary-total"
    ).innerText = total;

    document.getElementById(
        "summary-section"
    ).style.display = "block";
}

// Payment Gateway
function paymentGateway() {

    document.getElementById(
        "payment-section"
    ).style.display = "block";
}

// Promise + Async/Await
function processOrder() {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve(
                "✅ Order Confirmed! Order ID: FOOD123"
            );

        }, 2000);
    });
}

async function placeOrder() {

    document.getElementById(
        "order-status"
    ).innerText =
        "⏳ Processing Order...";

    let result =
        await processOrder();

    document.getElementById(
        "order-status"
    ).innerText = result;
}

// Scroll to Foods
function scrollToFoods() {

    document.getElementById(
        "foods"
    ).scrollIntoView({
        behavior: "smooth"
    });
}

// Call Function
displayFoods();