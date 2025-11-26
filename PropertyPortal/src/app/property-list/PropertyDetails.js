import React, { useState, useEffect } from 'react';

const PropertyDetails = ({ property, onRemove }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching data with a setTimeout
    setTimeout(()=>{
      setLoading(()=>!loading);
    },2000)
    return () => {
      clearTimeout()
      // Log cleanup message when component unmounts
    };
  }, [property.id]);

  return (
    <div style={{ border: '1px solid black', padding: '10px', margin: '10px' }}>
      {/*     Simulate loading and display properties 
 */}  <p>Id:{property.id}</p>
 <p>name: {property.name}</p>
 <p>location: {property.location}</p>
 <p>price: {property.price}</p>
 <button onClick={onRemove}>Remove Property</button>

    </div>
  );
};

export default PropertyDetails;
