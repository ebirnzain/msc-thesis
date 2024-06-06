const express = require('express');
const axios = require('axios');
const router = express.Router();

function checkout() {
    console.log('checkout');
}

router.get('/', function (req, res, next) {
    res.render('index', {title: 'Express', checkout: checkout});
});

router.post('/checkout', async function (req, res, next) {
    let resp = await axios.post('http://orderservice:80/checkout', req.body);
    console.log(resp.data);
    res.json({status: 'ok'});
});

module.exports = router;
