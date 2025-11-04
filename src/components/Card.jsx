import React from 'react' 
import { useState } from 'react' 

const Card = (props) => { 
  const { id, name, logo, description, isActive, handleRemove } = props; 
  const [active, setActive] = useState(isActive); 
  
  
  return (
    <div className='card-container w-fit '> 
      <div className='card w-80 h-40 flex flex-col justify-between' key={id} > 
        <div className="content flex items-start gap-3 ">
              <img src={logo} alt={`${name} logo`} className='card-logo' /> 
              <div className="tag">
                        <h2 className='card-title font-bold '>{name}</h2> 
                        <p className='card-description text-[14px]'>{description}</p> 
              </div>
        
        </div>
        
        <div className='remove'> 
          <button onClick={() =>handleRemove(id)}>Remove</button> 
          <input 
            type="checkbox" 
            checked={active} 
            onChange={(e) => setActive(e.target.checked)} 
          /> 
        </div> 
      </div> 
    </div> 
  ) 
} 

export default Card