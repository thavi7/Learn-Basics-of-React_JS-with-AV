import React from 'react'

const Card = (props) => {
    console.log(props.age,props.user)
  return (
     <div className='parent'>
      <div className="card"><img src="https://images.unsplash.com/photo-1766054093603-289593c48cdf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
        <h1>{props.user},{props.age}</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consequuntur, atque.</p>
        <button>View profile</button>
      </div>

    </div>
  )
}

export default Card
