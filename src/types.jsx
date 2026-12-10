import React,{useEffect, useState} from 'react'
import './App.css'
import './index.css'
import { useParams,Link } from 'react-router-dom';
import { useCart } from './custom.jsx'

const Types = () => {
    const {addToCart,getBookPrice} = useCart()
    const { label } = useParams(); 
    const [sub,setSub] = useState([])
    const [load,setLoad] = useState(false)
    useEffect(()=>{
      const typechange = async () => {
      setLoad(true)
      try{
        const respo = await fetch(`/api/search.json?q=${label}&limit=5&fields=key,title,author_name,cover_i,subject`)
        const dt = await respo.json()
        setSub(dt.docs || [])
        const booksWithPrice = (dt.docs || []).map((book, index) => ({
        ...book,
        price: getBookPrice(book, index),
        }));
       setSub(booksWithPrice);
      } catch(err){
        <p>{err}</p>
      } finally {
        setLoad(false);
      }
      
    }
    typechange()
    },[label])
    
  return (
    <div>
      <div className='back'><Link to='/' className='backl'>Back</Link></div>
      <h1 style={{margin:'30px 15px 15px 30px'}}>{label} Books</h1>
      {load && <p>loading...</p>}
      <div className="items">
      {sub.map((book, index) => (
        <div key={index} className="book-item">
          {book.cover_i ? (
            <img
              src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`} alt={`${book.title}`}
              className="book-cover"
            />
            ) : (
              <div className="no-cover">No Cover</div>
            )}
            <div className="detls">
                  <p style={{margin:'0px',height:'40px',overflow:'hidden'}}>{book.title}</p>
                  <p style={{margin:'0px',fontWeight:'bold'}}>Rs.{book.price}</p>
            </div>
            <button className="addbtn" onClick={()=>addToCart(book)}>Add To Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Types;