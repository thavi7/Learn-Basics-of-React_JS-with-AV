import React from 'react'
import styles from './Header.module.css'
const Header = () => {
  return (
    <div className={styles.header}>
        <h3>Avi</h3>
        <button className={styles.btn} >LOGIN</button>
    </div>
  )
}

export default Header
