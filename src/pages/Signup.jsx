import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleForm = (e) => {
    e.preventDefault();
    console.log({
      email,
      password,
    });
    setEmail("")
    setPassword("")
  };
  return (
    <div className="signup-bg">
      <div className="signup-box">
        <h2>Sign in with email</h2>
        <form onSubmit={handleForm} className="form-container">
          <label htmlFor="email">
            <input
              type="text"
              className="signup-label"
              placeholder="Email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label htmlFor="password" >
              <input
                type="password"
                className="signup-label"
                placeholder="Password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <button className="signup-button">Sign In</button>
        </form>
        <p className="dont">Don't have an account?<NavLink to="/register" className="register">Register Now</NavLink> </p>
      </div>
    </div>
  );
}

export default Signup;
