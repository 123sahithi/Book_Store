import  { useState, useEffect } from 'react'
import './index.css'
import img3 from './assets/img1.png'
import img4 from './assets/img1.png'

const Slide = () => {
    const keydiv = [{id:1, image: img4,text:'Find a book.\n Lose yourself.\n Find yourself.'},{id:2, image: img3, text:'Start your\n journey...'}]
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
      const interval = setInterval(() => {
        setActiveIndex((prevIndex) => (prevIndex + 1) % keydiv.length);
        }, 5000);

      return () => clearInterval(interval);
    }, [keydiv.length]);
  
  return (
    <div id='slide'>
        {keydiv.map((val,index) => (
            <div key={val.id} 
             className={`slids ${index === activeIndex ? 'active' : ''}`}>
             <p style={{ whiteSpace: 'pre-line' ,marginLeft:'100px',fontSize:'3rem'}}>{val.text}</p>
             <img className='islide' src={val.image} alt={val.id} />
            </div>
            
        ))}
       
    </div>
  )
}


export default Slide