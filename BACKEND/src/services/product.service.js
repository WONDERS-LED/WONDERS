// Product Services

const mongoose = require("mongoose")
const Product = require("../schemas/productSchema")
const Category = require("../schemas/categorySchema")
const cloudinary = require("cloudinary")
const { deleteMultipleImages } = require("../services/imageUpload.service")



const getProductBySlug = async function (slug) {

    if (!slug || typeof slug !== "string") {
        throw new Error("Slug not found")
    }

    const product = await Product.findOne({
        slug: slug.toLowerCase(),
        isActive: true,
        isDeleted: false
    }).populate("categoryId", "name slug")
        .select("-__v")
    return product
}

const getRelatedProducts = async function (id) {

    const relatedProducts = await Product.find({
        _id: { $ne: id },
        isActive: true,
        isDeleted: false
    })
    .limit(4)
    .select("name slug images order")

    if (relatedProducts === undefined) {
        throw new Error("Related Product having problem")
    }

    return relatedProducts

}

const getProductsByCategory = async function (slug, skip, limit) {

    if (!slug) {
        throw new Error("Slug is required")
    }

    const category = await Category.findOne({
        slug,
        isActive: true,
        isDeleted: false
    })

    if (!category) {
        throw new Error("Category not found")
    }

    const products = await Product.find({
        categoryId: category._id,
        isActive: true,
        isDeleted: false
    })
    .select("name slug images order")
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 })

    const totalProducts = await Product.countDocuments({
        categoryId: category._id,
        isActive: true,
        isDeleted: false
    })

    if (!products) {
        throw new Error("Producs not found under this category")
    }

    const totalPages = Math.ceil(totalProducts / limit)

    return { products, totalPages, totalProducts };
}


const getAllProducts = async function(limit, skip, search){

    let products = []
    let totalProducts = 0

    if(search){

        const searchQuery = search.trim()

        // Use simple MongoDB regex search (more reliable)
        const query = {
            name : {$regex : searchQuery , $options : 'i'},
            isActive : true,
            isDeleted : false
        }

        // Get Products
        products = await Product.find(query)
                        .select("name slug images order") 
                        .sort({createdAt : -1})
                        .skip(skip)
                        .limit(limit)

        // Get Count 
        totalProducts = await Product.countDocuments(query)

    }else{

        // No search - get all products
        products = await Product.find({
            isActive : true,
            isDeleted : false
        })
        .select("name slug images order") 
        .sort({createdAt : -1})
        .skip(skip)
        .limit(limit)

        totalProducts = await Product.countDocuments({
            isActive : true,
            isDeleted : false
        })
    }

    const totalPages = Math.ceil(totalProducts / limit)
    return {products,totalProducts,totalPages}

}

const createProduct = async function (data) {

    const session = await mongoose.startSession()
    session.startTransaction()

    try {

        if (!data) {
            throw new Error("Product data is missing")
        }

        if (!data?.name || !data?.categorySlug) {
            throw new Error("Product name and category are required")
        }

        const category = await Category.findOne({
            slug: data.categorySlug.trim().toLowerCase(),
            isActive: true,
            isDeleted: false
        }).session(session)

        if (!category) {
            throw new Error("Categoty not found or inactive")
        }

        if (data.specs && typeof data.specs !== "object") {
            throw new Error("Specs must be key-value pairs")
        }

        data.specs = new Map(Object.entries(data.specs || {}))

        const uniqueSlug = data.slug

        data.productLinks = new Map(Object.entries(data.productLinks) || {})

        const newProductData = {
            name: data.name.trim() || "",
            slug: uniqueSlug,
            description: data.description || "",
            images: data.images || [],
            brand: data.brand ? data.brand : "",
            categoryId: category._id,
            specs: data.specs || {},
            productLinks: data.productLinks || {}
        }

        const newProduct = await Product.create([newProductData], { session })

        // commit DB
        await session.commitTransaction()
        session.endSession()

        return newProduct[0]

    } catch (error) {

        // Abort DB changes
        await session.abortTransaction()
        session.endSession()

        if (data.images && data.images.length > 0) {
            try {
                // Roll back cloudninary images
                await deleteMultipleImages(data.images)
            } catch (error) {
                console.log("Roll Back fails :- ")
            }
        }
        throw error

    }
}


const updateProduct = async function (productId, data, newImages) {

    const session = await mongoose.startSession();
    session.startTransaction()

    let uploadedNewImages = []

    try {

        if (!mongoose.Types.ObjectId.isValid(productId)) {
            throw new Error("Product id is not valid")
        }

        const product = await Product.findOne({
            _id: productId,
            isActive: true,
            isDeleted: false
        }).session(session)

        if (!product) {
            throw new Error("Product not found")
        }

        if (data.categorySlug !== undefined) {
            throw new Error("Category slug cannot be updated once the product is created")
        }

        // Fix the order of images if some are deleted and replace the image with exiting image
        //  Delete Old Images

        let deletedImagesOrder = []

        if (data?.deletedImages && Array.isArray(data?.deletedImages)) {

            for (const publicIds of data.deletedImages) {

                const imgIndex = product.images.findIndex((img) => img.public_id === publicIds)
                if(imgIndex !== -1){
                    deletedImagesOrder.push(product.images[imgIndex].order)
                    
                    const resp = await cloudinary.uploader.destroy(publicIds)

                    if (resp.result !== "ok" && resp.result !== "not found") {
                        throw new Error("Cloudinary deletion failed")
                    }
                }



            }

            product.images = product.images.filter(img => !data.deletedImages.includes(img.public_id))

            if (product.images.length === 0 && (!newImages || newImages.length == 0)) {
                throw new Error("Atleast one image is required")
            }
            await product.save({ session })
        }

        // Check the size of exisiting and new Images

        const currentImagesLength = product.images.length
        const newImagesLength = newImages ? newImages.length : 0

        if ((currentImagesLength + newImagesLength) > 5) {
            throw new Error("You are allowed to upload max 5 images")
        }

        // Replace images with new images or Add New Images 
        deletedImagesOrder.sort((a,b)=>a - b)

        if (newImages && newImages.length > 0) {

            const replacementCount = Math.min(newImages.length, deletedImagesOrder.length)

            for(let i = 0; i < replacementCount;i++){
                product.images.push({
                    ...newImages[i],
                    order : deletedImagesOrder[i]
                })
            }

            if(newImages.length > replacementCount){

                const remainingImages = newImages.slice(replacementCount)
                const lastOrder = product.images.length > 0 ? Math.max(...product.images.map(i => i.order)) + 1 : 0
                
                remainingImages.forEach((img,index)=>{
                    product.images.push({
                        ...img,
                        order : lastOrder + index
                    })
                })

            }
        }

        //  Sort images acc. to order
        product.images.sort((a,b)=>a.order - b.order)

        // Update Details 
        product.name = data.name ? data.name.trim() : product.name
        product.brand = data.brand ? data.brand.trim().toLowerCase() : product.brand
        product.description = data.description !== undefined ? data.description : product.description

        // Upate specs
        if (data.specs && data.specs !== undefined) {
            if (typeof data.specs !== "object") {
                throw new Error("Specs must be an object")
            }

            const currentSpecs = Object.fromEntries(product.specs ?? new Map())

            for (const key in data.specs) {
                if (data.specs[key] === null) {
                    delete currentSpecs[key]
                } else {
                    currentSpecs[key] = data.specs[key]
                }
            }

            product.specs = new Map(Object.entries(currentSpecs))
        }


        // Update Market Links
        if (data.productLinks !== undefined) {
            if (typeof data.productLinks !== "object") {
                throw new Error("Product Links  must be an object")
            }

            const currentMarketLinks = Object.fromEntries(product.productLinks || new Map())

            for (const platform in data.productLinks) {
                const value = data.productLinks[platform]
                const key = platform.toLowerCase().trim()

                if (value === null || value === "") {
                    delete currentMarketLinks[key]
                } else if (typeof value === "string") {
                    currentMarketLinks[key] = value
                }
            }

            product.productLinks = new Map(Object.entries(currentMarketLinks))
        }

        // Save product in database 
        await product.save({ session })


        // Commit DB
        await session.commitTransaction()
        session.endSession()


        return product


    } catch (error) {

        await session.abortTransaction()
        session.endSession()

        if (uploadedNewImages && uploadedNewImages.length > 0) {
            try {
                await deleteMultipleImages(uploadedNewImages)
            } catch (error) {
                console.log("Roll Back fails :- ")
            }
        }
        throw error
    }

}

const deleteProducts = async function (productId) {

    if (!mongoose.Types.ObjectId.isValid(productId)) {
        throw new Error("Product Id is not valid")
    }

    const product = await Product.findOne({
        _id: productId,
        isActive: true,
        isDeleted: false
    })

    if (!product) {
        throw new Error("Product not found")
    }

    product.isActive = false
    product.isDeleted = true
    await product.save()

    await deleteMultipleImages(product.images)

    product.images.forEach((img, index) => {
        img.order = index;
    });

    await product.save();

    try {
        await cloudinary.api.delete_folder(`products/${product.slug}`)
    } catch (err) {
        console.log("Folder delete failed:", err)
    }
    return product

}

module.exports = {
    createProduct,
    getProductBySlug,
    getRelatedProducts,
    getProductsByCategory,
    getAllProducts,
    updateProduct,
    deleteProducts
}