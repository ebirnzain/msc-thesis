const express = require("express");
const router = express.Router();

const dbClient = require("./db/db");
router.post("/",  async function (req, res, next) {
    const ids = req.body.productIds.map(id => parseInt(id));
    const products = await dbClient.getProducts(ids);
    console.log("Products: ", products);
    res.json(products);
});

router.get("/", async function (req, res, next) {
    const products = await dbClient.getProducts();
    console.log("Products: ", products);
    res.json(products);
});

module.exports = router;
