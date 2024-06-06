const express = require('express');
const axios = require("axios");
const router = express.Router();

router.post('/checkout', function (req, res, next) {
    console.log(req.body);

    cart = axios.get('http://cartservice:80');
    console.log(cart);

    res.json({status: 'ok'});
});

module.exports = router;
