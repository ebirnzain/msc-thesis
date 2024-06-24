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

const Experiment = mongoose.model("Experiment", experimentSchema);
const Variant = mongoose.model("Variant", variantSchema);

module.exports = {
    Experiment,
    Variant
}