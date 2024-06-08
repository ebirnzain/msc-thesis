var express = require('express');
var router = express.Router();

const products = [
    {
        id: 1,
        name: 'product1',
        price: 100
    },
    {
        id: 2,
        name: 'product2',
        price: 200
    },
    {
        id: 3,
        name: 'product3',
        price: 300
    }
];
router.post('/', function (req, res, next) {
    console.log(req.body);
    res.json({products: products.filter(product => req.body.productIds.includes(product.id))});
});

router.get('/', function (req, res, next) {
    res.json({products: products});
});

module.exports = router;
