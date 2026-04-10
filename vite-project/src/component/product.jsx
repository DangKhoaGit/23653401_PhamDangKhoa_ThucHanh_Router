import React from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom';

function Product() {
  const {param} =   useParams();
  return (
    <div>
    <div>
      <p>Product: {param}</p>
    </div>
    </div>
  )
}

export default Product
