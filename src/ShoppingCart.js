import React from 'react'
import {useState,useEffect} from 'react';
import './ShoppingCart.css';
const ShoppingCart=()=>{
  const[cart,setCart]=useState([]);
  useEffect(()=>{   
    fetch('http://localhost:5000/api/cart')
      .then(res=>res.json())
      .then(data=>setCart(data))
      .catch(err=>console.error("Backend not running?",err));
  },[]);
  const addUSB=()=>{
    const newItem={id:Date.now(),id:[],name:"USB cable",price:400,inStock:true};
    setCart([...cart,newItem]);
  };
  const remove=()=>{
    setCart(cart.filter(item=>item.inStock));
  };
  return(
    <div className="shop-container">
      <h2>Shopping cart</h2>
      <div className="item-list">
        {cart.map(({id,name,price})=>(
          <div key={id}className="item-card">
            <h3>{id} . {name} - ₹ {price}</h3>
          </div>
        ))}
      </div>
      <div className="control-panel">
        <button onClick={addUSB}>Add USB cable</button>
        <button onClick={remove} className="danger-btn">Remove out of stock</button>
      </div>
    </div>
  );
};
export default ShoppingCart;