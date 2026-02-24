import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Product from './pages/Product'
import Men from './pages/Men'
import Women from './pages/Women'
import About from './pages/About'
import Notfound from './pages/Notfound'
import Courses from './pages/Courses'
import Coursesdetail from './pages/Coursesdetail'
import Nav2 from './pages/Nav2'

const App = () => {
  return (
    <div className='text-white h-screen bg-black'>
      <Navbar/>
    <Nav2/>


    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/courses' element={<Courses/>} />
    <Route path='/courses/:courseId' element={<Coursesdetail/>}/>

      <Route path='/product' element={<Product/>}>
       <Route path='men' element={<Men/>}/>
    <Route path='women' element={<Women/>}/>
      </Route>
   

      <Route path='*' element={<Notfound/>} />
    </Routes>


      <Footer/>
      
    </div>
  )
}

export default App
