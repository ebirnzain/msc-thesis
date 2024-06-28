const {Experiment} = require("../models/experiment");
const {VariantBuilder} = require("../../services/variantBuilder");

const control = new VariantBuilder({name: "Control", description: "No changes"}).toModel();

const experiments = [new Experiment({
    name: "A/B/n: Add notification service",
    hypothesis: "Sending users a notification x days after purchase will make them more likely to return",
    variants: [control, new VariantBuilder({
        name: "Treatment 1", description: "Send notification a day after purchase",
    })
        .addService("notificationService", "http://notificationservice_e1:80")
        .modifyService("orderService", "http://orderservice_e1:80")]
}), new Experiment({
    name: "A/B: Remove basket service",
    hypothesis: "Removing the basket service will simplify the architecture",
    variants: [control, new VariantBuilder({name: "Treatment", description: "Handle basket logic in frontend"})
        .removeService("cartService")
        .modifyService("orderService", "http://orderservice_2:80")
        .modifyService("frontend", "http://frontend_1:80")]
})];

module.exports = {
    experiments,
    control
}

