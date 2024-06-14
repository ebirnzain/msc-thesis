const express = require("express");
const {createClient} = require("redis");
const router = express.Router();

const redis = createClient({url: "redis://db_cartservice:6379"});

redis.connect().then(() => {
    console.log("Connected to Redis");
}).catch(err => {
    console.log(err);
});

router.get("/:id", async function (req, res, next) {
    const id = req.params.id;
    const cart = await redis.get(id);
    res.json({items: JSON.parse(cart) || []});
});

router.post("/:id", async function (req, res, next) {
    const id = req.params.id;
    const item = {
        productId: parseInt(req.body.productId), quantity: parseInt(req.body.quantity)
    };

    const cart = await redis.get(id);
    let items = JSON.parse(cart) || [];
    let prod = items.find(prod => prod.productId === item.productId);
    if (prod) {
        prod.quantity += item.quantity;
    } else {
        items.push(item);
    }
    await redis.set(id, JSON.stringify(items));
    res.sendStatus(201);
});

router.delete("/:id", async function (req, res, next) {
    const id = req.params.id;
    await redis.del(id);
    res.sendStatus(204);
});

module.exports = router;
