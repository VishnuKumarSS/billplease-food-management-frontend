import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Entry from "@components/Entry";
import Field, { Problem } from "@components/Field";
import { Button } from "@components/ui/button";
import { api, reason } from "@services/api";

const Register = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post("/account/register/", { username, email, password });
      navigate("/otp-login"); // Redirect to otp login page
    } catch (error) {
      setError(reason(error, "Your account wasn't created. Try again."));
    }
  };

  return (
    <Entry
      title="Register"
      onSubmit={handleRegister}
      below={
        <p>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      }
    >
      <Problem>{error}</Problem>
      <Field id="username" label="Username" type="text" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <Field id="email" label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <Field id="password" label="Password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <Button type="submit">Register</Button>
      <p className="text-muted-foreground">We'll email you a code for your first login.</p>
    </Entry>
  );
};

export default Register;
