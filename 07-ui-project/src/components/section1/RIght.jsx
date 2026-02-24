import React from 'react'
import Cards from './Cards'

const RIght = (props) => {
  return (
    <div id='right' className='h-full overflow-x-auto flex rounded-4xl flex-nowrap gap-10 w-2/3  p-6'>
      {props.users.map(function(elem,idx){
        return <Cards key={idx} id={idx} img={elem.img} tag={elem.tag} color={elem.color} />
      })}
    </div>
  )
}

export default RIght
