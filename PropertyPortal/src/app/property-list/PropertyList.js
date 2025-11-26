import React, { useState } from 'react';
import PropertyDetails from './PropertyDetails';
import { use } from 'react';

const PropertyList = () => {
  const [properties, setProperties] = useState([
    { id: 1, name: 'Property 1', location: 'Location 1', price: 100000 },
    { id: 2, name: 'Property 2', location: 'Location 2', price: 150000 },
    { id: 3, name: 'Property 3', location: 'Location 3', price: 200000 }
  ]);

  const [val,setVal]=useState(false);
  const [del,setDel] =useState(true);

  const handleAddProperty = () => {
//    add new porperty logic
let len = properties.length+1;
let prop ={
  id:len,
  name:`Property ${len}`,
  location:`Location ${len}`,
  price:50000
  
}
setProperties([...properties,prop]);
  };

  const handleRemoveProperty = (id) => {
    // remove property
    setProperties(properties.filter(p=>p.id!==id));
    console.log('cli')
    
};


  return (
    <div>
      <h1>Property List</h1>
      
      {properties.map((p)=>(
        <li key={p.id}>
          <PropertyDetails property={p} onRemove={()=>handleRemoveProperty(p.id)}/>
          </li>
      ))}
      <button onClick={handleAddProperty}>Add Property</button>
      
     {/* add property button and list down the properties */}
     
    </div>
  );
};

export default PropertyList;
