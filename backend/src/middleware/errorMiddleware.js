import mongoose from 'mongoose';
import multer from 'multer';

const errorMiddleware = (err, req, res, next) => {

    console.error(err);

    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    /* Handle Mongoose validation errors */
    if (err instanceof mongoose.Error.ValidationError) {
        statusCode = 400;
        message = err.message;
    }

    /* Handle invalid MongoDB ObjectId */
    else if (err instanceof mongoose.Error.CastError) {
        statusCode = 400;
        message = 'Invalid ID format';
    }

    /* Handle duplicate MongoDB records */
    else if (err.code === 11000) {
        statusCode = 409;
        message = 'Duplicate record already exists';
    }

    /* Handle Multer file upload errors */
    else if (err instanceof multer.MulterError) {
        statusCode = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
        message = err.code === 'LIMIT_FILE_SIZE'
            ? 'File size is too large'
            : err.message;
    }

    /* Hide internal server error details */
    if (statusCode === 500) {
        message = 'Internal Server Error';
    }

    return res.status(statusCode).json({
        success: false,
        message,
    });
};

export default errorMiddleware;