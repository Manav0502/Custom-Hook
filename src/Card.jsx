import React from 'react'
import './Card.css'

const Card = (props) => {
  return (
    <>
      <div className='card'>
        <div className="color" style={{ backgroundColor: props.color }}>
          200*200
        </div>
        <h3 id="api-data">{props.details}</h3>
      </div>
    </>
  )
}

export default Card
