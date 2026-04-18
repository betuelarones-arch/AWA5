/**
 * Middleware global para el manejo de errores
 */
const errorHandler = (err, req, res, next) => {
    console.error(`[Error] ${err.stack}`);

    const statusCode = err.statusCode || 500;
    const message = err.message || "Error interno del servidor";

    res.status(statusCode).json({
        status: "error",
        statusCode,
        message,
        timestamp: new Date().toISOString()
    });
};

module.exports = errorHandler;
