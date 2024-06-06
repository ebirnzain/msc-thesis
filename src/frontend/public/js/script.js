function placeOrder() {
    const order = {
        customer: {
            name: 'John Doe',
            email: ''
        }
    };

    console.log(order);

    fetch('/checkout', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(order)
    })
}