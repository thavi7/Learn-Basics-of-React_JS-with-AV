import React from 'react'
import { useParams } from 'react-router-dom'

const Coursesdetail = () => {
  const params=useParams()

  

  return (
    
    <div>
      <h1>{params.courseId} CourseDetail Page</h1>
    </div>
  )
}

export default Coursesdetail
