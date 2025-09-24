import React from 'react'
import { useState, useRef, useEffect } from 'react';
import { HiChevronDown } from "react-icons/hi";

const DropMenu = () => {
    const [isOpenSub, setIsOpenSub] = useState(false);
    const [isOpenGrade, setIsOpenGrade] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsOpenSub(false)
                setIsOpenGrade(false)
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [])

  return (
    <div className=''>
        {/* subject */}
        <div ref={dropdownRef} className='hidden relative sm:inline-block text-left justify-between'>
            <button onClick={() => setIsOpenSub(!isOpenSub)}              className='sm:w-40 px-3 py-2 bg-gray-100 text-slate-700 flex sm:gap-15 items-center rounded-full border-1 border-slate-400'>
                Subject <HiChevronDown />
           </button>

          {isOpenSub && (
            <div className='absolute bg-slate-100 rounded-lg shadow-lg'>
                <a href="" className='block px-4 py-2 hover:bg-gray-100 rounded-full'>Mathematics</a>
                <a href="" className='block px-4 py-2 hover:bg-gray-100 rounded-full'>English</a>
                <a href="" className='block px-4 py-2 hover:bg-gray-100 rounded-full'>Physics</a>
                <a href="" className='block px-4 py-2 hover:bg-gray-100 rounded-full'>Chemistry</a>
                <a href="" className='block px-4 py-2 hover:bg-gray-100 rounded-full'>Biology</a>
                <a href="" className='block px-4 py-2 hover:bg-gray-100 rounded-full'>Commerce</a>
                <a href="" className='block px-4 py-2 hover:bg-gray-100 rounded-full'>Accounting</a>
            </div>
          )}
        </div>

          {/* Grade */}
        <div className='hidden relative sm:inline-block text-left'>
            <button onClick={() => setIsOpenGrade(!isOpenGrade)}              className='sm:w-40 px-3 py-2 bg-gray-100 text-slate-700  flex sm:gap-15 items-center rounded-full border-1 border-slate-400'>
                Grade <HiChevronDown />
           </button>

          {isOpenGrade && (
            <div className='absolute bg-slate-100 rounded-xl shadow-lg w-40'>
                <a href="" className='block px-4 py-2 hover:bg-gray-100 rounded-full'>SSS1</a>
                <a href="" className='block px-4 py-2 hover:bg-gray-100 rounded-full'>SSS2</a>
                <a href="" className='block px-4 py-2 hover:bg-gray-100 rounded-full'>SSS3</a>
            </div>
          )}
        </div>
        
    </div>
  )
}

export default DropMenu