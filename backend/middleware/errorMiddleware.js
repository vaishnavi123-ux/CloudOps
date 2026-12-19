
const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    // Duplicate database entry
    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Email already registered"
        });
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Database validation failed"
        });
    }

    // Invalid JSON
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request"
        });
    }

    if (err.type === "entity.too.large") {
        return res.status(413).json({
            success: false,
            message: "Request body too large"
        });
    }

    console.error(err.name);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};

module.exports = errorHandler;
