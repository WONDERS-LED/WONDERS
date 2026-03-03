const CategoryService = require("../services/category.service")

// Create Category 
const createCategory = async function(req,res){

    try {
        
        const category = await CategoryService.createCategory(req.body)

        if(!category){
             return res.status(409).json({
                success: false,
                message: "Category not created"
            })
        }
        return res.status(201).json({
            success : true,
            message : "Category created successfully",
            data : category
        })

    } catch (error) {
        console.error("Error at creating category :- ",error)
        return res.status(400).json({
            message : error.message,
            success : false
        })
    }

}

const getCategorybySlug = async function(req,res){

    try {
        
        const {slug} = req.params
        const category = await CategoryService.getCategoryBySlug(slug)

        if(!category){
             return res.status(404).json({
                success: false,
                message: "Category not found"
            })
        }

        return res.status(200).json({
            success: true,
            data: category
        })

    } catch (error) {
        console.error("Error at getting  category :- ",error)
        return res.status(400).json({
            message : error.message,
            success : false
        })
    }

}

const updateCategory = async function(req,res){

    try {
        
        const {slug} = req.params

        const updatedCategory = await CategoryService.updateCategory(slug,req.body)

        if(!updatedCategory){
            return res.status(409).json({
                success: false,
                message: "Category not updated"
            })
        }

        return res.status(200).json({
            message : "Category update succesfully",
            data : updatedCategory
        })

    } catch (error) {
        console.error("Error at updating category :- ",error)
        return res.status(400).json({
            message : error.message,
            success : false
        })
    }

}

const deleteCategory = async function(req,res){

    try {
        
        const {slug} = req.params

        const deletedCategory = await CategoryService.deleteCategory(slug)

        if(!deletedCategory){
            return res.status(409).json({
                success: false,
                message: "Category not deleted"
            })
        }

        return res.status(200).json({
            message : "Category delete succesfully",
            data : deletedCategory
        })        

    } catch (error) {
        console.error("Error at updating category :- ",error)
        return res.status(400).json({
            message : error.message,
            success : false
        })
    }

}


const getAllCategory = async function(req,res){

    try {
        const categories = await CategoryService.getFullCatgoryTree()
        if(categories.length < 1){
            return res.status(400).json({
                message : "Categories not found",
                success : false
            })
        }
        return res.status(200).json({
            message : "Categories Fetched",
            success : true,
            tree : categories
        })
        
    } catch (error) {
        console.log("No category find  :- ",error)
        return res.status(400).json({
                message : "Categories not found",
                success : false
        })
    }


}

// GET FULL CATEGORY TREE with given slug

const getCategoryTree = async function(req,res,next){

    try {
        
        const {slug} = req.params

        if(!slug){
            return res.status(400).json({
                message : "Slug is required"
            })
        }

        const tree = await CategoryService.getCategoryTreeBySlug(slug)

        if(!tree){
            return res.status(400).json({
                message : "Tree not fetched"
            })
        }

        return res.status(200).json({
            message : "Tree Fetched",
            success : true,
            categoryTree : tree
        })

    } catch (error) {
        console.error("Error at get tree controller :- ",error)
        return res.status(400).json({
            message : error.message,
            success : false
        })
    }
}

// GET ALL DESCENDANT IDS (for product filtering)
const getDescendantCategoryIds = async function(req,res,next){

    try {
        
        const {slug} = req.params

        if(!slug){
            return res.status(400).json({
                message : "Slug is required"
            })
        }

        const descendantCategoriesIds = await CategoryService.getAllDescendantCategoryIdsBySlug(slug)

         if(!descendantCategoriesIds){
            return res.status(400).json({
                message : "Category Ids not fetched"
            })
        }

        return res.status(200).json({
            message : "Category ids Fetched",
            success : true,
            data : descendantCategoriesIds
        })


    } catch (error) {
        console.error("Error at get category ids controller :- ",error)
         return res.status(400).json({
            message : error.message,
            success : false
        })
    }

}

module.exports = {
    createCategory,
    getCategorybySlug,
    updateCategory,
    deleteCategory,
    getCategoryTree,
    getDescendantCategoryIds,
    getAllCategory
}