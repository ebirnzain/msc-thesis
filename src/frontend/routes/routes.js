const express = require('express');
const axios = require('axios');
const router = express.Router();

function checkout() {
    console.log('checkout');
}

router.get('/', function (req, res, next) {
    res.render('index', {title: 'Express', checkout: checkout});
});

router.post('/checkout', function (req, res, next) {
    let resp = axios.post('http://orderservice:80/checkout', req.body);
    res.json({status: 'ok'});
});

module.exports = router;
