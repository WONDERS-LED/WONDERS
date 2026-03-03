const Category = require("../schemas/categorySchema");
const Product = require("../schemas/productSchema")


const isDescendant = async function (parentId, currentId) {

    let current = await Category.findById(parentId).lean()

    while (current) {

        if (current._id.toString() === currentId.toString()) {
            return true
        }

        if (!current.parentId) {
            break;
        }

        current = await Category.findById(current.parentId).lean()

    }
    return false
}

const findInactiveCategoryBySlug = async function (slug) {

    if (!slug) {
        throw new Error("Slug is required");
    }
    slug = slug.trim().toLowerCase()

    const category = await Category.findOne({
        slug,
        isActive: false,
        isDeleted: true
    })
    return category
}

const getCategoryBySlug = async function (slug) {
    if (!slug) {
        throw new Error("Slug is required");
    }

    slug = slug.trim().toLowerCase()

    const category = await Category.findOne({
        slug,
        isActive: true,
        isDeleted: false
    });

    return category;
};

const getAllDescendantCategoryIdsBySlug = async function(slug){

    if(!slug){
        throw new Error("Slug is required")
    }

    slug = slug.trim().toLowerCase()

    const root = await getCategoryBySlug(slug);

    if(!root){
        throw new Error("No Category found")
    }

    const ids = []
    const queue = [root._id]

    while(queue.length > 0){

        const currentId = queue.shift()

        const children = await Category.find({
            parentId : currentId,
            isActive : true,
            isDeleted : false
        }).select("_id").lean()

        for(const child of children){
            ids.push(child._id)
            queue.push(child._id)
        }

    }

    return {
        parent : root._id,
        descendants : ids
    }

}

const bulidCategoryTree = async function(parentId = null){

    const children = await Category.find({
        parentId,
        isActive : true,
        isDeleted : false 
    }).lean()

    const result = []

    for(const child of children){

        const subTree = await bulidCategoryTree(child._id)

        result.push({
            _id : child._id,
            name : child.name,
            slug : child.slug,
            description : child.description,
            image : child.image,
            children : subTree
        })

    }
    return result
}

const getCategoryTreeBySlug = async function(slug){

    if(!slug){
        throw new Error("SLug is Required")
    }

    slug = slug.trim().toLowerCase()

    const root = await Category.findOne({
        slug,
        isActive : true,
        isDeleted : false
    })

    if(!root){
        throw new Error("Category not found")
    }

    const childrenTree = await bulidCategoryTree(root._id)

    return {
        _id : root._id,
        name : root.name,
        slug : root.slug,
        children : childrenTree
    }

}

const getFullCatgoryTree = async function(){

    const categories = await bulidCategoryTree(null)
    
    if(categories.length < 1){
        throw new Error("Categories not found")
    }
    
    return categories;
}

const parentHasProduct = async function (id) {

    const products = await Product.exists({
        categoryId: id,
        isActive: true,
        isDeleted: false
    })

    return products
}

const childrenExists = async function(id){

    const children = await Category.exists({
            parentId : id,
            isActive : true,
            isDeleted : false
    })

    return children
}   

const createCategory = async function (data) {

    if (!data || !data.name || !data.slug) {
        throw new Error("Category name and slug are required");
    }

    data.name = data.name.trim()
    data.slug = data.slug.toLowerCase().trim()

    // Check if slug already exists
    const existingCategory = await getCategoryBySlug(data.slug)

    if (existingCategory) {
        throw new Error("Category with this slug already exists");
    }

    const existsButInactive = await findInactiveCategoryBySlug(data.slug)

    let parent = null


    if (data.parentSlug) {
        parent = await getCategoryBySlug(data.parentSlug)

        if (!parent) {
            throw new Error("Parent category not found");
        }

        if (existsButInactive && parent._id.equals(existsButInactive._id)) {
            throw new Error("Category cannot be its own parent");
        }

        if (existsButInactive) {
            const circular = await isDescendant(parent._id, existsButInactive._id)
            if (circular) {
                throw new Error("Circular category hierarchy detected")
            }
        }

        const hasProducts = await parentHasProduct(parent._id)

        if (hasProducts) {
            throw new Error("Catgory is already having products you can't add category under this")
        }

    }

    if (existsButInactive) {
        existsButInactive.parentId = parent ? parent._id : null;
        existsButInactive.level = parent ? parent.level + 1 : 0;
        existsButInactive.isActive = true;
        existsButInactive.isDeleted = false;
        await existsButInactive.save()

        if (parent) {
            await Category.updateOne(
                { _id: parent._id },
                { $set: { hasChildren: true } }
            )
        }
        delete data.parentSlug
        return existsButInactive
    }


    const newCategory = await Category.create({
        name: data?.name,
        slug: data?.slug,
        description: data.description || "",
        image: data.image || "",
        parentId: parent ? parent._id : null,
        level: parent ? parent.level + 1 : 0,
        hasChildren: false
    })

    if (parent) {
        await Category.updateOne(
            { _id: parent._id },
            { $set: { hasChildren: true } }
        )
    }

    delete data.parentSlug;

    return newCategory;
};

const updateCategory = async function (slug, updateData) {

    if (!slug) {
        throw new Error("Slug is required");
    }

    if (!updateData || typeof updateData !== "object") {
        throw new Error("Update data is required");
    }

    slug = slug.trim().toLowerCase();

    if (updateData.parentSlug && updateData.parentSlug === slug) {
        throw new Error("Category cannot be its own parent");
    }

    // Find category to update
    const category = await Category.findOne({
        slug,
        isDeleted: false
    });

    if (!category) {
        throw new Error("Category not found");
    }

    if (updateData.slug) {
        const newSlug = updateData.slug.trim().toLowerCase()

        const existedSlug = await Category.findOne({
            slug: newSlug,
            _id: { $ne: category._id },
            isActive: true,
            isDeleted: false
        }).lean()

        if (existedSlug) {
            throw new Error("Category already exists");
        }
        category.slug = newSlug
    }

    if (updateData.name) {
        category.name = updateData.name.trim()
    }

    if (updateData.description) {
        category.description = updateData.description
    }

    if (updateData.image) {
        category.image = updateData.image
    }

    const oldParentId = category?.parentId

    // HANDLE PARENT UPDATE

    if (updateData.parentSlug !== undefined) {

        // Remove parent
        if (!updateData.parentSlug) {
            category.parentId = null;
            category.level = 0;
        }
        // Assign new parent
        else {
            const parentSlug = updateData.parentSlug.trim().toLowerCase();

            const parent = await getCategoryBySlug(parentSlug)

            if (!parent) {
                throw new Error("Parent category not found");
            }

            // ❌ self-parent
            if (parent._id.equals(category._id)) {
                throw new Error("Category cannot be its own parent");
            }

            // ❌ deep circular chain
            const circular = await isDescendant(parent._id, category._id);
            if (circular) {
                throw new Error("Circular category hierarchy detected");
            }

            const hasProducts = await parentHasProduct(parent._id)

            if (hasProducts) {
                throw new Error("Catgory is already having products you can't add category under this")
            }

            category.parentId = parent._id;
            category.level = parent.level + 1;
        }
    }




    // Fields that should NEVER be updated directly
    delete updateData.parentSlug;
    delete updateData.parentId;
    delete updateData.level;
    delete updateData.isDeleted;

    await category.save();

    if(category.parentId){
        await Category.updateOne(
            {_id : category.parentId},
            {$set : {hasChildren : true}}
        )
    }

    if(oldParentId){
        const stillHasChildren = await childrenExists(oldParentId)

        if(!stillHasChildren){
            await Category.updateOne(
                {_id : oldParentId},
                {$set : {hasChildren : false}}
            )
        }
    }

    return category;
};


const deleteCategory = async function (slug) {
    if (!slug) {
        throw new Error("Slug is required");
    }

    slug = slug.trim().toLowerCase()

    const category = await getCategoryBySlug(slug)

    if (!category) {
        throw new Error("Category not found");
    }

    const hasChildren = await Category.findOne({
        parentId: category._id,
        isDeleted: false
    })

    if (hasChildren) {
        throw new Error("Children for this Category Exists.To delete this delete the childrens first")
    }

    const hasProduct = await parentHasProduct(category._id)

    if (hasProduct) {
        throw new Error("Product exists for this Category.To delete this delete the products related to this first")
    }

    const parentId = category.parentId

    // Soft delete
    category.isDeleted = true;
    category.isActive = false;
    await category.save();

    if(parentId){
        const stillHasChildren = await childrenExists(parentId)
        
        if(!stillHasChildren){
            await Category.updateOne(
                {_id : parentId},
                {$set : {hasChildren : false}}
            )
        }
    }

    return category;
};

 

module.exports = {
    createCategory,
    getCategoryBySlug,
    updateCategory,
    deleteCategory,
    getAllDescendantCategoryIdsBySlug,
    getCategoryTreeBySlug,
    getFullCatgoryTree
};