const {Experiment} = require("../models/experiment");
const {VariantBuilder} = require("../services/variantBuilder");

const control = new VariantBuilder({name: "Control", description: "No changes"}).toModel();

const experiments = [new Experiment({
    name: "A/B: Add notification service",
    hypothesis: "Sending users notifications ",
    variants: [control, new VariantBuilder({
        name: "Treatment", description: "Add notifications to frontend and orderservice"
    })
        .addService("notificationService", "http://notificationservice:80")
        .modifyService("orderService", "http://orderservice_1:80")]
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

