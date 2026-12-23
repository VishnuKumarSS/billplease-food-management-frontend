import { useState } from "react";
import { jwtDecode } from "jwt-decode";
import { Link, useNavigate } from "react-router-dom";

import Entry from "@components/Entry";
import Field, { Problem } from "@components/Field";
import { Button } from "@components/ui/button";
import { api, reason } from "@services/api";

const Login = ({ withotp = false }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOTP] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/account/token/", {
        email,
        password,
        otp, // Include OTP in login request if available
      });
      const { access, refresh } = response.data;

      localStorage.setItem("token", access);
      localStorage.setItem("refresh", refresh);
      localStorage.setItem("userData", JSON.stringify(jwtDecode(access)));

      navigate("/");
    } catch (error) {
      setError(reason(error, "You weren't logged in. Try again."));
      navigate("/otp-login");
    }
  };

  return (
    <Entry
      title={withotp ? "Log in with a code" : "Log in"}
      onSubmit={handleLogin}
      below={
        <>
          <p>
            New here? <Link to="/register">Register</Link>
          </p>
          {withotp ? (
            <p>
              No code? <Link to="/request-otp">Get a new one</Link>
            </p>
          ) : (
            <p>
              Got a code by email? <Link to="/otp-login">Log in with it</Link>
            </p>
          )}
        </>
      }
    >
      <Problem>{error}</Problem>
      <Field id="email" label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <Field id="password" label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
      {withotp && (
        <Field
          id="otp"
          label="Code from your email"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          required={false}
          value={otp}
          onChange={(e) => setOTP(e.target.value)}
        />
      )}
      <Button type="submit">Log in</Button>
    </Entry>
  );
};

export default Login;
