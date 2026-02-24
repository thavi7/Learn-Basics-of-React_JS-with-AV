import React, { useState } from "react";
import {X} from 'lucide-react'

const App = () => {

  const [title, settitle] = useState('')
  const [detail, setdetail] = useState('')
const [task, settask] = useState([])

  const submithandeler=(e)=>{
     e.preventDefault()
console.log(e);

    const copytask=[...task]
    copytask.push({title,detail})

    settask(copytask)

    settitle('')
    setdetail('')
   
  }

  const deletenote=(idx)=>{
    const copytask=[...task]
   console.log(copytask[idx]);

   copytask.splice(idx,1)
   settask(copytask)
    
    
  }
  



  return (
    <div className="h-screen lg:flex  bg-black text-white">
       
      <form 
      onSubmit={(e)=>{
        submithandeler(e)
      }}
       className="flex flex-col lg:w-1/2 items-start p-10 gap-4 w-1/2 ">
        <h1 className="text-4xl font-bold mb-2"> Add notes</h1>

{/* input for heading */}
          <input type="text" placeholder="Enter task Heading" 
  className="px-5 py-2 border-2 rounded w-full font-medium outline-none"
  value={title}
  onChange={(e)=>{
    settitle(e.target.value)
  }}
        />

{/* detailes input */}
        <textarea type="text" placeholder="Enter task Details"
        value={detail}
        onChange={(e)=>{
          setdetail(e.target.value)
        }}
  className="px-5 py-2 border-2  rounded w-full font-medium h-32 flex items-start flex-row outline-none "
         />
       
       <button className="bg-white w-full font-medium text-black px-5 py-2 rounded outline-none active:bg-gray-300">Add Note</button>
      </form>



       <div className="lg:w-1/2 p-10 bg-gray-900 h-full lg:border-l-2">
       <h1 className="text-4xl font-bold"> Recent notes</h1>

        <div className="flex flex-wrap gap-5 mt-5 items-startoverflow-auto">

            {task.map(function(elem,idx){

              return <div key={idx} className="relative h-52 w-40 rounded-2xl text-black bg-white p-4">              
                <h2 
                onClick={()=>{
                  deletenote(idx)
                }}
                className="absolute text-xs top-2 right-2 bg-red-500 p-1 rounded-full hover:cursor-pointer"><X size={16} strokeWidth={2.75} /></h2>
                <h3 className="leading-tight text-xl font-bold">{elem.title}</h3>
                <p className="mt-4 leading-tight font-medium text-gray-500">{elem.detail}</p>
              </div>
            })}        
        </div>
      </div>
     
    </div>

  );
};

export default App;
