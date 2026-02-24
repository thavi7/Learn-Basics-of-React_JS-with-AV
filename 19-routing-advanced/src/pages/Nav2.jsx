import React from 'react'
import { useNavigate } from 'react-router-dom'

const Nav2 = () => {
     let navigate= useNavigate()
  return (
    <div className='px-5 py-2 bg-cyan-600'>
      <button 
      onClick={()=>{
        navigate('/')
      }}
      className='bg-blue-400 font-medium px-5 py-2 rounded-2xl m-2 cursor-pointer active:scale-95'>Return To HomePage</button>
      <button 
      onClick={()=>{
        navigate(-1)
      }}
      className='bg-blue-400 font-medium px-5 py-2 rounded-2xl m-2 cursor-pointer active:scale-95'>Back</button>
      <button 
      onClick={()=>{
        navigate(+1)
      }}
      className='bg-blue-400 font-medium px-5 py-2 rounded-2xl m-2 cursor-pointer active:scale-95'>Next</button>
    </div>
  )
}

export default Nav2
