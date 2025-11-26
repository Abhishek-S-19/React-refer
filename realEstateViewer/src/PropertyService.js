import environment from './environments/environment.ts'
const API_URL = `http://localhost:3000/properties`;
// use API_URL
 const PropertyService = {
  getAllProperties: async () => {
  //  get all properties from json server
  return await fetch(API_URL).then(res=>res.json())
  },
  getPropertyByID: async (propertyID) => {
    // get property By id from json server
    return await fetch(`${API_URL}/${propertyID}`).then(res=>res.json())
  },
  addProperty: async (newProperty) => {
    // add New property by using post call 
    return await fetch(API_URL,{
      method:'POST',
      body:JSON.stringify(newProperty)
    }).then(res=>res.json())
  }
};

export default PropertyService;