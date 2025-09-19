const BaseError = require("../error/baseError");

module.exports = function (err, req, res, next) {
    if (err instanceof BaseError) {
        return res.status(err.status).json({ message: err.message });
    }

    if (err.name === "ValidationError") {
        const errorDetails = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({ message: "Validation error", errors: errorDetails });
    }

    if (err.name === "CastError") {
        return res.status(400).json({ message: "Invalid ID format" });
    }

    if (err.name === "JsonWebTokenError") {
        return res.status(401).json({ message: "Invalid token" });
    }

    if (err.name === "Error") {
        return res.status(400).json({ message: err.message });
    }

    console.error("Unexpected error:", err);
    return res.status(500).json({ message: "Internal Server Error" });
};
