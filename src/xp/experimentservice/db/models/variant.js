const mongoose = require("mongoose");

const variantSchema = new mongoose.Schema({
    name: String,
    description: String,
    experimentId: String,
    serviceMapping: {
        type: Map,
        of: String
    },
    delta: {
        type: Map,
        of: String
    }
});

const Variant = mongoose.model("Variant", variantSchema);

module.exports = {
    variantSchema,
    Variant
}