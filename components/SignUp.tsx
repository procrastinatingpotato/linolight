"use client";

import { useState } from "react";

/** Email sign-up. Not connected to a mailing tool yet: it confirms on screen only. */
export function SignUp({ dark = true }: { dark?: boolean }) {
  const [sent, setSent] = useState(false);
  return sent ? (
    <p className="signup__done" role="status">
      Thank you. You&apos;ll hear from us the day a new edition opens.
    </p>
  ) : (
    <form
      className={`signup${dark ? " signup--dark" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label htmlFor="signup-email">Hear about new carvings first</label>
      <div className="signup__row">
        <input id="signup-email" type="email" required placeholder="you@example.com" autoComplete="email" />
        <button type="submit" className="btn btn--madder">Sign up</button>
      </div>
    </form>
  );
}
