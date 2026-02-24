import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/Themecontext'

const Nav2 = () => {

  const data=  useContext(ThemeDataContext)

  return (
    <div className='nav2'>
      <h4>Home</h4>
      <h4>About</h4>
      <h4>Contact</h4>
      <h4>Services</h4>
     <h4>{data[0]}</h4>
      
    </div>
  )
}

export default Nav2
