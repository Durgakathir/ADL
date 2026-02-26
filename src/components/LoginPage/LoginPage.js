import React, { useState } from "react";
import { supabase } from "../../supabase";
import SignupModal from "./SignupModal";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [open, setOpen] = useState(false);

  const loginWithEmail = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
    }
  };

  const googleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Login Page</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={loginWithEmail}>Login</button>
      <br /><br />

      <button onClick={googleLogin}>Login with Google</button>
      <br /><br />

      <button onClick={() => setOpen(true)}>Create Account</button>

      {open && <SignupModal close={() => setOpen(false)} />}
    </div>
  );
};

export default LoginPage;