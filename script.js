// FoodieHub Shopping Cart

let cart = [];

const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");


// Add Food to Cart

document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", function () {

        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

    });

});


// Update Cart

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';

    }

    cart.forEach((item, index) => {

        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        const details = document.createElement("div");

        const title = document.createElement("h4");
        title.textContent = item.name;

        const price = document.createElement("p");
        price.textContent =
            `Rs. ${item.price} × ${item.quantity}`;

        details.appendChild(title);
        details.appendChild(price);

        const removeButton = document.createElement("button");

        removeButton.className = "remove-btn";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {
            removeItem(index);
        });

        div.appendChild(details);
        div.appendChild(removeButton);

        cartItems.appendChild(div);

    });

    cartCount.textContent = count;
    cartTotal.textContent = "Rs. " + total;

}


// Remove Cart Item

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


// Checkout Button

document.getElementById("checkout-btn").addEventListener("click", function () {

    if (cart.length === 0) {

        alert("Your cart is empty! Please add food first.");

        return;

    }

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });

});


// Checkout Form

document.getElementById("checkout-form").addEventListener("submit", function (event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Please add food to your cart first.");

        return;

    }

    const customerName =
        document.getElementById("customer-name").value;

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    document.getElementById("order-message").textContent =
        "Thank you, " + customerName +
        "! Your demo order has been recorded on this page. Total: Rs. " + total;

    cart = [];

    updateCart();

    this.reset();

});


// Food Category Filter

const categoryButtons =
    document.querySelectorAll(".category-card");

const foodCards =
    document.querySelectorAll(".food-card");

let selectedCategory = "All";

categoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        filterFood();

    });

});


// Food Search

const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", filterFood);


function filterFood() {

    const searchValue = searchInput.value.toLowerCase();

    let visibleCount = 0;

    foodCards.forEach(card => {

        const name = card.dataset.name.toLowerCase();

        const category = card.dataset.category;

        const matchesSearch = name.includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "block";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    document.getElementById("no-results").style.display =
        visibleCount === 0 ? "block" : "none";

}


// Contact Form

document.getElementById("contact-form").addEventListener("submit", function (event) {

    event.preventDefault();

    document.getElementById("contact-status").textContent =
        "Thank you! Your demo message has been submitted successfully.";

    this.reset();

});