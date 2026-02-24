import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const App = () => {
  
  const [a, seta] = useState(0)
const [b, setb] = useState(0)

  function ach(){
    console.log('a changed');
  }
   function bch(){
    console.log('b changed');
  }

  useEffect(function(){
    ach()
    // bch()
  },[a])

  return (
    <div>
      <h1>A is {a}</h1>
      <h1>B is {b}</h1>
      <button
      onClick={()=>{
        seta(a+1)
      }}>Chnage A</button>
      <button
      onClick={()=>{
        setb(b-1)
      }}>Chnage B</button>
    </div>
  )
}

export default App
