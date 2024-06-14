const express = require("express");
const axios = require("axios");
const router = express.Router();

router.post("/checkout", async function (req, res, next) {
    console.log("checkout");
    console.log(req.cookies);
    console.log(req.body);
    let sessionId = req.cookies["session.id"];
    let result = await axios.get(`http://cartservice:80/${sessionId}`);
    const cart = result.data;
    console.log("cart: ", cart);

    const productIds = cart.items.map(item => item.productId);
    console.log("productIds: ", productIds);
    result = await axios.post("http://catalogservice:80", {productIds: productIds});
    const products = result.data.products;
    console.log("products: ", products);

    let price = 0;
    cart.items.forEach(item => {
        let product = products.find(product => product.id === item.productId);
        price += product.price * item.quantity;
    });
    console.log("price: ", price);

    result = await axios.post("http://paymentservice:80", {price: price, paymentInfo: req.body.paymentInfo});
    console.log("payment status: ", result.data);

    await axios.delete(`http://cartservice:80/${sessionId}`);
    console.log("cart cleared");

    result = await axios.post("http://shippingservice:80", req.body.shippingInfo);
    const shippingInfo = result.data;
    console.log("tracking id: ", result.data);

    let order = {
        id: "1234", items: cart.items, total: price, trackingId: shippingInfo.trackingId
    };

    res.json({order: order});
});

module.exports = router;
