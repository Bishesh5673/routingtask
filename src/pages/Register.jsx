import React, { useState } from "react";
import "./Register.css";

function Register() {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [position, setPos] = useState("");
  const [company, setCompany] = useState("");
  const [street, setStreet] = useState("");
  const [addinfo, setAddInfo] = useState("");
  const [zip, setZip] = useState("");
  const [country, setCountry] = useState("");
  const [email, setEmail] = useState("");
  const [phno, setPhno] = useState("");

  const handleForm = (e) => {
    e.preventDefault();
    console.log({
      fname,
      lname,
      position,
      street,
      addinfo,
      zip,
      country,
      phno,
      email,
      company,
    });
    setCompany("");
    setFname("");
    setLname("");
    setAddInfo("")
    setCountry("")
    setEmail("")
    setPhno("")
    setStreet("")
    setPos("")
    setZip("")
  };
  return (
    <div className="reg-bg">
      <div className="reg-box">
        <div className="general">
          <h2 className="info">General Information</h2>
          <form onSubmit={handleForm} className="form-container">
            <label htmlFor="fname">
              <input
                type="text"
                placeholder="First Name"
                id="fname"
                className="register-label"
                value={fname}
                onChange={(e) => setFname(e.target.value)}
              />
            </label>

            <label htmlFor="lname">
              <input
                type="text"
                placeholder="Last Name"
                id="lname"
                className="register-label"
                value={lname}
                onChange={(e) => setLname(e.target.value)}
              />
            </label>

            <select
              onChange={(e) => {
                setPos(e.target.value);
              }}
            >
              <option value="pos">Position</option>
              <option value="Dev">Developer</option>
              <option value="test">Tester</option>
            </select>
            <label htmlFor="company">
              <input
                type="text"
                placeholder="Company"
                id="company"
                className="register-label"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </label>
          </form>
        </div>
        <div className="reg-contact">
          <h2 className="cont">Contact Details</h2>
          <form onSubmit={handleForm} className="form-container">
            <label htmlFor="street">
              <input
                type="text"
                placeholder="Street"
                id="street"
                className="register-label"
                value={street}
                onChange={(e) => setStreet(e.target.value)}
              />
            </label>
            <label htmlFor="addinfo">
              <input
                type="text"
                placeholder="Additional Information"
                id="addinfo"
                className="register-label"
                value={addinfo}
                onChange={(e) => setAddInfo(e.target.value)}
              />
            </label>
            <label htmlFor="zipcode">
              <input
                type="text"
                placeholder="Zip Code"
                id="zipcode"
                className="register-label"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
              />
            </label>
            <select
              onChange={(e) => {
                setCountry(e.target.value);
              }}
            >
              <option value="country">Country</option>
              <option value="nep">Nepal</option>
              <option value="jap">Japan</option>
              <option value="ind">India</option>
            </select>
            <label htmlFor="phno">
              <input
                type="tel"
                placeholder="Phone Number"
                className="register-label"
                value={phno}
                onChange={(e) => setPhno(e.target.value)}
              />
            </label>
            <label htmlFor="email">
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                className="register-label"
                id="email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <div>
              <button className="reg-button">Register</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;

{
  /* <div>
            <button className="reg-button">Send Message</button>
          </div> */
}
