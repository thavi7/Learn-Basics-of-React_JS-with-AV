import React from 'react'

const Navbar = (props) => {

    function changetheme(){
        console.log('theme change');
        props.settheme('dark')
    }


  return (
    <div>
        
      <button
      onClick={changetheme}
      >Change theme</button>
    </div>
  )
}

export default Navbar
