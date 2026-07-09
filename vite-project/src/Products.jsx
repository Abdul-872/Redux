import React from 'react'
import { useSelector } from 'react-redux'
function Products() {
    const products = useSelector((state)=>{return state.P.products});
  return (
    <div>
    {JSON.stringify(products)}
    </div>
  )
}

export default Products
