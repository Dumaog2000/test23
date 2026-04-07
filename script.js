// ================= REGISTER FUNCTION =================
function register() {
    let fullname = document.getElementById("fullName").value;
    let email = document.getElementById("email").value;
    let username = document.getElementById("regUsername").value;
    let password = document.getElementById("regPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (!fullname || !email || !username || !password || !confirmPassword) {
        document.getElementById("registerMessage").innerText = "Please fill all fields!";
        return;
    }

    if (password !== confirmPassword) {
        document.getElementById("registerMessage").innerText = "Passwords do not match!";
        return;
    }

    let userData = {
        fullname: fullname,
        email: email,
        password: password
    };

    localStorage.setItem(username, JSON.stringify(userData));

    document.getElementById("registerMessage").innerText = "Account created successfully!";
}

// ================= LOGIN FUNCTION =================
function login() {
    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    let storedData = localStorage.getItem(username);

    if (storedData === null) {
        document.getElementById("loginMessage").innerText = "User not found!";
        return;
    }

    let user = JSON.parse(storedData);

    if (user.password === password) {
        localStorage.setItem("loggedInUser", username);
        window.location.href = "home.html";
    } else {
        document.getElementById("loginMessage").innerText = "Incorrect password!";
    }
}

// ================= SHOW USER + WAVE =================
function showUser() {
    let loggedUser = localStorage.getItem("loggedInUser");

    if (loggedUser) {
        let nameSpan = document.getElementById("username");
        let wave = document.querySelector(".wave");

        if (nameSpan) {
            nameSpan.innerText = loggedUser;
        }

        // 🔥 trigger animation again (para mo wave)
        if (wave) {
            wave.style.animation = "none";
            wave.offsetHeight; // reflow
            wave.style.animation = "waveHand 1s ease";
        }
    }
}

// ================= TOGGLE PASSWORD =================
function togglePassword(fieldId, icon) {
    let input = document.getElementById(fieldId);

    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    } else {
        input.type = "password";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    }
}
// ================= ADD TO CART =================
function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let item = {
        name: name,
        price: price,
        qty: 1
    };

    // check if item already exists
    let existing = cart.find(i => i.name === name);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push(item);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

   showToast(name + " added to cart ✓");
}
// ================= DISPLAY CART =================
function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let container = document.getElementById("cartItems");
    let total = 0;

    container.innerHTML = "";

    cart.forEach((item, index) => {
        let subtotal = item.price * item.qty;
        total += subtotal;

        container.innerHTML += `
        <div class="cart-row">
            <div>${item.name}</div>

            <div class="qty-box">
                <button onclick="decreaseQty(${index})">-</button>
                <span>${item.qty}</span>
                <button onclick="increaseQty(${index})">+</button>
            </div>

            <div>₱${item.price}</div>
            <div>₱${subtotal}</div>

            <div>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        </div>
        `;
    });

    document.getElementById("totalPrice").innerText = "TOTAL: ₱" + total;
}
function increaseQty(index) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart[index].qty++;
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function decreaseQty(index) {
    let cart = JSON.parse(localStorage.getItem("cart"));

    if (cart[index].qty > 1) {
        cart[index].qty--;
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// ================= CLEAR CART =================
function clearCart() {
    localStorage.removeItem("cart");
    displayCart();
}
// ================= LOGOUT =================
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}
// ================= LOAD USER INFO =================
function loadUserInfo() {
    let username = localStorage.getItem("loggedInUser");

    if (username) {
        let data = JSON.parse(localStorage.getItem(username));

        if (data) {
            document.getElementById("custName").value = data.fullname;
        }
    }
}

// ================= PLACE ORDER =================
function placeOrder() {
    let name = document.getElementById("custName").value;
    let street = document.getElementById("custStreet").value;
    let brgy = document.getElementById("custBrgy").value;
    let city = document.getElementById("custCity").value;
    let number = document.getElementById("custNumber").value;

    if (!name || !street || !brgy || !city || !number) {
        alert("Please fill all fields!");
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    let fullAddress = street + ", " + brgy + ", " + city;

    let order = {
        name: name,
        address: fullAddress,
        number: number,
        items: cart
    };

    localStorage.setItem("lastOrder", JSON.stringify(order));
    localStorage.removeItem("cart");

    window.location.href = "receipt.html";
}
// ================= LOAD RECEIPT =================
function loadReceipt() {
    let order = JSON.parse(localStorage.getItem("lastOrder"));

    if (!order) return;

    let total = 0;

    document.getElementById("receiptName").innerText =
        "Thank You, " + order.name + "!";

    document.getElementById("receiptAddress").innerText =
        "We will deliver your order to: " + order.address;

    let itemsDiv = document.getElementById("receiptItems");

    order.items.forEach(item => {
        let subtotal = item.price * item.qty;
        total += subtotal;

        itemsDiv.innerHTML += `
            <p>${item.qty} x ${item.name} - ₱${subtotal}</p>
        `;
    });

    document.getElementById("receiptTotal").innerText =
        "Total: ₱" + total;

    //  NEW FEATURE 
    document.querySelector(".ready-text").innerText =
        "Please prepare the amount of ₱" + total + " upon delivery.";
}
function showToast(message) {
    let toast = document.getElementById("toast");

    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}