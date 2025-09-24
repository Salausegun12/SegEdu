import React from 'react'
import Header from './Header'
import LandingPics from '../components/images/landing-pics.png'
import { Link, useNavigate } from 'react-router-dom'


const Home = () => {
  return (
    <div>
        <div>
            <Header/>
        </div>
        <div className='w-full flex items-center justify-center bg-[#edce98] backdrop-blur-xl' >
            <div className='max-w-6xl w-full flex justify-center items-center mx-auto relative'>
            <div className='blur' >
            <img src={LandingPics} alt="" className='h-143 mt-3 ' />
        </div>
        </div>
        <div className='flex flex-col max-w-xl items-center justify-center absolute text-center px-2'>
            <div>
                <h1 className='text-white text-2xl md:text-5xl font-extrabold'>Unlock Your Potential with Free Courses</h1>
                <p className='text-white py-5 '>Access a wide range of high-quality courses for secondary and tertiary students, completely free of charge. Start learning today and shape your future.</p>
            </div> 
            <div className='max-w-xl flex justify-between gap-7 items-center mt-9'>
               <Link to="/secondary">
                <button className="px-5 py-4 text-medium font-bold bg-sky-500 hover:bg-sky-600 rounded-2xl text-white">
                  Secondary Courses
                </button>
              </Link>
              <Link to="/tertiary">
              <button className='px-5 py-4 text-medium font-bold bg-white hover:bg-white/50 rounded-xl text-sky-600 '>Tertiary Courses</button>
              </Link>
               
            </div>
        </div>
        </div>
    </div>
  )
}

export default Home