import React from 'react'
import Home from './home/Home'
import Signup from './Components/signup'
import { Route,Routes } from 'react-router-dom'
import Courses from './Courses/Courses'
import Contact from './Contact/Contact'
import About from './About/About'
const App = () => {
  return (
    <>
    <div className='dark:bg-slate-900 dark:text-white'>
      <Routes>

      <Route path="/" element={<Home />} />
      <Route path="/course" element={<Courses />} />
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/about" element={<About/>}/>
    </Routes>
    </div>
    
    </>
  )
}

export default App
