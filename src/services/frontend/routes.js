const express = require("express");
const router = express.Router();
const axios = require("axios");

router.get("/", async function (req, res, next) {
    let products = (await axios.get(req.session.assignment.configuration.catalogService)).data;
    res.render("index", {title: "Catalog", products: products});
});

router.get("/cart", async function (req, res, next) {
    console.log("Getting cart")
    let resp = await axios.get(`${req.session.assignment.configuration.cartService}/${req.session.id}`);
    console.log("Cart: ", resp.data);

    let productIds = resp.data.items.map(item => parseInt(item.productId));
    let products = (await axios.post(req.session.assignment.configuration.catalogService, {productIds: productIds})).data;
    console.log("Products: ", products);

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
    await axios.post(`${req.session.assignment.configuration.cartService}/${req.session.id}`, item);
    res.redirect("/");
});

router.post("/cart/empty", async function (req, res, next) {
    await axios.delete(`${req.session.assignment.configuration.cartService}/${req.session.id}`);
    res.redirect("/cart");
});

router.post("/cart/checkout", async function (req, res, next) {
    console.log("Checking out cart", req.session);
    let resp = await axios.post(`${req.session.assignment.configuration.orderService}/checkout`, req.body, {headers: req.headers});
    res.render("order", {title: "Order", status: resp.data.status, order: resp.data.order});
});


module.exports = router;
