import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({product}) => {

    const image = product.images?.[0]?.url

  return (
    <div className="
      bg-white 
      flex
      flex-col
      justify-between
      shadow-sm 
      hover:shadow-lg 
      transition-all 
      overflow-hidden">

        {/* Image */}
            <div className='bg-white w-full flex justify-center items-center'>
                <img 
                src={image}
                alt={product?.name} 
                loading = "lazy"
                className='h-50 md:w-75 md:h-91  mmd:p-2 object-contain' />
            </div>
        {/* Info */}
      <div className="p-4">
        <h3 className="text-sm font-semibold line-clamp-2">
          {product.name}
        </h3>

        {product.brand && (
          <p className="text-xs text-gray-500 mt-1">
            {product.brand}
          </p>
        )}

        {/* Button */}
        <Link
          to={`/product/${product.slug}`}
          className="
            mt-3 
            block 
            text-center 
            text-sm 
            bg-[#84BD00] 
            text-white 
            py-2 
            rounded-lg 
            hover:opacity-50
            transition-all
          "
        >
          View Details
        </Link>
      </div>
    </div>
  )
}

export default ProductCard