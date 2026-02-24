import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/Themecontext'

const Button = () => {
    const [theme,settheme]=useContext(ThemeDataContext)

    const changetheme=()=>{
       settheme('dark')
    }
  return (
    <div>
      <button onClick={changetheme}>Change Theme</button>
    </div>
  )
}

export default Button
