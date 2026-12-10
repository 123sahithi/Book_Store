import {useState,useEffect} from 'react'
import './index.css'
import Slide from './slide.jsx'
import {useCart} from './custom.jsx'
import Typepage from './typepage.jsx'
import { Link } from 'react-router-dom'
import cartl from './assets/cart.png'

const App = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const {cart,addToCart,getBookPrice}=useCart()
  

  useEffect(() => {
    const query = searchQuery.trim() || 'bestseller' ; 

    const timer = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          `/api/search.json?q=${encodeURIComponent(query)}&sort=editions&limit=8&fields=key,title,author_name,cover_i`
        );
        const data = await response.json();
        setBooks(data.docs || []);

        const booksWithPrice = (data.docs || []).map((book, index) => ({
        ...book,
        price: getBookPrice(book, index),
        }));
       setBooks(booksWithPrice);

      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }; // Waits 500ms after you stop typing
    timer()
    //return () => clearTimeout(timer); // Cancels previous timer if you keep typing
  }, [searchQuery]);
  return (
    <>
    
    <header>
      <div id="logo">Book Store</div>
      <input
          type="search"
          name="search"
          id="search"
          placeholder="Search books"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className="carts">
          
          <Link to="/cart" id='cart' ><img className='cartimg' src={cartl} alt="cart" />Cart</Link>
          <span id={`${cart.length==0?'':'pow'}`}>{cart.length==0?'':cart.length}</span>
        </div>
        
      
    </header>
    <div id="content">
        {!searchQuery && (
          <div id='con'>
            <div id="display"><Slide /></div>
            <Typepage/>
          </div>
        )}
        <h2>{searchQuery ?`Results for "${searchQuery}"`:''}</h2>
        {loading ? (
          <p>loading...</p>
        ) : (
          <>
          <h2 style={{margin:'0px 0px 0px 15px'}}>Books</h2>
          <div className="items">
            {books.map((book, index) => (
              <div key={book.key || index} className="book-item">
                {book.cover_i ? (
                  <img
                    src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                    alt={book.title}
                    className="book-cover"
                  />
                ) : (
                  <div className="no-cover">No Cover</div>
                )}
                <div className="detls">
                  <p style={{margin:'0px',height:'40px',overflow:'hidden'}}>{book.title}</p>
                  <p style={{margin:'0px',fontWeight:'bold'}}>Rs.{book.price}</p>
                </div>
                <button  className="addbtn" onClick={() => addToCart(book)}>Add to Cart</button>
              </div>
            ))}
          </div>
          </>
        )}
      </div>
    
    <footer>
      <p>copyright @2026</p>
    </footer>

    </>
  )
   
}
export default App


