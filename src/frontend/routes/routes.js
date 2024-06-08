const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/', async function (req, res, next) {
    resp = await axios.get('http://catalogservice:80');
    res.render('index', {title: 'Products', products: resp.data.products});
});

router.get('/cart', async function (req, res, next) {
    let resp = await axios.get('http://cartservice:80');
    console.log(resp.data);
    // TODO: maybe handle this in cartservice to make things more interesting? -> removing cart service or product service
    let productIds = resp.data.items.map(item => item.productId);
    console.log(productIds);
    let products = [];
    if (productIds.length > 0) {
        let resp2 = await axios.post('http://catalogservice:80', {productIds: productIds});
        console.log(resp2.data);
        products = resp2.data.products;
    }

    const items = resp.data.items.map(item => {
        let product = products.find(product => product.id === item.productId);
        return {
            productId: item.productId,
            quantity: item.quantity,
            price: product ? product.price : 0,
            name: product ? product.name : 'Unknown'
        };
    });
    console.log(items);
    res.render('cart', {title: 'Cart', cart: items});
});

router.post("cart/empty", async function (req, res, next) {
    let resp = await axios.delete('http://cartservice:80');
    console.log(resp.data);
    res.json({status: 'ok'});
});


router.post('/cart', async function (req, res, next) {
    let resp = await axios.post('http://cartservice:80', req.body);
    console.log(resp.data);
    res.json({status: 'ok'});
});

router.post('/checkout', async function (req, res, next) {
    let resp = await axios.post('http://orderservice:80/checkout', req.body);
    console.log(resp.data);
    res.json({status: 'ok'});
});

module.exports = router;
