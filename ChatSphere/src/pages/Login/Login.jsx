import React, {useState} from 'react'
import assets from '../../assets/assets'
import './Login.css'
const Login = () => {
    const [currState, SetState] = useState("Sign Up");
  return (
    <div className="login">
        <img src={assets.logo_big} alt="logo" />
      <form className="login-form">
        <h2>{currState}</h2>
        {currState === "Sign Up" ? <input type="text" placeholder="Enter your name" required /> : null}

        <input type="email" placeholder="Enter your email" required/>

        <input type="password" placeholder="Enter your password" required/>

        {currState === "Sign Up"?<div className="terms">
          <input type="checkbox" id="terms" required />
          <label htmlFor="terms">
            I agree to the Terms & Conditions
          </label>
        </div>:null}

        <button type="submit">{currState === "Sign Up" ? "Sign Up" : "Login"}</button>
        
       <p className="login-text">
  {currState === "Sign Up" ? (
    <>
      Already have an account?
      <span onClick={() => SetState("Login")}> Login here</span>
    </>
  ) : (
    <>
      Don't have an account?
      <span onClick={() => SetState("Sign Up")}> Sign up here</span>
    </>
  )}
</p>
      </form>
    </div>)
}

export default Login