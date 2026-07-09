import React from 'react'
import './App.jsx'
import { useSelector, useDispatch } from 'react-redux'
import { add_toProduct } from './Redux/Action/Product.js'
import Products from './Products.jsx'
function App() {
  const state = useSelector((state)=>{
      return state;
  })
  const dispatch = useDispatch();
  const handlerProducts = ()=>{
    dispatch(add_toProduct({
      id:1,
      name:"Iphone",
      price:1000
    }));
  }
  console.log(state);
  return (
    <div>
      <h1>asdfa</h1>
     <button onClick={handlerProducts}> Click Here</button>
     <Products />
    </div>
  )
}

export default App
