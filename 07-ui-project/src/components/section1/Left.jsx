import React from 'react'
import {ArrowUpRight} from 'lucide-react'
import Herotxt from './Herotxt'
const Left = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/3 '>

    <Herotxt/>
      <div className='text-9xl'><ArrowUpRight /></div>
    </div>
  )
}

export default Left
