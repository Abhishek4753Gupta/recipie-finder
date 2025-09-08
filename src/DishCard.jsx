import React from 'react'
import "./DishCard.css"

export default function DishCard({dish}) {
  return (
    <>
      <div className="dishContainer">
        <img src={dish.image} />
        <h3>{dish.title}</h3>
      </div>
    </>
  )
}
