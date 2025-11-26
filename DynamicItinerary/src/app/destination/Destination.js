// Destination.js
import React, { useEffect,useState } from 'react';

const Destination = ({ id, name, location, onRemove }) => {
  // Simulate data fetching on initialization
  //const [ clicked,setClicked ]= useState(true);

    useEffect(()=>{
      console.log(location);
    },[id])
    // Cleanup function to log when component unmounts
    
  

  const handleRemove = () => {
    // call OnRemove of Parent
    onRemove(id)
  };

  return (
    <div className="destination-container">
     {/* display desitnation and remove button */}
      <p>{name}</p> 
      <p>Location: {location}</p>
      <button onClick={handleRemove}>Remove</button>
      
    
    </div>
  );
};

export default Destination;
