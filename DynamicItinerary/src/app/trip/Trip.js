// Trip.js
import React, { useState } from 'react';
import Destination from '../destination/Destination';
import '../../App.css'
const Trip = () => {
  const [destinations, setDestinations] = useState([]);
  //const[clicked,setClicked]=useState(true);
  // Simulate data fetching on initialization
  React.useEffect(() => {
    // Simulating fetching data from an API  set default desitination a
    const fetchData = async () => {
     
    };
fetchData();
    
    // Cleanup function to log when component unmounts
  
  }, []);

  const handleAddDestination = () => {
    // add run time desitination by udating location desitination and id
    let len = destinations.length+1;
    const dest =
    {
      id:len,
      name: `Destination ${len}`,
      location:`Location ${len}`

    }
    console.log(dest)
    setDestinations([...destinations, dest]);
  };

  const handleRemoveDestination = (id) => {
//    remove destination logic here
setDestinations(destinations.filter((p)=>!p.id===id));
  };

  return (
    <div className="trip-container">
    {/* add desitination to add new desitination dynamically  */}
    {/* list down desitination   */}
     {/* <button>Add Destination</button>
     {clicked && <div><p>Destination 1</p>
     <p>Location: Location 1</p></div>}
     <button onClick={()=>setClicked(!clicked)}>Remove</button> */}
     {destinations?.map((p)=>(
      <li key={p.id}><Destination id={p.id} onRemove={handleRemoveDestination} name={p.name} location={p.location}/>
      </li>))}
      <button onClick={handleAddDestination}>Add Destination</button>
      
  </div>
  );
};

export default Trip;
