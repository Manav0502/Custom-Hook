import React from 'react'
import './Card.css'

const Card = (props) => {
  return (
    <div className='card'>
      <div className="color" style={{ backgroundColor: props.color }}>
        200*200
      </div>
      <p>This is fetch api data</p>
    </div>
  )
}

export default Card
