const Product = require("../schemas/productSchema")
const slugify = require("slugify")

const generateUniqueSlug = async function(name){

    const baseSlug = slugify(name,{lower : true,strict : true})
    let slug = baseSlug
    let counter = 1

    while(await Product.exists({slug})){
        slug = `${baseSlug}-${counter}`
        counter++
    }

    return slug

}

module.exports = generateUniqueSlug