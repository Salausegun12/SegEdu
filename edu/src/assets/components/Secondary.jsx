import React from 'react'
import HeaderOther from './HeaderOther'
import DropMenu from './DropMenu'
import { HiSearch } from "react-icons/hi";

const maths = [
  {
    name: 'Algebra Fundamentals',
    img: '',
    description: 'Master the basics of algebra, including equations, inequalities, and functions. This course is perfect for students starting their algebra journey.',
    cta: 'View Details'
    
  }, 
  {
    name: 'Geometry Essentials',
    img: '',
    description: 'Dive into the world of shapes, angles, and spatial reasoning. Learn about theorems, proofs, and practical applications of geometry.',
    cta: 'View Details'
    
  }, 
];

const science = [   
   {
    name: 'ABiology Basics',
    img: '',
    description: 'Explore the wonders of life, from cells to ecosystems. This course covers fundamentals biological concepts and processes.',
    cta: 'View Details'
    
    }, 
    {
    name: 'Chemistry Concepts',
    img: '',
    description: 'Uncover the building blocks of matter and their interactions. Learn about the periodic table, chemical reactions, and more.',
    cta: 'View Details'
    
  }, 

];

const english = [   
   {
    name: 'Reading Comprehension',
    img: '',
    description: 'Explore the wonders of life, from cells to ecosystems. This course covers fundamentals biological concepts and processes.',
    cta: 'View Details'
    
    }, 
    {
    name: 'Writing Skills',
    img: '',
    description: 'Uncover the building blocks of matter and their interactions. Learn about the periodic table, chemical reactions, and more.',
    cta: 'View Details'
    
  }, 

];

const Secondary = () => {
  return (
    <div className='bg-slate-50 space-y-5'>
      <div>
        <HeaderOther/>
      </div>
      {/* Banner */}
      <div className='w-full max-w-6xl flex items-center justify-center transition-all mx-auto py-4'>
        <div className='max-w-2xl text-center'>
          <h1 className='text-slate-900 font-bold text-2xl md:text-5xl py-5'>Secondary School Courses</h1>
        <p className='text-md font-medium text-slate-600 max-w-xl'> Explore our comprehensive range of courses designed to support your academic journey. Each course is crafted by experienced educators to ensure a thorough understanding of key concepts and skills.</p>
        </div>
      </div>
      {/* filter */}
      <div className='bg-slate-50 flex items-center justify-center my-5 overflow-hidden'>
        <div className='py-5 bg-white/50 flex items-center justify-between gap-2 px-5 rounded-full '>
          <div className='flex justify-between items-center'>
            <div className='flex items-center gap-2 rounded-full py-2 px-4 bg-slate-100 font-normal xs:w-md border-1 border-slate-400'>
              <HiSearch /> <input type="text" className='' placeholder='Search for courses...' />
              
            </div>
          
        </div>
        <div className=''>
          <DropMenu className='hidden justify-between gap-3'/>
        </div>
        </div>
        
      </div>
    </div>
  )
}

export default Secondary