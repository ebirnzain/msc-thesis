const express = require('express');
const axios = require('axios');
const router = express.Router();


router.get('/', async function (req, res, next) {
    resp = await axios.get('http://catalogservice:80')
    res.render('index', {title: 'Products', products: resp.data.products});
});

router.get('/cart', async function (req, res, next) {
    let resp = await axios.get('http://cartservice:80', {headers: req.headers});
    // TODO: maybe handle this in cartservice to make things more interesting? -> removing cart service or product service
    console.log(resp.data);
    let productIds = resp.data.items.map(item => parseInt(item.productId));
    let products = (await axios.post('http://catalogservice:80', {productIds: productIds}, {headers: req.headers})).data.products;

    const items = resp.data.items.map(item => {
        let product = products.find(product => product.id === parseInt(item.productId));
        return {
            productId: item.productId,
            quantity: item.quantity,
            price: product ? product.price : 0,
            name: product ? product.name : 'Unknown'
        };
    });
    res.render('cart', {title: 'Cart', cart: items});
});

router.post('/cart', async function (req, res, next) {
    const item = {
        productId: parseInt(req.body.productId), quantity: parseInt(req.body.quantity)
    }
    await axios.post('http://cartservice:80', item, {headers: req.headers});
    res.redirect('/');
});

router.post("/cart/empty", async function (req, res, next) {
    let resp = await axios.delete('http://cartservice:80', {headers: req.headers});
    res.redirect('/cart');
});


router.post('/cart/checkout', async function (req, res, next) {
    let resp = await axios.post('http://orderservice:80/checkout', req.body, {headers: req.headers});
    res.redirect('/cart');
});

module.exports = router;
