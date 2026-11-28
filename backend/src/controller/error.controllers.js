import CustomError from "../utils/customError.js"


const errorHandler = (error, req, res, next) => {
    const statusCode = error.statusCode || 500;
    const isDevelopment = process.env.NODE_ENV === 'development';

    res.status(statusCode).json({
        status: statusCode >= 500 ? 'error' : 'fail',
        message: isDevelopment || error.isOperational
            ? error.message
            : 'Something went wrong. Please try again later.',
        ...(isDevelopment && { stack: error.stack }),
    });
};

export default errorHandler