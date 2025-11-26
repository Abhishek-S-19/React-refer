import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './App.css';
const LoanForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    loanAmount: "",
    purpose: "House",
    tenure: "",
  });
  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = {};
    // Validations rules: if valid than navigate to welcome page otherwies 
    // navigate to error page
    if(!formData.fullName)validationErrors.fullName='Please enter your full name'
    if(!formData.purpose)validationErrors.purpose='Purpose is required'
    if(!parseInt(formData.loanAmount)){
      formData.loanAmount='Loan amount is required'
    }else if(parseInt(formData.loanAmount)<1000 ||parseInt(formData.loanAmount)>1000000){
      validationErrors.loanAmount='loan amount must be between 1000 and 1000000'
    }
    if(!formData.tenure)validationErrors.tenure='Tenure is required'
    else if(parseInt(formData.tenure)<1||parseInt(formData.tenure)>30)
      validationErrors.tenure='Tenure must be between 1 and 30 years'

    setErrors(validationErrors);
    if(Object.keys(validationErrors).length===0)
       navigate('/welcome');
    // else 
    //    navigate('/error')
  };
  return (
    <div>
    <h1 className="header">Bank Loan Form</h1>

    {/* Create Loan Form HTML */}
    <form onSubmit={handleSubmit}>
      <label>full name
        <input name="fullname" value={formData.fullName} onChange={handleChange}></input>
      </label>
      {errors.fullName &&<p>{errors.fullName}</p>}
      <label>loan amount
        <input name="loanAmount" value={formData.loanAmount} onChange={handleChange}></input>
      </label>
      {errors.loanAmount &&<p>{errors.loanAmount}</p>}
      <label>tenure
        <input name="tenure"  onChange={handleChange}></input>
      </label>
      {errors.tenure &&<p>{errors.tenure}</p>}
      <label>purpose
        <input name="purpose" onChange={handleChange}></input>
      </label>
      {errors.purpose &&<p>{errors.purpose}</p>}
      <button>submit</button>
    </form>
    </div>
  );
};

export default LoanForm;
