import React from 'react'
import LandingPics from '../components/images/landing-pics.png'

const Home = () => {
  return (
    <div className='w-full flex items-center justify-center bg-[#edce98] backdrop-blur-xl ' >
        <div className='max-w-6xl w-full flex justify-center items-center mx-auto relative'>
            <div className='blur' >
            <img src={LandingPics} alt="" className='h-143 mt-3 ' />
        </div>
        </div>
        <div className='flex flex-col max-w-xl items-center justify-center absolute text-center'>
            <div>
                <h1 className='text-white text-5xl font-extrabold'>Unlock Your Potential with Free Courses</h1>
                <p className='text-white py-5 '>Access a wide range of high-quality courses for secondary and tertiary students, completely free of charge. Start learning today and shape your future.</p>
            </div>
            <div className='max-w-lg flex justify-between gap-2 items-center mt-9'>
                <button className='px-5 py-3 text-medium font-bold bg-blue-600 hover:bg-blue-700 rounded-2xl text-white '>Secondary Courses</button>
                <button className='px-5 py-3 text-medium font-bold bg-blue-600 hover:bg-blue-700 rounded-xl text-white '>Tertiary Courses</button>
            </div>

        </div>
        
    </div>
  )
}

export default Home