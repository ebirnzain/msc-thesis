const {Experiment, Variant} = require("../models");

class VariantBuilder {
    constructor({name, description}) {
        this.name = name;
        this.description = description;
        this.serviceMapping = {
            "frontend": "http://frontend:80",
            "orderService": "http://orderservice:80",
            "cartService": "http://cartservice:80",
            "catalogService": "http://catalogservice:80",
            "paymentService": "http://paymentservice:80",
            "shippingService": "http://shippingservice:80"
        };
    }

    toModel() {
        return new Variant({name: this.name, description: this.description, serviceMapping: this.serviceMapping});
    }

    removeService(serviceName) {
        if (!this.serviceMapping[serviceName]) {
            throw new Error(`Service ${serviceName} does not exist`);
        }
        delete this.serviceMapping[serviceName];
        return this;
    }

    addService(serviceName, serviceUrl) {
        if (this.serviceMapping[serviceName]) {
            throw new Error(`Service ${serviceName} already exists`);
        }
        this.serviceMapping[serviceName] = serviceUrl;
        return this;
    }

    modifyService(serviceName, serviceUrl) {
        if (!this.serviceMapping[serviceName]) {
            throw new Error(`Service ${serviceName} does not exist`);
        }
        this.serviceMapping[serviceName] = serviceUrl;
        return this;
    }
}

const control = new VariantBuilder({name: "Control", description: "No changes"}).toModel();

const experiments = [new Experiment({
    name: "A/B: Add notification service",
    hypothesis: "Adding a notification service will increase user engagement",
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

module.exports = experiments;

