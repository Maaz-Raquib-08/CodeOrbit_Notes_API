function errorHandler(err, req, res, next) {
    console.error("API Error:", err.message);

    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body."
        });
    }

    return res.status(500).json({
        success: false,
        message: "Internal server error."
    });
}

module.exports = errorHandler;
