import React from 'react'
import CategoryItem from './CategoryItem'

const CategoryMenu = ({categories}) => {

    if(!categories?.length)return null


  return (
    <div className='flex items-center gap-5'>
        {
            categories.map((cat)=>(
                <CategoryItem key={cat._id} category={cat}/>
            ))
        }
    </div>
  )
}

export default CategoryMenu