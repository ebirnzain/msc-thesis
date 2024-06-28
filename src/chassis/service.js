const createError = require("http-errors");
const express = require("express");
const logger = require("morgan");

class Service {
    constructor() {
        this.app = express();
        this.app.use(logger("dev"));
    }

    withViews(viewsPath, viewEngine) {
        this.app.set("views", viewsPath);
        this.app.set("view engine", viewEngine);
        return this;
    }

    withBodyParser() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({extended: true}));
        return this;
    }

    withCookieSession() {
        const cookieSession = require("cookie-session");
        this.app.use(cookieSession({name: "session", keys: ["key1", "key2"]}));
        return this;
    }

    use(middleware, path) {
        if (path) {
            this.app.use(path, middleware);
            return this;
        }
        this.app.use(middleware);
        return this;
    }

    withErrorHandler(template) {
        this.app.use(function (req, res, next) {
            next(createError(404));
        });

        this.app.use(function (err, req, res, next) {
            res.locals.message = err.message;
            res.locals.error = req.app.get("env") === "development" ? err : {};
            res.status(err.status || 500);

            if (template) {
                return res.render(template);
            }
            res.json({error: req.app.get("env") === "development" ? err : {}});
        });

        return this;
    }

    build() {
        return this.app;
    }

}

module.exports = Service;
