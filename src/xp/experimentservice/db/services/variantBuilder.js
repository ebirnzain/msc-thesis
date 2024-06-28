const {Variant} = require("../models/variant");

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
        this.delta = {};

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
}