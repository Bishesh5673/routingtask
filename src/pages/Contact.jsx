import React, { useState } from "react";
import './Contact.css'

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleForm = (e) => {
     e.preventDefault();
     console.log({
        name,
        email,
        message
    })
    setEmail("")
    setName("")
    setMessage("")
  }

  return (
    <div className="contact">
      <div className="contact-form">
        <h1 className="con">Contact Us</h1>
        <form onSubmit={handleForm} className="form-container">
          <div className="inputs">
            <label htmlFor="name" >
              <input
                type="text"
                placeholder="Name"
                id="name"
                className="contact-label"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          </div>
          <div className="inputs">
            <label htmlFor="email" >
              <input
                type="text"
                placeholder="Email"
                id="email"
                className="contact-label"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>
          <div className="inputs">
            <textarea
              type="text"
              placeholder="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <div>
            <button className="message-button">Send Message</button>
          </div>
        </form>
      </div>
      <div className="contact-image"></div>
    </div>
  );
}

export default Contact;
