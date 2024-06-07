const express = require('express');
const axios = require("axios");
const router = express.Router();

router.post('/checkout', async function (req, res, next) {
    console.log(req.body);

    let result = await axios.get('http://cartservice:80');
    const cart = result.data;
    console.log("cart: ", cart);

    const productIds = cart.items.map(item => item.productId);
    console.log("productIds: ", productIds);
    result = await axios.post('http://catalogservice:80', {productIds: productIds});
    const products = result.data.products;
    console.log("products: ", products);

    const price = products.reduce((acc, product) => acc + product.price, 0);
    console.log("price: ", price);

    result = await axios.post('http://paymentservice:80', {price: price, creditCardInfo: req.body.creditCardInfo});
    console.log("payment status: ", result.data);

    await axios.delete('http://cartservice:80');
    console.log('cart cleared');

    result = await axios.post('http://shippingservice:80', req.body.shippingInfo);
    console.log("shipping status: ", result.data);

    res.json({status: 'ok'});
});

module.exports = router;
