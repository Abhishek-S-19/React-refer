// PropertyList.js
import React, { useState, useEffect } from 'react';
import PropertyService from './PropertyService';
import { Link } from 'react-router-dom';
import './App.css'; // Import CSS file

const PropertyList = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const errorMessage = 'Error: Failed to fetch properties';
  const fetchProperties = async () => {
    // fetch all properties
    try{const prop = await PropertyService.getAllProperties() 
    console.log(prop);
    
    setProperties(prop)
    console.log(properties);}
    catch(e){
      setError(errorMessage);
    }
    //setError('')
    //if(!prop)setLoading(!loading);
  };
  useEffect(()=>{
    fetchProperties()
  },[]);

  if(properties.length==0){
    return(
      <p>{error}</p>
    )
  };
//   use react hooks to load the fetch properties on page load

    // display error messages 

  return (
    <div className="property-list-container">
      <h2 className="property-list-header">Properties List</h2>
      <ul className="property-list">
        {/* loop through properties array  */}
{properties.map((p)=>(
  <li key={p.id}>{p.location} - {p.type}</li>
))}
      </ul>
    </div>
  );
};

export default PropertyList;
