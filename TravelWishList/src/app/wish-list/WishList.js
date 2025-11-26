import React, { useState, useEffect } from 'react';
import '../../App.css';

const WishList = ({ initialLocations }) => {
  const [locations, setLocations] = useState(initialLocations);
  const [newLocation, setNewLocation] = useState('');
  const [error, setError] = useState('');
  const [val,setVal]=useState(true);

useEffect(()=>{
  console.log("Previous Wish List:", initialLocations);
},[initialLocations])

  const addLocation = (newLocation) => {
    // check if location is not empty and does not exists alread
    // add new location to whish list and clear erros
    const err = 'not possible to add'
    
    if(locations.find((p)=>p===newLocation)||newLocation==='')setError(err)
     else{
    setLocations([...locations,newLocation])
      console.log(locations);}
  };

  const removeLocation = (locationToRemove) => {
    // remove locations locations
 ;
    setLocations(locations.filter(p=>p!==locationToRemove))
  };

  const handleSubmit = (e) => {
    // prevent default submistion and call add location form
    // clear new location state
    e.preventDefault();
    addLocation(newLocation);
    setNewLocation('');
    


  };
  

  return (
    <div className="wish-list-container">

      <h2>Travel Wish List</h2>
      <ul className="location-list">
      {/* list down locations using map  */}
        {/* <li>Paris</li>
        {val&&<li>Tokyo <button onClick={()=>setVal(!val)}>X</button></li>}
        <li>New York</li> */}
        {locations.map((loc,id)=>(
          <li key={id}>
            {loc}
            <button onClick={()=>removeLocation(loc)}>X</button>
          </li>))}
      </ul>
      <form onSubmit={handleSubmit}>
        <input name='newLocation' placeholder='Add new location' onChange={(e)=>setNewLocation(e.target.value)}></input>
      <button type='submit'>Add</button>
      </form>
      {error && <p>{error}</p>}
      {/* display locations errors  */}
     {/* create location form and call addLocation method on submission */}
     {/* <input placeholder='Add new location'/>
     <button >Add</button>
     <li>London</li> */}

     {/* {console.log("Previous Wish List:", ["Paris", "Tokyo", "New York"])} */}

     
    </div>
  );
};

export default WishList;
