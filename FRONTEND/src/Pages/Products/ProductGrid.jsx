import React from 'react'
import ProductCard from './ProductCard'

const ProductGrid = ({products}) => {

    if(products.length === 0){
        return (<div className='h-1/2 mt-5 md:mt-0 md:w-screen flex justify-center items-center text-2xl font-semibold'>Products not Found🥲</div>)
    }

  return (
    <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
        {
            products.map((product)=>(
              <ProductCard key={product._id} product = {product}/>  
            ))
        }
    </div>
  )
}

export default ProductGrid