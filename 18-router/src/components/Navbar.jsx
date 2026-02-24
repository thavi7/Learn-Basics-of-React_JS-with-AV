import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    
      <div className='nav'>
        <h2>Avi</h2>
        <div>
    <Link to='/'>Home</Link>
    <Link to='/About'>About</Link>
    <Link to='/Contact'>Contact</Link>
    <Link to='/product'>Product</Link>

        </div>
      </div>
    
  )
}

export default Navbar
