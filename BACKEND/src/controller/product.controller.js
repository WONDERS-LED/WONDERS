const Product = require("../schemas/productSchema")
const ProductService = require("../services/product.service")
const { uploadMultipleImages } = require("../services/imageUpload.service")
const generateUniqueSlug = require("../utils/uniqueSlug")


const getProductData = async function (req, res) {

    try {

        const { slug } = req.params

        if(!slug){
            throw new Error("Slug is required")
        }

        const productData = await ProductService.getProductBySlug(slug)

        if (!productData) {
            return res.status(409).json({
                message: "Product not found by slug",
                success: false
            })
        }

        const relatedProducts = await ProductService.getRelatedProducts(productData._id)

        if(relatedProducts === undefined){
            return res.status(400).json({
                message : "Related Products is undefined",
                success : false
            })
        }

        return res.status(200).json({
            message: "Product Fetch by slug",
            success: true,
            product: {
                productData,
                relatedProducts
            }
        })

    } catch (error) {

        console.log(error)
        return res.status(400).json({
            message: error.message,
            success: false
        })

    }
}

const getProductByCategory = async function(req,res){

    try {
        
        const {slug, limit = 8, page = 1 } = req.query
        
        if(!slug){
            return res.status(400).json({
                message : "Category is required",
                success : true
            })
        }

        const pageNumber = parseInt(page)
        const pageSize = parseInt(limit)
        const skip = (pageNumber - 1) * pageSize

        const {
            products, 
            totalPages,
            totalProducts
            } = await ProductService.getProductsByCategory(slug, skip, pageSize)

        const count  = skip + products.length

        return res.status(200).json({
            message : "Products Fetched",
            success : true,
            products : products,
            page : pageNumber,
            limit : pageSize,
            productsCount : count,
            totalPages,
            totalProducts
        })

    } catch (error) {

        console.log("Error in Get Products by Category",error)

        return res.status(400).json({
            message : error.message,
            success : false 
        })
        
    }
}

const getAllProducts = async function(req,res){

    try {
        
        const { limit = 8 , page = 1, search = "" } = req.query

        const pageNumber = parseInt(page)
        const pageSize = parseInt(limit)
        const skip = (pageNumber - 1) * pageSize

        const {products, totalProducts, totalPages} = await ProductService.getAllProducts(pageSize, skip, search)

        
        const count  = skip + products.length
        return res.status(200).json({
            message : "Products Fetched",
            success : true,
            products : products,
            page : pageNumber,
            limit : pageSize,
            productsCount : count,
            totalPages,
            totalProducts
        })

    } catch (error) {
     
        console.log("Error in Get Products by Category",error)

        return res.status(400).json({
            message : error.message,
            success : false 
        })

    }

}

const safeParseJSON = (value) => {
    if (!value) return undefined;

    if (typeof value === "object") return value;

    try {
        return JSON.parse(value);
    } catch (err) {
        throw new Error("Invalid JSON format");
    }
};

const createProduct = async function (req, res) {


    let uploadedImages = []

    try {

        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one product image is required"
            })
        }


        const uniqueSlug = await generateUniqueSlug(req.body.categorySlug)
        if (req.files && req.files.length > 0) {
            uploadedImages = await uploadMultipleImages(req.files, uniqueSlug)
        }

        let specs = undefined;

        const parsedSpecs = safeParseJSON(req.body.specs);

        if (parsedSpecs && typeof parsedSpecs === "object") {
            const normalizedSpecs = {};

            for (const key in parsedSpecs) {
                normalizedSpecs[key.toLowerCase().trim()] = parsedSpecs[key];
            }

            specs = normalizedSpecs;
        }

        // 🟢 PRODUCT LINKS PARSING (SAFE)
        let productLinks = undefined;

        const parsedLinks = safeParseJSON(req.body.productLinks);

        if (parsedLinks && typeof parsedLinks === "object") {
            const normalizedLinks = {};

            for (const key in parsedLinks) {
                const value = parsedLinks[key];

                if (value) { // ignore empty string
                    normalizedLinks[key.toLowerCase().trim()] = value;
                }
            }

            productLinks = normalizedLinks;
        }

        const productData = {
            ...req.body,
            slug: uniqueSlug,
            images: uploadedImages,
            ...(specs && { specs }),
            ...(productLinks && { productLinks })
        };


        const product = await ProductService.createProduct(productData)

        if (!product) {
            return res.status(409).json({
                message: "Product not created",
                success: false
            })
        }

        product.images.sort((a, b) => a.order - b.order)

        return res.status(201).json({
            success: true,
            message: "Product created",
            data: product
        })

    } catch (error) {

        console.log(error)
        return res.status(400).json({
            message: error.message,
            success: false
        })
    }

}


const updateProduct = async function (req, res) {

    try {

        const { id } = req.params

        if (!id) {
            throw new Error("Product Id is required")
        }


        const exisitingProduct = await Product.findOne({
            _id: id,
            isActive: true,
            isDeleted: false
        })

        if (!exisitingProduct) {
            throw new Error("Product not exists")
        }

        const folderName = `${exisitingProduct.slug}`

        let uploadNewImages = []

        if (req.files && req.files.length > 0) {
            uploadNewImages = await uploadMultipleImages(req.files, folderName)
        }

        // 🟢 SAFE SPECS PARSE
        
       const parsedSpecs = req?.body?.specs ? safeParseJSON(req.body.specs): null;

        let specs = undefined;

        if (parsedSpecs && typeof parsedSpecs === "object") {
            const normalizedSpecs = {};

            for (const key in parsedSpecs) {
                normalizedSpecs[key.toLowerCase().trim()] = parsedSpecs[key];
            }

            specs = normalizedSpecs;
        }

        // 🟢 SAFE PRODUCT LINKS PARSE + NORMALIZE
        const parsedLinks =  req?.body?.productLinks ? safeParseJSON(req.body.productLinks) : null;

        let productLinks = undefined;

        if (parsedLinks && typeof parsedLinks === "object") {
            const normalizedLinks = {};

            for (const key in parsedLinks) {
                const value = parsedLinks[key];

                if (value === null || value === "") {
                    normalizedLinks[key.toLowerCase().trim()] = null; // mark for removal
                } else {
                    normalizedLinks[key.toLowerCase().trim()] = value;
                }
            }

            productLinks = normalizedLinks;
        }

        // 🟢 SAFE DELETE IMAGES PARSE
        const deletedImages = req?.body?.deleteImages ? safeParseJSON(req.body.deleteImages) : [];

        const updatedData = {
            ...req.body,
            ...(specs && { specs }),
            ...(productLinks && { productLinks }),
            deletedImages
        };

        const product = await ProductService.updateProduct(
            id,
            updatedData,
            uploadNewImages
        );

        product.images.sort((a, b) => a.order - b.order)

        return res.status(200).json({
            success: true,
            message: "Product Updated Succesfully",
            data: product
        })

    } catch (error) {

        console.error(error)
        return res.status(400).json({
            success: false,
            message: error.message,
        })
    }

}


const deleteProduct = async (req, res) => {

    try {

        const { id } = req.params

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Product id is required"
            })
        }

        const deletedProduct = await ProductService.deleteProducts(id)

        if (!deletedProduct) {
            return res.status(400).json({
                success: false,
                message: "Product is not deleted"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Product delete  is successfull",
            data: deletedProduct
        })

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        })
    }

}

module.exports = {
    createProduct,
    getProductData,
    getProductByCategory,
    getAllProducts,
    updateProduct,
    deleteProduct
}