import { useState } from "react";

import {ProductContext} from "../Context/CreatedContexts"
import {categoryProducts,allProducts,getProductBySlug} from "../Services/product.service"
export const ProductProvider = ({children}) =>{

    
    const [search,setSearch] = useState("")

    const [product,setProduct] = useState([])
    const [relatedProducts,setRelatedProducts] = useState([])
    const [products,setProducts] = useState([])
    const [loading,setLoading] = useState(false)
    const [totalPages,setTotalPages] = useState(1)
    const [totalProductsCount,setTotalProductsCount] = useState(0)
    const [productsCounts,setProductsCounts] = useState(0)

    const getProduct = async(slug)=>{

        try {
            setLoading(true)
            setProduct([])
            const res = await getProductBySlug(slug)
            setProduct(res.data.product?.productData)
            setRelatedProducts(res.data.product?.relatedProducts)
        } catch (error) {
            console.log("Error in Product Context Product Fetch :- ",error)
        }finally{
            setLoading(false)
        }

    }
    const getCategoryProducts = async(slug,page = 1)=>{

        try {
            setLoading(true)
            setProducts([])
            const res = await categoryProducts(slug,page)
            setProducts(res.data.products)
            setTotalPages(res.data.totalPages)
            setProductsCounts(res.data.productsCount)
            setTotalProductsCount(res.data.totalProducts)
        } catch (error) {
            console.error("Error in getCategoryProducts Product Context error :-",error)
            setProducts([])
            setTotalPages(1)
            setProductsCounts(0)
            setTotalProductsCount(0)
        }finally{
            setLoading(false)
        }
    }

    const getAllProducts = async(page = 1)=>{

        try {
            setLoading(true)
            setProducts([])
            const res = await allProducts(page,search)
            setProducts(res.data.products)
            setTotalPages(res.data.totalPages)
            setProductsCounts(res.data.productsCount)
            setTotalProductsCount(res.data.totalProducts)
        } catch (error) {
            console.error("Error in getCategoryProducts Product Context error :-",error)
            setProducts([])
            setTotalPages(1)
            setProductsCounts(0)
            setTotalProductsCount(0)
        }finally{
            setLoading(false)
        }

    }

    return (
        <ProductContext.Provider value={{
        search,
        setSearch,
        product,
        relatedProducts,
        products,
        loading,
        totalPages,
        totalProductsCount,
        productsCounts,
        getProduct,
        getCategoryProducts,
        getAllProducts}}>
            {children}
        </ProductContext.Provider>
    )

}