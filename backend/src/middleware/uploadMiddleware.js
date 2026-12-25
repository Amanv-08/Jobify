import multer from 'multer';

const storage = multer.memoryStorage();

/* Validate uploaded file type */
const fileFilter = (req, file, cb) => {

    if (file.mimetype === 'application/pdf') {
        cb(null, true);
    } else {
        const error = new Error('Only PDF files are allowed');
        error.statusCode = 400;
        cb(error, false);
    }

};

/* Configure Multer */
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5 MB limit
    },
});

export default upload;