import React, { useState } from 'react'
import "../CSS/LoginSignup.css"

const LoginSignup = () => {
  const [action, setAction] = useState("Sign Up");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`${action} Submitted:`, formData);
    // Skeleton: Integrate backend authentication here
  }

  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>{action}</h1>
        <div className='loginsignup-fields'>
          {action === "Sign Up" && (
            <input 
              type='text' 
              name="name"
              placeholder='Your Name'
              value={formData.name}
              onChange={handleChange}
            />
          )}
          <input 
            type='email' 
            name="email"
            placeholder='Email Address'
            value={formData.email}
            onChange={handleChange}
          />
          <input 
            type='password' 
            name="password"
            placeholder='Password'
            value={formData.password}
            onChange={handleChange}
          />
          <button onClick={handleSubmit}>Continue</button>
        </div>
        
        {action === "Sign Up" ? (
          <p className="loginsignup-login">
            Already have an account? <span onClick={() => setAction("Login")}>Login here</span>
          </p>
        ) : (
          <p className="loginsignup-login">
            Create an account? <span onClick={() => setAction("Sign Up")}>Click here</span>
          </p>
        )}

        {action === "Sign Up" && (
          <div className='loginsignup-agree'>
            <input type='checkbox' name='agree' id='agree'/>
            <p>By continuing, i agree to the terms of use & privacy policy.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default LoginSignup