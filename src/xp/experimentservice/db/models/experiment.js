const mongoose = require("mongoose");
const {variantSchema} = require("./variant");

const experimentSchema = new mongoose.Schema({
    name: String,
    hypothesis: String,
    variants: [variantSchema],
    deployed: {
        type: Boolean,
        default: false
    },
    startTime: Date,
    endTime: Date
});

const Experiment = mongoose.model("Experiment", experimentSchema);

module.exports = {
    Experiment,
}