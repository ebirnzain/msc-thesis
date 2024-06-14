function placeOrder() {
    const order = {
        customer: {
            name: "John Doe",
            email: ""
        },
        creditCardInfo: {
            number: "1234567890123456",
            expirationDate: "01/23",
            cvv: "123"
        },
        address: {
            street: "123 Main St",
            city: "Springfield",
            state: "IL",
            zip: "62701"
        }
    };

    console.log(order);

    fetch("cart/checkout", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(order)
    });
}

window.addEventListener("load", function () {
    document.querySelector(".navbar-toggler").addEventListener("click", function () {
        document.querySelector(".navbar-collapse").classList.toggle("show");
    });
});



