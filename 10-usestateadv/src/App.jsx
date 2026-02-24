import React, { useState } from 'react'

const App = () => {
  const [num, setnum] = useState({user:'Avi',age:20})

  const btnclicked=()=>{
    const newNum={...num}
    newNum.user='Rahul'
    newNum.age=29
    setnum(newNum)

    // setnum(prev=>({...prev,age:50}))
  }
  return (
    <div>
      <h1>{num.user}, {num.age}</h1>
    <button onClick={btnclicked}>Click</button>


    </div>
  )
}

export default App
