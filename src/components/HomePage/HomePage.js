import React from "react";
import { supabase } from "../../supabase";

const HomePage = ({ user }) => {

  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Home Page</h2>
      <p>Welcome: {user.email}</p>

      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default HomePage;