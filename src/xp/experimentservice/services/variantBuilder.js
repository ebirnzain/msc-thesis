const {Variant} = require("../db/models/variant");

class VariantBuilder {
    constructor({name, description, serviceMapping}) {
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

        this.delta = {};

        if (serviceMapping) {
            this.computeDelta(serviceMapping);
            this.serviceMapping = serviceMapping;
        }
    }

    computeDelta(serviceMapping) {
        for (const key in serviceMapping) {
            if (!this.serviceMapping[key]) {
                this.delta[key] = "added";
            } else if (this.serviceMapping[key] !== serviceMapping[key]) {
                this.delta[key] = "modified";
            }
        }
        for (const key in this.serviceMapping) {
            if (!serviceMapping[key]) {
                this.delta[key] = "removed";
            }
        }
    }

    toModel() {
        console.log("Creating variant: ", this.name, this.delta);
        return new Variant({
            name: this.name,
            description: this.description,
            serviceMapping: this.serviceMapping,
            delta: this.delta
        });
    }

    removeService(serviceName) {
        if (!this.serviceMapping[serviceName]) {
            throw new Error(`Service ${serviceName} does not exist`);
        }
        delete this.serviceMapping[serviceName];
        this.delta[serviceName] = "removed";
        return this;
    }

    addService(serviceName, serviceUrl) {
        if (this.serviceMapping[serviceName]) {
            throw new Error(`Service ${serviceName} already exists`);
        }
        this.serviceMapping[serviceName] = serviceUrl;
        this.delta[serviceName] = "added";
        return this;
    }

    modifyService(serviceName, serviceUrl) {
        if (!this.serviceMapping[serviceName]) {
            throw new Error(`Service ${serviceName} does not exist`);
        }
        this.serviceMapping[serviceName] = serviceUrl;
        this.delta[serviceName] = "modified";
        return this;
    }
}

module.exports = {
    VariantBuilder
};