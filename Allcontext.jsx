import React from 'react'
import { CartContext } from './CartContext'
import { PlantContext } from './PlantContext'
import { Profileinfo } from './Profileinfo'

const Allcontext = () => {
  return (
    <div>
      <CartContext />
      <PlantContext />
      <Profileinfo />
    </div>
  )
}

export default Allcontext
