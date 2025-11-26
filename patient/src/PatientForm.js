import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';
const PatientForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    medicalHistory: '',
    currentMedications: '',
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: '' }); // Clear the error when user starts typing
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!validate(formData)){
      navigate('/error')
    }else{
      navigate('/welcome')
    }
    
    // validate form data if form is valid than navigate to welcome page
  };

  const validate = (data) => {
    let errs={}
    if(!data.name)errs.name='Name is required';
    if(!data.currentMedications)errs.currentMedications='Current Medication is required'
    if(!data.medicalHistory)errs.medicalHistory='Medical History is required'
        if(!data.dob)errs.dob='Date of Birth is required'
        else if(new Date(data.dob)>new Date())errs.dob='Date of Birth cannot be a future date'
    setErrors(errs);
    return Object.keys(errs).length===0;
  };

  return (
    <div className="form-container">
      <h1>Patient Registration</h1>
     {/* Create Patient Form */}
     <form onSubmit={handleSubmit}>
      <label >Name:
     <input name='name'  value={formData.name} onChange={handleChange}></input></label><br/>
    {errors.name &&<p>{errors.name}</p>}
     <label htmlFor='dob'>Date of Birth:
     <input name='dob'id='dob' value={formData.dob} onChange={handleChange}></input></label><br/>
{errors.dob &&<p>{errors.dob}</p>}
     <label htmlFor='med'>Medical History:
     <input id='med' name='medicalHistory' value={formData.medicalHistory} onChange={handleChange}></input></label><br/>
{errors.medicalHistory &&<p>{errors.medicalHistory}</p>}
     <label htmlFor='cur'>Current Medications:
     <input id='cur'name='currentMedications' value={formData.currentMedications} onChange={handleChange}></input></label><br/>
     {errors.currentMedications &&<p>{errors.currentMedications}</p>}

     <button>Submit</button>

     </form>

    </div>
  );
};

export default PatientForm;
