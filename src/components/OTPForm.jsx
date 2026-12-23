import { useState } from "react";
import { Link } from "react-router-dom";

import { reason, requestOTP } from "@services/api";

import Entry from "./Entry";
import Field, { Problem } from "./Field";
import { Button } from "./ui/button";

const OTPForm = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleOTPRequest = async (e) => {
    e.preventDefault();
    try {
      const response = await requestOTP(email);
      setMessage(response.message);
      setError("");
    } catch (error) {
      setMessage("");
      setError(reason(error, "The code wasn't sent. Try again."));
    }
  };

  return (
    <Entry
      title="Get a new code"
      onSubmit={handleOTPRequest}
      below={
        <>
          <p>
            Have the code? <Link to="/otp-login">Log in with it</Link>
          </p>
          <p>
            Know your password? <Link to="/login">Log in</Link>
          </p>
        </>
      }
    >
      <Problem>{error}</Problem>
      <Field id="email" label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <Button type="submit">Send the code</Button>
      {message && <p role="status">{message}</p>}
    </Entry>
  );
};

export default OTPForm;
