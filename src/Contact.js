import React, { useState } from "react";
import emailjs from "emailjs-com";

function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendEmail = () => {
    if (!email || !message) {
      alert("Please fill all fields");
      return;
    }

    emailjs
      .send(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        {
          user_email: email,
          user_message: message
        },
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY
      )
      .then(() => alert("Email sent"))
      .catch((e) => alert("Error: " + e.text));
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Contact Us</h2>
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />
      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <br /><br />
      <button onClick={sendEmail}>Send</button>
    </div>
  );
}

export default Contact;
