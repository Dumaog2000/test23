let order = JSON.parse(localStorage.getItem("lastOrder"));

if (order) {

    document.getElementById("receiptName").innerText = order.name;
    document.getElementById("receiptAddress").innerText = order.address;
    document.getElementById("receiptNumber").innerText = order.number;

    let itemsList = document.getElementById("receiptItems");
    let total = 0;

    order.items.forEach(item => {
        let subtotal = item.price * item.qty;
        total += subtotal;

        itemsList.innerHTML += `
            <li>${item.qty} x ${item.name} - ₱${subtotal}</li>
        `;
    });

    document.getElementById("receiptTotal").innerText = "₱" + total;
    document.getElementById("receiptTotalNote").innerText = "₱" + total;
}

/* 🔥 BACK TO HOME */
function goHome() {
    localStorage.removeItem("cart"); // optional clear cart
    window.location.href = "home.html";
}