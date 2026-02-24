import React, { useState } from 'react'

const App = () => {

 const [title, settitle] = useState('')



  const submithandel=(e)=>{
    e.preventDefault()
   console.log('doing it broooo',title);
   
    settitle('')
  }

  return (
    <div >
     hii

      <form onSubmit={(e)=>{
        submithandel(e)
       
      }}>
        value={title}
        <input type="text" onChange={(e)=>{
          settitle(e.target.value)
        }} 
        placeholder='Enter Your name'/>
       
        <button >Submit</button>
      </form>

    </div>
  )
}

export default App
