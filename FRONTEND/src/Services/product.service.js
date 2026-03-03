import API from "./axios";

export const categoryProducts = async function(slug,page = 1){
    const res= await API.get(`product/category-products?slug=${slug}&page=${page}`)
    return res
}


export const allProducts = async function(page = 1,search = ""){
    const res = await API.get(`product/all-products?page=${page}&search=${search}`)
    return res
}

export const getProductBySlug =  async function(slug){
    const res = await API.get(`product/${slug}`)
    return res
}