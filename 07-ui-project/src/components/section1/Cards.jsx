import React from 'react'
import Cardcontent from './Cardcontent'
const Cards = (props) => {
  return (
    <div className='h-full w-80 shrink-0 overflow-hidden relative rounded-4xl'>
      <img className='h-full w-full object-cover' src={props.img} alt="" />

    <Cardcontent tag={props.tag} id={props.id} color={props.color}/>
    
   


    </div>
  )
}

export default Cards
