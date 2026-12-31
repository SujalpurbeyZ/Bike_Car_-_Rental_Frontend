"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

type AuthMode = "register" | "login" | "forgot-password";
type FieldName = "name" | "email" | "phone" | "password" | "confirmPassword";
type ErrorName = FieldName | "terms";
type FormValues = Record<FieldName, string>;

type FieldConfig = {
  name: FieldName;
  label: string;
  type: "email" | "password" | "tel" | "text";
  placeholder: string;
  autoComplete: string;
};

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

const fieldsByMode: Record<AuthMode, FieldConfig[]> = {
  register: [
    {
      name: "name",
      label: "Full name",
      type: "text",
      placeholder: "e.g. Alex Morgan",
      autoComplete: "name",
    },
    {
      name: "email",
      label: "Email address",
      type: "email",
      placeholder: "you@example.com",
      autoComplete: "email",
    },
    {
      name: "phone",
      label: "Phone number",
      type: "tel",
      placeholder: "+977 98XXXXXXXX",
      autoComplete: "tel",
    },
    {
      name: "password",
      label: "Create password",
      type: "password",
      placeholder: "At least 8 characters",
      autoComplete: "new-password",
    },
    {
      name: "confirmPassword",
      label: "Confirm password",
      type: "password",
      placeholder: "Re-enter your password",
      autoComplete: "new-password",
    },
  ],
  login: [
    {
      name: "email",
      label: "Email address",
      type: "email",
      placeholder: "you@example.com",
      autoComplete: "email",
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      placeholder: "Enter your password",
      autoComplete: "current-password",
    },
  ],
  "forgot-password": [
    {
      name: "email",
      label: "Email address",
      type: "email",
      placeholder: "you@example.com",
      autoComplete: "email",
    },
  ],
};

const copyByMode: Record<
  AuthMode,
  { title: string; description: string; submit: string }
> = {
  register: {
    title: "Create your account",
    description: "Join Savari and make your next trip easier to plan.",
    submit: "Create account",
  },
  login: {
    title: "Welcome back",
    description: "Log in to your Savari account to continue your trip.",
    submit: "Log in",
  },
  "forgot-password": {
    title: "Reset your password",
    description: "Enter your email and we’ll send you reset instructions.",
    submit: "Send reset link",
  },
};

function validateForm(mode: AuthMode, values: FormValues) {
  const errors: Partial<Record<ErrorName, string>> = {};
  const email = values.email.trim();

  if (mode === "register" && values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (mode === "register") {
    const phoneDigits = values.phone.replace(/\D/g, "");
    if (phoneDigits.length < 7) {
      errors.phone = "Enter a valid phone number.";
    }
  }

  if (mode !== "forgot-password" && values.password.length < 8) {
    errors.password = "Use at least 8 characters.";
  }

  if (mode === "register" && !values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (
    mode === "register" &&
    values.confirmPassword !== values.password
  ) {
    errors.confirmPassword = "Your passwords don’t match.";
  }

  return errors;
}

export default function AuthPage({ mode }: { mode: AuthMode }) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<ErrorName, string>>>({});
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const copy = copyByMode[mode];

  function updateField(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({
      ...current,
      [name]: undefined,
      ...(name === "password" ? { confirmPassword: undefined } : {}),
    }));
    setSubmitted(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateForm(mode, values);

    if (mode === "register" && !termsAccepted) {
      validationErrors.terms = "Please agree to the Terms and Privacy Policy.";
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    window.alert("Ready to send to backend");
    setSubmitted(true);
  }

  function getAccountPrompt() {
    if (mode === "register") {
      return (
        <>
          Already have an account? <Link href="/login">Log in</Link>
        </>
      );
    }

    if (mode === "login") {
      return (
        <>
          New to Savari? <Link href="/register">Create an account</Link>
        </>
      );
    }

    return (
      <>
        Remember your password? <Link href="/login">Log in</Link>
      </>
    );
  }

  return (
    <main className="auth-page">
      <aside aria-label="About Savari" className="auth-aside">
        <Link aria-label="Savari home" className="brand" href="/">
          <span aria-hidden="true" className="brand-mark">
            <svg
              aria-hidden="true"
              fill="none"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="12" r="8" />
              <circle cx="12" cy="12" r="2" />
              <path d="M12 4v6m0 4v6m-8-8h6m4 0h6M6.35 6.35l4.24 4.24m2.82 2.82 4.24 4.24m0-11.3-4.24 4.24m-2.82 2.82-4.24 4.24" />
            </svg>
          </span>
          <span className="brand-name">Savari</span>
          <span className="brand-tag">RIDE YOUR WAY</span>
        </Link>

        <div className="aside-copy">
          <span className="eyebrow">
            <span aria-hidden="true">✦</span> YOUR JOURNEY, YOUR WAY
          </span>
          <h1>
            Every road has a
            <br />
            story. Start yours.
          </h1>
          <p>
            Find the right car or bike for your next escape. From city streets
            to Himalayan horizons, your next ride is just a few clicks away.
          </p>
        </div>

        <p className="aside-bottom">
          Made for every kind of traveller <span aria-hidden="true">·</span>{" "}
          Built for Nepal
        </p>
      </aside>

      <section aria-label="Account access" className="auth-content">
        <div className="auth-form-wrap">
          <p className="auth-switch-top">{getAccountPrompt()}</p>
          <h2>{copy.title}</h2>
          <p className="auth-description">{copy.description}</p>

          <form className="auth-form" noValidate onSubmit={handleSubmit}>
            {fieldsByMode[mode].map((field) => {
              const isPassword = field.name === "password";
              const inputType =
                isPassword && passwordVisible ? "text" : field.type;

              return (
                <div className="form-field" key={field.name}>
                  <label htmlFor={field.name}>{field.label}</label>
                  <div
                    className={`auth-input-wrap${isPassword ? " has-password-toggle" : ""}`}
                  >
                    <input
                      autoComplete={field.autoComplete}
                      aria-describedby={
                        errors[field.name]
                          ? `${field.name}-error`
                          : undefined
                      }
                      aria-invalid={Boolean(errors[field.name])}
                      id={field.name}
                      name={field.name}
                      onChange={(event) =>
                        updateField(field.name, event.currentTarget.value)
                      }
                      placeholder={field.placeholder}
                      type={inputType}
                      value={values[field.name]}
                    />
                    {isPassword && (
                      <button
                        aria-controls={field.name}
                        aria-label={
                          passwordVisible ? "Hide password" : "Show password"
                        }
                        className="password-toggle"
                        onClick={() =>
                          setPasswordVisible((visible) => !visible)
                        }
                        type="button"
                      >
                        {passwordVisible ? "Hide" : "Show"}
                      </button>
                    )}
                  </div>
                  {errors[field.name] && (
                    <span
                      className="field-error"
                      id={`${field.name}-error`}
                      role="alert"
                    >
                      {errors[field.name]}
                    </span>
                  )}
                </div>
              );
            })}

            {mode === "login" && (
              <div className="forgot-row">
                <Link href="/forgot-password">Forgot password?</Link>
              </div>
            )}

            {mode === "register" && (
              <div className="terms-wrap">
                <label className="terms-row">
                  <input
                    checked={termsAccepted}
                    onChange={(event) => {
                      setTermsAccepted(event.currentTarget.checked);
                      setErrors((current) => ({ ...current, terms: undefined }));
                    }}
                    type="checkbox"
                  />
                  <span>
                    I agree to Savari&apos;s <a href="#terms">Terms</a> and{" "}
                    <a href="#privacy">Privacy Policy</a>.
                  </span>
                </label>
                {errors.terms && (
                  <span className="field-error" role="alert">
                    {errors.terms}
                  </span>
                )}
              </div>
            )}

            <button className="auth-submit" type="submit">
              {copy.submit} <span aria-hidden="true">→</span>
            </button>

            {submitted && (
              <p className="form-success" role="status">
                Your details are valid and ready to send to the backend.
              </p>
            )}

            {mode !== "forgot-password" && (
              <div
                aria-label="Alternative sign in options"
                className="social-auth"
                role="group"
              >
                <div className="social-divider">
                  <span>
                    or {mode === "register" ? "sign up" : "log in"} with
                  </span>
                </div>
                <div className="social-buttons">
                  <button className="social-button" type="button">
                    <svg
                      aria-hidden="true"
                      className="google-mark"
                      fill="none"
                      viewBox="0 0 16 16"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle cx="8" cy="8" r="5.5" />
                      <path d="M2.8 6h10.4M2.8 10h10.4M8 2.5a9 9 0 0 1 0 11m0-11a9 9 0 0 0 0 11" />
                    </svg>
                    Google
                  </button>
                  <button className="social-button" type="button">
                    Apple
                  </button>
                </div>
              </div>
            )}
            <p className="auth-note">
              {mode === "register"
                ? "Your details help us manage your Savari account and bookings."
                : mode === "login"
                  ? "Your account details are protected and kept private."
                  : "We’ll only use your email to help you regain access."}
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}
