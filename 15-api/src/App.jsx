import React from 'react'
import axios from 'axios'
import { useState } from 'react'

const App = () => {

  // const getdata=async ()=>{
  //   const response=await fetch('https://jsonplaceholder.typicode.com/todos/5')
  //   const data = await response.json()
  // console.log(data);
  // }

  // const getdata=async()=>{
  //  const {data}= await axios.get('https://jsonplaceholder.typicode.com/todos/5')
  //   console.log(data);
  // }

  const [data, setdata] = useState([])

  const getdata=async()=>{
    const response=await axios.get('https://picsum.photos/v2/list')
   setdata(response.data)
  }
  

  return (
    <div> 
      <button onClick={getdata}>get data</button>
      <div >

    {data.map(function(elem,idx){
      return <h3>{elem.author} {idx}</h3>
    })}
      </div>
    </div>
  )
}

export default App
