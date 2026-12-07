/* =====================================
   NUDGEUNITLK - JAVASCRIPT
===================================== */

// PRODUCT DATABASE

const PRODUCTS = {

    savings: {
        id: "savings",
        name: "Smart Savings Nudge Kit",
        price: 2500
    },

    customer: {
        id: "customer",
        name: "Customer Behaviour Nudge Kit",
        price: 3500
    },

    audit: {
        id: "audit",
        name: "Behavioural Audit Canvas",
        price: 1900
    },

    manager: {
        id: "manager",
        name: "Behavioural Insights for Managers",
        price: 2900
    }

};


// SHOPPING CART

let cart = [];


// CURRENCY FORMAT

function currency(amount) {

    return "LKR " + amount.toLocaleString("en-LK");

}


// ADD PRODUCT TO CART

function addToCart(productID) {

    const product = PRODUCTS[productID];

    if (!product) return;

    const existing = cart.find(
        item => item.id === productID
    );

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    showToast(product.name + " added to cart!");

}


// UPDATE SHOPPING CART

function updateCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const cartTotal =
        document.getElementById("cartTotal");


    let total = 0;

    let quantity = 0;


    cartItems.innerHTML = "";


    cart.forEach((item, index) => {

        let subtotal =
            item.price * item.quantity;

        total += subtotal;

        quantity += item.quantity;


        cartItems.innerHTML += `

            <div class="cart-row">

                <div>

                    <strong>${item.name}</strong>

                    <br>

                    ${currency(item.price)}

                    × ${item.quantity}

                    <br>

                    Subtotal: ${currency(subtotal)}

                </div>

                <div>

                    <button onclick="changeQuantity(${index}, -1)">
                        -
                    </button>

                    <button onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                    <button onclick="removeProduct(${index})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });


    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

    }


    cartCount.textContent = quantity;

    cartTotal.textContent =
        "Total: " + currency(total);

}


// CHANGE PRODUCT QUANTITY

function changeQuantity(index, change) {

    cart[index].quantity += change;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    updateCart();

}


// REMOVE PRODUCT

function removeProduct(index) {

    cart.splice(index, 1);

    updateCart();

    showToast("Product removed from cart.");

}


// OPEN SHOPPING CART

document.getElementById("openCart")
    .addEventListener("click", function() {

        document.getElementById("cartOverlay")
            .classList.add("open");

    });


// CLOSE SHOPPING CART

document.getElementById("closeCart")
    .addEventListener("click", function() {

        document.getElementById("cartOverlay")
            .classList.remove("open");

    });


// CLOSE CART BY CLICKING OUTSIDE

document.getElementById("cartOverlay")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            this.classList.remove("open");

        }

    });


// ADD TO CART BUTTONS

document.querySelectorAll("[data-add]")
    .forEach(button => {

        button.addEventListener("click", function() {

            addToCart(this.dataset.add);

        });

    });


// DEMONSTRATION CHECKOUT

document.getElementById("checkoutButton")
    .addEventListener("click", function() {

        if (cart.length === 0) {

            alert("Your shopping cart is empty!");

            return;

        }


        let total = cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );


        let orderSummary = cart.map(
            item =>
                item.name + " x " + item.quantity
        ).join("\n");


        alert(

            "NUDGEUNITLK - DEMO CHECKOUT\n\n" +

            orderSummary +

            "\n\nTotal: " + currency(total) +

            "\n\nThis is a demonstration only." +

            "\nNo payment has been collected."

        );


        cart = [];

        updateCart();

        document.getElementById("cartOverlay")
            .classList.remove("open");

    });


// PRODUCT SEARCH

const searchInput =
    document.getElementById("productSearch");


function filterProducts() {

    const searchText =
        searchInput.value.toLowerCase().trim();


    const selectedFilter =
        document.querySelector(".filter.active")
            .dataset.filter;


    document.querySelectorAll(".product-card")
        .forEach(card => {

            const name =
                card.dataset.name.toLowerCase();

            const category =
                card.dataset.category;


            const matchesSearch =
                name.includes(searchText);

            const matchesCategory =
                selectedFilter === "all" ||
                category === selectedFilter;


            if (matchesSearch && matchesCategory) {

                card.style.display = "";

            } else {

                card.style.display = "none";

            }

        });

}


searchInput.addEventListener(
    "input",
    filterProducts
);


// PRODUCT CATEGORY FILTERS

document.querySelectorAll(".filter")
    .forEach(button => {

        button.addEventListener("click", function() {

            document.querySelectorAll(".filter")
                .forEach(item => {

                    item.classList.remove("active");

                });


            this.classList.add("active");

            filterProducts();

        });

    });


// MOBILE NAVIGATION

const menuToggle =
    document.getElementById("menuToggle");

const mainNav =
    document.getElementById("mainNav");


menuToggle.addEventListener("click", function() {

    mainNav.classList.toggle("open");

    this.textContent =
        mainNav.classList.contains("open")
            ? "×"
            : "☰";

});


mainNav.querySelectorAll("a")
    .forEach(link => {

        link.addEventListener("click", function() {

            mainNav.classList.remove("open");

            menuToggle.textContent = "☰";

        });

    });


// CONTACT FORM

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const formData =
            new FormData(this);


        const name =
            formData.get("name");

        const email =
            formData.get("email");

        const type =
            formData.get("type");

        const message =
            formData.get("message");


        const subject =
            encodeURIComponent(
                "NudgeUnitLK enquiry from " + name
            );


        const body =
            encodeURIComponent(

                "Name: " + name +

                "\nEmail: " + email +

                "\nEnquiry type: " + type +

                "\n\nMessage:\n" + message

            );


        window.location.href =

            "mailto:hello@nudgeunitlk.com" +

            "?subject=" + subject +

            "&body=" + body;


        showToast(
            "Your email application should open."
        );

    });


// NOTIFICATION MESSAGE

function showToast(message) {

    const toast =
        document.getElementById("toast");


    toast.textContent = message;

    toast.classList.add("show");


    setTimeout(function() {

        toast.classList.remove("show");

    }, 2500);

}


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// INITIAL CART DISPLAY

updateCart();
