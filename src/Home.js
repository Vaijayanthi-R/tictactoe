import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("userData"));
    if (!data) navigate("/");
    setUser(data);
  }, [navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h3>Welcome</h3>
      {user && (
        <>
          <p>Login Type: {user.loginType}</p>
          <p>Email: {user.email}</p>
        </>
      )}
    </div>
  );
}

export default Home;




