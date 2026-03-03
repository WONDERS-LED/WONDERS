import React from 'react'
import { Link } from 'react-router-dom'


const CategoryItem = ({ category }) => {
  const hasChildren = category.children?.length > 0

    return (
        <div className='relative group/parent'>
            <h2 
                
                 className="text-base font-semibold hover:text-[#84BD00] hover:scale-105 transition-all"
            >
                {category.name}
                {hasChildren && <span className="ml-2 text-[#84BD00]">›</span>}
            </h2>

            {/* First Level Dropdown */}
            {hasChildren && (
                <div className='absolute top-full left-0 hidden group-hover/parent:block z-20 transition-all'>
                    <div className='bg-white shadow-lg border border-[#84BD00] min-w-56 py-2 ml-2'>
                        {category.children.map((child) => (
                            <div key={child._id} className='relative group/child'>
                                <Link
                                    to={`/category-products/${child.slug}?page=1`}
                                    className="px-4 py-2 text-sm hover:text-[#84BD00] block hover:bg-gray-50"
                                >
                                    {child.name}
                                    {child.children?.length > 0 && <span className="ml-2 text-[#84BD00]">›</span>}
                                </Link>

                                {/* Second Level Dropdown */}
                                {child.children?.length > 0 && (
                                    <div className='absolute top-0 left-full hidden group-hover/child:block z-30 transition-all'>
                                        <div className='bg-white shadow-lg border border-[#84BD00] min-w-56 py-2 ml-2'>
                                            {child.children.map((grandChild) => (
                                                <Link 
                                                    key={grandChild._id}
                                                    to={`/category-products/${grandChild.slug}?page=1`}
                                                    className="px-4 py-2 text-sm hover:text-[#84BD00] block hover:bg-gray-50"
                                                >
                                                    {grandChild.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default CategoryItem