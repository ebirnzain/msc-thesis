var express = require("express");
var router = express.Router();

const products = [{
    id: 1, name: "product1", price: 100
}, {
    id: 2, name: "product2", price: 200
}, {
    id: 3, name: "product3", price: 300
}];

router.post("/", function (req, res, next) {
    const ids = req.body.productIds.map(id => parseInt(id));
    const prods = products.filter(product => ids.includes(product.id));
    res.json({products: prods});
});

router.get("/", function (req, res, next) {
    res.json({products: products});
});

module.exports = router;
