const express = require("express");
const axios = require("axios");
const router = express.Router();

router.post("/checkout", async function (req, res, next) {
    console.log("checkout request: ", req.body);
    let sessionId = req.session.id;
    let cartService = req.session.configuration.cartService;
    let result = await axios.get(`${cartService}/${sessionId}`);
    const cart = result.data;
    console.log("cart: ", cart);

    const productIds = cart.items.map(item => item.productId);
    console.log("productIds: ", productIds);
    let catalogService = req.session.configuration.catalogService;
    let products = (await axios.post(catalogService, {productIds: productIds})).data;
    console.log("products: ", products);

    let price = 0;
    cart.items.forEach(item => {
        let product = products.find(product => product.id === item.productId);
        price += product.price * item.quantity;
    });
    console.log("price: ", price);

    let paymentService = req.session.configuration.paymentService;
    console.log("config: ", req.session.configuration);
    result = await axios.post(paymentService, {price: price, paymentInfo: req.body.paymentInfo});
    console.log("payment status: ", result.data);

    await axios.delete(`${cartService}/${sessionId}`);
    console.log("cart cleared");

    let shippingService = req.session.configuration.shippingService;
    result = await axios.post(shippingService, req.body.shippingInfo);
    const shippingInfo = result.data;
    console.log("tracking id: ", result.data);

    let order = {
        id: "1234", items: cart.items, total: price, trackingId: shippingInfo.trackingId
    };

    res.json({order: order});
});

module.exports = router;
