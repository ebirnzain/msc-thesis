const Service = require("./service");
const express = require("express");
const path = require("path");
const router = require("./routes/templates");
const api = require("./routes/api");

const service = new Service()
    .withViews(path.join(__dirname, "views"), "pug")
    .withBodyParser()
    .use(express.static(path.join(__dirname, "public")))
    .use(router, '/')
    .use(api, '/api')
    .withErrorHandler("error");


module.exports = service.build();
