import React, { useContext, useEffect} from 'react'
import { ProductContext } from '../../Context/CreatedContexts'
import { useParams, useSearchParams } from "react-router-dom"
import ProductGrid from './ProductGrid'
import Pagination from './Pagination'
const CategoryProducts = () => {

    const { slug } = useParams()
    const [searchParams,setSearchParams] = useSearchParams()

    const page = Number(searchParams.get("page")) || 1

    const {
        products,
        loading,
        totalPages,
        productsCounts,
        totalProductsCount,
        getCategoryProducts
    } = useContext(ProductContext)

    useEffect(() => {
        getCategoryProducts(slug, page)
    }, [page,slug])
    
    if(products.length === 0){
        return (<div className='h-100 mt-5 md:mt-0 md:w-screen flex justify-center items-center text-2xl font-semibold'>Products are available under subcategories</div>)
    }
    const setPage = (newPage)=>{
        setSearchParams({page : newPage})
    }


    return (
        <div className='w-full my-6'>
            {
                loading ? (
                    <p>Loading...</p>
                ) : (
                    <>
                        <div className='w-full pr-10 text-xl font-semibold flex justify-end items-center'>{productsCounts}/{totalProductsCount}</div>
                        <ProductGrid products={products} />
                    </>
                )
            }

            <Pagination page={page} setPage={setPage} totalPages={totalPages}/>
        </div>
    )
}

export default CategoryProducts