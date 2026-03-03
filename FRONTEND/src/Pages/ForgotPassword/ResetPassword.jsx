import React from 'react'

const ResetPassword = ({loading,newPassword,setNewPassword,handleResetPassword}) => {
  return (
    <div className='p-4 bg-white flex flex-col gap-10 h-screen md:h-1/2 w-full md:w-1/4 
        border border-[#84BD00] rounded-2xl'>
            <h2 className="mt-4 text-4xl text-center font-semibold text-[#84BD00] mb-4">
                Verify OTP
            </h2>
            <div className='w-full flex flex-col items-center gap-7.5 px-4'>
                <input type="text" 
                placeholder='Enter new password'
                name="newPassword" 
                required
                className='w-full border-b-2 outline-none border-b-[#84BD00]' 
                value={newPassword}
                onChange={(e)=>{
                    setNewPassword(e.target.value)
                }}
                />
                <button 
                onClick={()=>handleResetPassword()}
                 disabled={loading}
                className={`${loading ? "cursor-not-allowed bg-[#84BD00]/70 py-2 px-4 rounded-2xl text-white font-semibold  transition-all" 
                : "bg-[#84BD00] py-2 px-4 rounded-2xl text-white font-semibold hover:bg-gray-200 hover:text-[#84BD00]  cursor-pointer transition-all"}  `}>Save</button>
            </div>
        </div>
  )
}

export default ResetPassword