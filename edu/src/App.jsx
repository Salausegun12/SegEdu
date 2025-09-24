import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './assets/components/Home'
import Secondary from './assets/components/secondary';
import Tertiary from './assets/components/Tertiary';

const App = () => {
  return (
    
    <div className='transition-all duration-500'>
     <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/secondary" element={<Secondary />} />
        <Route path='/tertiary' element={<Tertiary />}/>
      </Routes>
     </Router>
    </div>
  )
}

export default App