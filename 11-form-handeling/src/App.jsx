import React from 'react'

const App = () => {

  const [inp, setinp] = useState('')

  const submithandel=(e)=>{
    e.preventDefault()
   console.log('doing it broooo');
   
    
  }

  return (
    <div >
     

      <form onSubmit={(e)=>{
        submithandel(e)
       
      }}>
        <input type="text" name="" id="" placeholder='Enter Your name'/>
       
        <button >Submit</button>
      </form>

    </div>
  )
}

export default App
