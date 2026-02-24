import React, { createContext } from 'react'
import  { useState } from 'react'

export const ThemeDataContext= createContext()

const Themecontext = (props) => {
    const [theme, settheme] = useState('light')
  return (  
    <div>
      <ThemeDataContext.Provider value={[theme,settheme]}>
        {props.children}
      </ThemeDataContext.Provider>
    </div>
  )
}

export default Themecontext
