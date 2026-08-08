let cart = [];

/* TOAST */
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ADD TO CART */
function addToCart(name, price) {

    let item = cart.find(product => product.name === name);

    if (item) {
        item.qty++;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            qty: 1
        });
    }

    updateCart();
    openCart();
    showToast(`${name} added to cart`);
}

/* UPDATE CART */
function updateCart() {

    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartEmpty = document.getElementById("cart-empty");
    const totalElement = document.getElementById("total");

    let totalQty = 0;
    let totalPrice = 0;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        totalQty += item.qty;
        totalPrice += item.price * item.qty;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div class="cart-info">
                    <strong>${item.name}</strong>
                    <div>$${item.price.toFixed(2)}</div>
                </div>

                <div class="cart-controls">
                    <button onclick="changeQty(${index}, -1)" aria-label="Decrease quantity">&minus;</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${index}, 1)" aria-label="Increase quantity">+</button>
                </div>

                <button class="remove-btn" onclick="removeItem(${index})" aria-label="Remove item">&times;</button>
            </div>
        `;
    });

    cartEmpty.classList.toggle("show", cart.length === 0);
    cartCount.textContent = totalQty;
    totalElement.textContent = `$${totalPrice.toFixed(2)}`;
}

/* CHANGE QUANTITY */
function changeQty(index, change) {

    cart[index].qty += change;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

/* REMOVE ITEM */
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

/* OPEN/CLOSE CART */
function openCart() {
    document.getElementById("cart").classList.add("active");
    document.getElementById("cart-backdrop").classList.add("active");
}

function toggleCart() {
    document.getElementById("cart").classList.toggle("active");
    document.getElementById("cart-backdrop").classList.toggle("active");
}

/* SEARCH PRODUCTS */
function searchProducts() {

    const input = document.getElementById("searchInput")
        .value
        .trim()
        .toLowerCase();

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const title = card.querySelector("h3")
            .textContent
            .trim()
            .toLowerCase();

        card.style.display = (input === "" || title.includes(input)) ? "" : "none";
    });
}

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", searchProducts);

searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        searchProducts();
    }
});

/* CONTACT FORM */
function sendMessage(event) {

    event.preventDefault();

    showToast("Thank you! Your message has been sent.");

    event.target.reset();
}

/* MOBILE MENU */
function toggleMenu() {
    document.getElementById("mobileMenu").classList.toggle("active");
}

document.querySelectorAll("#mobileMenu a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("mobileMenu").classList.remove("active");
    });
});

/* CHECKOUT */
function openCheckout() {

    if (cart.length === 0) {
        showToast("Your cart is empty.");
        return;
    }

    document.getElementById("checkoutModal").classList.add("active");
}

function closeCheckout() {
    document.getElementById("checkoutModal").classList.remove("active");
}

document
    .getElementById("checkoutForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();

        showToast("Thank you! Your order has been placed successfully.");

        cart = [];

        updateCart();

        closeCheckout();

        document.getElementById("cart").classList.remove("active");
        document.getElementById("cart-backdrop").classList.remove("active");

        this.reset();

    });

updateCart();
