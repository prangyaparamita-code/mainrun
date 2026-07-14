import React from 'react'

const Usercard = (prop) => {
  return (
    <div>
        <h2>{prop.name}</h2>
        <h2>{prop.age}</h2>
        <h2>{prop.city}</h2>
    </div>
  )
}

export default Usercard
