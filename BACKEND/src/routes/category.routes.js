const express = require("express")

const router = express.Router()

const {
    createCategory,
    getCategorybySlug,
    updateCategory,
    deleteCategory,
    getCategoryTree,
    getDescendantCategoryIds,
    getAllCategory
} = require("../controller/category.controller")

// Tree structure
// get routes
router.get('/tree',getAllCategory)
router.get('/:slug',getCategorybySlug)
router.get('/tree/:slug',getCategoryTree)



// Descendantsi IDs 
router.get('/descendantIds/:slug',getDescendantCategoryIds)

// post routes
router.post('/create',createCategory)

// put routes
router.put('/:slug',updateCategory)

// delete routes
router.delete('/:slug',deleteCategory)

module.exports = router
