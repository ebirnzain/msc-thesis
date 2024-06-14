const express = require("express");
const axios = require("axios");
const router = express.Router();

router.get("/", async function (req, res, next) {
    resp = await axios.get("http://catalogservice:80");
    console.log(resp.data);
    res.render("index", {title: "Products", products: resp.data.products});
});

router.get("/cart", async function (req, res, next) {
    let resp = await axios.get(`http://cartservice:80/${req.session.id}`);
    // TODO: maybe handle this in cartservice to make things more interesting? -> removing cart service or product service
    let productIds = resp.data.items.map(item => parseInt(item.productId));
    let products = (await axios.post("http://catalogservice:80", {productIds: productIds})).data.products;

    const items = resp.data.items.map(item => {
        let product = products.find(product => product.id === parseInt(item.productId));
        return {
            productId: item.productId,
            quantity: item.quantity,
            price: product ? product.price : 0,
            name: product ? product.name : "Unknown"
        };
    });
    res.render("cart", {title: "Cart", cart: items});
});

router.post("/cart", async function (req, res, next) {
    const item = {
        productId: parseInt(req.body.productId), quantity: parseInt(req.body.quantity)
    };
    await axios.post(`http://cartservice:80/${req.session.id}`, item);
    res.redirect("/");
});

router.post("/cart/empty", async function (req, res, next) {
    let resp = await axios.delete(`http://cartservice:80/${req.session.id}`);
    res.redirect("/cart");
});

router.post("/cart/checkout", async function (req, res, next) {
    let resp = await axios.post("http://orderservice:80/checkout", req.body, {headers: {"Cookie": `session.id=${req.session.id}`}});
    console.log(resp.data);
    res.render("order", {title: "Order", status: resp.data.status, order: resp.data.order});
});

module.exports = router;
