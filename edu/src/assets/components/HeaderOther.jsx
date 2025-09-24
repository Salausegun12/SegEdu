import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../components/images/SegEdu.png'
import { HiArrowNarrowLeft } from "react-icons/hi";

const HeaderOther = () => {
  return (
   <div className='w-full bg-white flex items-center justify-center border-b-1 border-slate-300'>
           <div className='max-w-6xl w-full justify-between flex items-center px-7'>
               <div className=' flex justify-between items-center'>
                   <div><img src={Logo} alt="logo" width={60} className='p-3'/></div>
                   <div>
                   <p className='text-sky-600 text-2xl font-bold'>SegEdu</p>
                   </div>
               </div>
               <div>
                       <Link to='/' className='flex items-center justify-center gap-1'>
                       

                       <button className='text-sky-600 text-md font-semibold py-2 px-4 hover:bg-sky-100 rounded-xl flex items-center gap-1'>  <HiArrowNarrowLeft  size={20} className='text-sky-600'/>
                        Return Home
                       </button>
                       </Link>
               </div>
           </div>
       </div>
  )
}

export default HeaderOther