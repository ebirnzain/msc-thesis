const express = require("express");
const router = express.Router();
const store = require("./db/db");

router.get("/:id", async function (req, res, next) {
    const id = req.params.id;
    const cart = await store.get(id);
    res.json({items: JSON.parse(cart) || []});
});

router.post("/:id", async function (req, res, next) {
    const id = req.params.id;
    const item = {
        productId: parseInt(req.body.productId), quantity: parseInt(req.body.quantity)
    };

    const cart = await store.get(id);
    let items = JSON.parse(cart) || [];
    let prod = items.find(prod => prod.productId === item.productId);
    if (prod) {
        prod.quantity += item.quantity;
    } else {
        items.push(item);
    }
    await store.set(id, JSON.stringify(items));
    res.sendStatus(201);
});

router.delete("/:id", async function (req, res, next) {
    const id = req.params.id;
    await store.del(id);
    res.sendStatus(204);
});

module.exports = router;
