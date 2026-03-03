import React, { useContext, useEffect, lazy, Suspense  } from 'react'
import { ProductContext } from '../../Context/CreatedContexts'
import Pagination from './Pagination'
import { useSearchParams } from 'react-router-dom'
import { useDebounce } from "../../Hooks/useDebounce"
import { MdSearch } from "react-icons/md";
import { ScaleLoader } from "react-spinners"

const ProductGrid = lazy(()=>import('./ProductGrid'))

const ProductsPage = () => {

  const {
    search,
    setSearch,
    products,
    loading,
    totalPages,
    productsCounts,
    totalProductsCount,
    getAllProducts
  } = useContext(ProductContext)



  const [searchParams, setSearchParams] = useSearchParams()

  const pageParam = searchParams.get("page")
  const searchParam = searchParams.get("search")

  const page = pageParam ? Number(pageParam) : 1
  const searchQuery = searchParam ?? ""

  // Debounce search input(500ms)

  const debouncedSearch = useDebounce(searchQuery, 500)

  useEffect(() => {
    getAllProducts(page, debouncedSearch)
  }, [page, searchQuery])

  const setPage = (newPage) => {
    setSearchParams({ 
    page: newPage,
    search : searchQuery
    })
  }

  return (
    <div className='w-full p-6'>

      <div className='w-full flex justify-center items-center'>
        <input
          type="text"
          placeholder='Search Product'
          value={search}
          onChange={(e) => {
            const value = e.target.value
            setSearch(value)
            setSearchParams({
              page: 1,
              search: value
            })
          }}
          className='w-full md:w-1/4 mx-5 md:mx-0 px-2 py-2 text-lg font-medium outline-none border-2 border-[#84BD00] rounded-lg'
        />
        <MdSearch
          onClick={() => getAllProducts(page, debouncedSearch)}
          size={25}
          className='relative right-15 md:right-10 text-[#84BD00] cursor-pointer' />
      </div>

      <div className='h-full md:w-full mt-10'>
        {
          loading ? (
            <div className='h-1/2 w-full flex justify-center items-center font-bold'>
              <ScaleLoader
                color='#84BD00'
                loading={loading}
              />
            </div>
          ) : (
            <>
              <div className='w-full md:px-10 flex justify-between items-center'>
                {debouncedSearch && <h3 className='w-full text-base font-semibold'>{`Results for :- ${debouncedSearch}`}</h3>}
                <div className='w-full pr-10 text-xl font-semibold flex justify-end items-center'>
                  {productsCounts}/{totalProductsCount}
                </div>
              </div>
              <Suspense 
              fallback={ 
              <div className='h-1/2 w-full flex justify-center items-center font-bold'>
              <ScaleLoader
                color='#84BD00'
                loading={loading}
              />
            </div>}>
                <ProductGrid products={products} />
              </Suspense>
            </>
          )
        }

        {/* Pagination */}

        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </div>
  )
}

export default ProductsPage