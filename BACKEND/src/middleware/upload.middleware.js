const multer = require("multer")


const storage = multer.memoryStorage()

const upload = multer({

    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB per image
    fileFilter: (req, file, cb) => {

        if (file.mimetype.startsWith("image/")) {
            cb(null, true)
        } else {
            cb(new Error("only image files allowed"), false)
        }

    }
})

const handleMulterError = (err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({
                success: false,
                message: "Each image  must be less than 5MB"
            })
        }
        if (err.code === "LIMIT_FILE_COUNT") {
            return res.status(400).json(
                {
                    message: "Max 5 images allowed"
                }
            )
        }
    }

    if (err.message === "only image files allowed") {
        return res.status(400).json({
            success: false,
            message: "Only image files are allowed"
        })
    }

    if (err) {
        return res.status(400).json({
            message: err.message
        })
    }
    next()
}



module.exports = { upload, handleMulterError }