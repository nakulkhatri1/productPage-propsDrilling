import React from 'react'
import './ProductCard.css'


const ProductCard = (props) => {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} />
      <h2>{props.name}</h2>
      <p className="category">{props.category}</p>
      <p className="price">{props.price}</p>
      <button>Add To Cart</button>
    </div>
  )
}

export default ProductCard