// import React, { useState } from "react";
// import emailjs from "emailjs-com";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [status, setStatus] = useState("");
//   const [googleMail, setGoogleMail] = useState("");

//   /* NORMAL LOGIN */
//   const handleLogin = () => {
//     if (!email || !password) {
//       setStatus("Please fill all fields");
//       return;
//     }

//     const userData = {
//       loginType: "manual",
//       email: email,
//       password: password
//     };

//     // save as JSON
//     localStorage.setItem("userData", JSON.stringify(userData));

//     // send mail using EmailJS
//     emailjs.send(
//       "YOUR_SERVICE_ID",
//       "YOUR_TEMPLATE_ID",
//       {
//         user_email: email,
//         login_type: "Manual Login"
//       },
//       "YOUR_PUBLIC_KEY"
//     );

//     setStatus("Login successful, redirecting...");
//     setTimeout(() => navigate("/home"), 1200);
//   };

//   /* GOOGLE LOGIN (SIMULATED) */
//   const handleGoogleLogin = () => {
//     const googleEmail = "user@gmail.com";

//     setGoogleMail(googleEmail);

//     const userData = {
//       loginType: "google",
//       email: googleEmail,
//       password: "GOOGLE_AUTH"
//     };

//     localStorage.setItem("userData", JSON.stringify(userData));

//     emailjs.send(
//       "YOUR_SERVICE_ID",
//       "YOUR_TEMPLATE_ID",
//       {
//         user_email: googleEmail,
//         login_type: "Google Login"
//       },
//       "YOUR_PUBLIC_KEY"
//     );

//     setStatus("Google login successful, redirecting...");
//     setTimeout(() => navigate("/home"), 1200);
//   };

//   return (
//     <div style={styles.box}>
//       <h3>Login</h3>

//       <input
//         type="email"
//         placeholder="Email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         style={styles.input}
//       />

//       <input
//         type="password"
//         placeholder="Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         style={styles.input}
//       />

//       <button onClick={handleLogin} style={styles.btn}>
//         Login
//       </button>

//       <hr />

//       <button onClick={handleGoogleLogin} style={styles.googleBtn}>
//         Continue with Google
//       </button>

//       {googleMail && (
//         <p style={{ color: "green" }}>
//           Signed in as <b>{googleMail}</b>
//         </p>
//       )}

//       <p>{status}</p>
//     </div>
//   );
// }

// const styles = {
//   box: {
//     width: "350px",
//     margin: "100px auto",
//     padding: "20px",
//     border: "1px solid #ccc",
//     textAlign: "center"
//   },
//   input: {
//     width: "100%",
//     padding: "8px",
//     marginTop: "10px"
//   },
//   btn: {
//     width: "100%",
//     padding: "8px",
//     marginTop: "10px"
//   },
//   googleBtn: {
//     width: "100%",
//     padding: "8px",
//     background: "#4285F4",
//     color: "white",
//     border: "none"
//   }
// };

// export default Login;



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import emailjs from "emailjs-com";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  // NORMAL LOGIN
  const handleLogin = () => {
    if (!email) {
      alert("Enter email");
      return;
    }

    // Save as JSON
    localStorage.setItem(
      "user",
      JSON.stringify({ email, loginType: "Manual" })
    );

    // Send email using EmailJS
    emailjs.send(
      process.env.REACT_APP_EMAILJS_SERVICE_ID,
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
      {
        user_email: email,
        login_type: "Manual Login"
      },
      process.env.REACT_APP_EMAILJS_PUBLIC_KEY
    );

    navigate("/home");
  };

  // GOOGLE LOGIN (SIMULATED)
  const handleGoogleLogin = () => {
    const googleEmail = "user@gmail.com"; // simulated

    localStorage.setItem(
      "user",
      JSON.stringify({ email: googleEmail, loginType: "Google" })
    );

    emailjs.send(
      process.env.REACT_APP_EMAILJS_SERVICE_ID,
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
      {
        user_email: googleEmail,
        login_type: "Google Login"
      },
      process.env.REACT_APP_EMAILJS_PUBLIC_KEY
    );

    navigate("/home");
  };

  return (
    <div style={{ width: "300px", margin: "100px auto" }}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <hr />

      {/* GOOGLE BUTTON */}
      <button
        onClick={handleGoogleLogin}
        style={{
          background: "#fff",
          border: "1px solid #ccc",
          padding: "10px",
          width: "100%",
          cursor: "pointer"
        }}
      >
        <img
          src="https://developers.google.com/identity/images/g-logo.png"
          alt="google"
          width="18"
          style={{ marginRight: "8px" }}
        />
        Continue with Google
      </button>
    </div>
  );
}

export default Login;
