const express = require("express")
const {upload,handleMulterError} = require("../middleware/upload.middleware")
const router = express.Router()

const { createProduct,
    getProductData,
    updateProduct,
    getProductByCategory,
    getAllProducts,
    deleteProduct } = require("../controller/product.controller")

router.post('/create',
    upload.array("images",5),
    handleMulterError,
    createProduct)

router.get('/all-products',getAllProducts)
router.get('/category-products',getProductByCategory)
router.get('/:slug',getProductData)

router.put('/:id',
    upload.array("images",5),
    handleMulterError,
    updateProduct
)

router.delete('/delete/:id',deleteProduct)

module.exports = router