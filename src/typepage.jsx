import React from 'react'
import './App.css'
import { Link } from 'react-router-dom'

const Typepage = () => {
    const type = [{label:'Horror'},{label:'Fantasy'},{label:'Love'},{label:'Romance'},{label:'Fiction'}]
  return (
    <>
    <h2 style={{margin:'0px 0px 0px 15px'}}>Categories</h2>
    <div className='typelinks'>
        
        {type.map((val,index)=>(
            <Link  to={`/type/${val.label}`} key={index} className='typelink' /*onClick={() => typechange(val.label)}*/ >
                {val.label}   
            </Link>
                
           
          
        ))}
    </div>
    </>
    
  )
}

export default Typepage