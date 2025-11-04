import React, { useState } from 'react'
import Sun from '../assets/icon-moon.svg'
import Moon from '../assets/icon-sun.svg'

const Nav = () => {
  const [isLightMode, setIsLightMode] = useState(false)
  

  const toggleMode = () => {
    setIsLightMode(!isLightMode)
    
  }

  return (
    <div className="bg-white flex justify-between p-2 mx-25 my-3 border- rounded-2xl light">
      <img src="./logo.svg" alt="logo" />
      <img 
        onClick={toggleMode} 
        className='bg-gray-200 border rounded-2xl p-3 cursor-pointer' 
        src={isLightMode ? Moon : Sun} 
        alt="mode toggle" 
      />
    </div>
  )
}

export default Nav
