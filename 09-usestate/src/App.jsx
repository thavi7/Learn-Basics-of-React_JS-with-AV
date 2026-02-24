import React, { useState } from 'react'

const App = () => {

  
const [num, setinc] = useState(0)

  return (
    <div>
      <h1 className='bg-red-200 text-6xl flex justify-center items-center rounded-2xl'>{num}</h1>


      <button onClick={()=>{
        setinc(num+1)
      }}>Increase</button>

      <button  onClick={()=>{
        if(num<=0)setinc(0)
          else setinc(num-1)
      }}>decrease</button>

      <button  onClick={()=>{
        setinc(0)
      }}>Reset</button>


    </div>
    
    
  )
}

export default App
