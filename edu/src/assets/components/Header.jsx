import React from 'react'
import { BrowserRouter as Link } from 'react-router-dom'
import Logo from '../components/images/SegEdu.png'

const Header = () => {
    
  return (
    <div className='w-full bg-white flex items-center justify-center'>
        <div className='max-w-6xl w-full justify-between flex items-center px-7'>
            <div className=' flex justify-between items-center'>
                <div><img src={Logo} alt="logo" width={60} className='p-3'/></div>
                <div>
                <p className='text-sky-600 text-2xl font-bold'>SegEdu</p>
                </div>
            </div>
            <div>
                <ul className='flex justify-between gap-1'>   
                    <li className='text-sky-600 text-md font-semibold py-2 px-4 hover:bg-sky-100 rounded-xl'>Courses</li>
                    <li className='text-sky-600 text-md font-semibold py-2 px-4 hover:bg-sky-100 rounded-xl'>How it works/ FAQs</li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Header