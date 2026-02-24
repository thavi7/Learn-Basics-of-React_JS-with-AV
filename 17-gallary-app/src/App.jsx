import React, { useEffect, useState, useSyncExternalStore } from 'react'
import axios from 'axios'
import Cards from './components/Cards'

const App = () => {

  const [userdata, setuserdata] = useState([])
  const [index, setindex] = useState(1)



  const getdata=async()=>{
   const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)
   setuserdata(response.data);
   
  }


  useEffect(function(){
    getdata()
  },[index])




  let printuserdata=<h3 className='text-gray-400 text-lg absolute top-1/2 left-1/2 -translate-x-0.5 -translate-y-0.5'>Loding...</h3>
  if(userdata.length>0)
  {
    printuserdata=userdata.map(function(elem,idx){
      return <div  key={idx}>
        <Cards elem={elem}/>
      </div>
    }) 
  }



  return (
    <div className='bg-black overflow-auto h-screen w-screen p-4 text-white'>
      <h1 className='fixed bg-red-500 text-6xl'>{index}</h1>
<div className='flex flex-wrap gap-4 p-2'>
  {printuserdata}
  </div>  


<div className='flex justify-center gap-6 items-center p-4'> 
  <button  className='bg-amber-400 text-black rounded px-4 py-2 font-semibold text-sm cursor-pointer active:scale-95'
  
    onClick={()=>{
      if(index>1)
      {
        setindex(index-1)
        setuserdata([])
      }
    
    }}

  >Prev</button>

<h4>Page {index}</h4>
  <button className='bg-amber-400 text-black rounded px-4 py-2 font-semibold text-sm cursor-pointer active:scale-95'
  
    onClick={()=>{
      setindex(index+1)
      setuserdata([])
    }}

  >Next</button>
</div>




    </div>
  )
}

export default App
