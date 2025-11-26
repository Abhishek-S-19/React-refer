import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PropertyService from './PropertyService';
import './App.css'; // Import the CSS file

const PropertyDetail = () => {
  const { propertyID } = useParams();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const errorMessage = 'Error: Failed to fetch property details';

  useEffect(() => {
    // fetch property using Property Services 
    const fetchAll = async () => {
      try{const prop = await PropertyService.getPropertyByID(propertyID)
      setProperty(prop)
      console.log(property);}
      catch(e){
        setError(errorMessage);
      }

    }
    fetchAll();
    //if(!prop)setLoading(!loading)
  }, [propertyID]);

  //   check for loading and errors while loading 
  //if(loading)setError(errorMessage)
  if (property == null) {
    return (
      <p>{error}</p>
    )
  }


  return (
    <div className="property-detail-container">
      <h2>Property Details</h2>
      {/* display Property Attributes */}
      <p>Type: {property[0].type}</p>
      <p>Location: {property[0].location}</p>
      <p>Price: {property[0].price}</p>
      <p>Rooms: {property[0].rooms}</p>
      <p>Size: {property[0].size}</p>

    </div>
  );
};

export default PropertyDetail;
