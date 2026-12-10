import React from 'react'
import './index.css'
import './App.css'
import { Link } from 'react-router-dom'
import { useCart } from './custom.jsx'

const Access = () => {
  const {cart,removeFromCart,clear} = useCart()
  const totalPrice = cart.reduce((sum, item) => sum + (item.price || 0), 0);
  return (
    <>
    <div className='back'><Link to='/' className='backl'>Back</Link></div>
    <div className='item'>
      {cart.map((item,index)=>(
        <div key={index} className='book-items'>
          {item.cover_i ? (
            <img
              src={`https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`}
              alt={item.title}
              className="book-covers"
            />
          ) : (
            <div className="no-covers">No Cover</div>
          )}
          <div className="detl">
            <p style={{margin:'0px',height:'40px',overflow:'hidden'}}>{item.title}</p>
            <p style={{margin:'0px',fontWeight:'bold'}}>Rs.{item.price}</p>
          </div>
          <button className='addbt' onClick={()=>removeFromCart(index)}>Remove</button>
        </div>
        
      ))}
    </div>
    {cart.length==0?(<p>Cart is Empty</p>):
    (<div className="order">
      <button className='orderbtn' onClick={()=>{alert('order placed'); clear()}}>Place Order<br></br> Total:₹{totalPrice} </button>
    </div>)
    }
    </>
    
  )
}

export default Access