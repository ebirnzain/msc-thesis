const mongoose = require("mongoose");

const variantSchema = new mongoose.Schema({
    name: String,
    description: String,
    experimentId: String,
    serviceMapping: {
        type: Map,
        of: String
    }
});

const experimentSchema = new mongoose.Schema({
    name: String,
    hypothesis: String,
    variants: [variantSchema]
});