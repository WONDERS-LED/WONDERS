import React from 'react'

const Pagination = ({page,setPage,totalPages}) => {
  return (
       <div className='w-full flex justify-center items-center gap-3 mt-10'>

        {
          Array.from({length : totalPages},(_,i)=>(
              <button 
              key={i}
              onClick={()=>setPage(i + 1)}
              className={`cursor-pointer p-2 font-medium ${page === i + 1 ? 'bg-[#84BD00] text-white' : 'bg-white border border-[#84BD00] text-[#84BD00]'}`}>
                {i + 1}
              </button>
          ))
        }

      </div>
  )
}

export default Pagination