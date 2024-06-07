var express = require('express');
var router = express.Router();

const items = [
    {
        productId: 1,
        quantity: 1
    },
    {
        productId: 2,
        quantity: 2
    }
];

router.post('/', function (req, res, next) {
    console.log(req.body);
    res.json({status: 'ok'});
});

router.get('/', function (req, res, next) {
    res.json({items: items});
});

router.delete('/', function (req, res, next) {
    console.log(req.body);
    res.json({status: 'ok'});
});

module.exports = router;
