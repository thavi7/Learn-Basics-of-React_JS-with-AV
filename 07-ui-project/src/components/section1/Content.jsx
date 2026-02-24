import React from 'react'
import Left from './Left'
import RIght from './RIght'

const Content = (props) => {
  return (
     <div className='pb-16 pt-6  flex items-center gap-10 h-[90vh]  px-18'>
        <Left/>
        <RIght users={props.users}/>
    </div>
  )
}

export default Content
