var express = require("express");
var router = express.Router();

const cartPerUser = {};

router.get("/:id", function (req, res, next) {
    const id = req.params.id;
    res.json({items: cartPerUser[id] || []});
});

router.post("/:id", function (req, res, next) {
    const id = req.params.id;
    const item = {
        productId: parseInt(req.body.productId), quantity: parseInt(req.body.quantity)
    };
    if (!cartPerUser[id]) {
        cartPerUser[id] = [];
    }
    let prod = cartPerUser[id].find(prod => prod.productId === item.productId);
    if (prod) {
        prod.quantity += item.quantity;
    } else {
        cartPerUser[id].push(item);
    }

    res.json({status: "ok"});
});

router.delete("/:id", function (req, res, next) {
    const id = req.params.id;
    delete cartPerUser[id];
    res.json({status: "ok"});
});

module.exports = router;
