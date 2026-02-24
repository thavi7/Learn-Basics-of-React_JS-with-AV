import React from 'react'

const App = () => {

//   const btnclick=()=>{
//     console.log("clicked ho gya")
//   }
// function changekro(elem){
//   console.log(elem.target.value)
// }


  return (
    <div>
      {/* <h1>Hello Guys</h1>
      <button onClick={btnclick}>Change User</button>

      <button onClick={function(){
        console.log("hello guys")
      }}>Click me</button>

<div>
  <input onChange={function(elem){
    changekro(elem)
  }}  type="text"placeholder='Enter Name' id="" />
</div> */}

{/* <div style={{height:'200px',width:'200px',backgroundColor:'red',margin:'50px'}}   
onClick={(elem)=>{
  console.log(elem.clientX)
}} >

</div> */}


<div onWheel={(elem)=>{
  if(elem.deltaY>0)
  {
    console.log("niche")
  }
  else{
    console.log('upore')
  }
}}>


  <div className="page1"></div>
<div className="page2"></div>
<div className="page3"></div>
</div>





    </div>
  ) 
}

export default App
