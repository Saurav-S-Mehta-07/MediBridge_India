import "./AuthPages.css";
import { ArrowUpRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export function LoginPage() {
  return <AuthLayout mode="login" />;
}
export function RegisterPage() {
  return <AuthLayout mode="register" />;
}
export function ForgotPasswordPage() {
  return (
    <section className="auth-shell">
      <div className="auth-aside">
        <Link className="brand brand-light" to="/">
          <span className="brand-mark">
            M<span>+</span>
          </span>
          <span className="brand-name">
            MediBridge <small>INDIA</small>
          </span>
        </Link>
        <div>
          <p className="eyebrow eyebrow-light">
            <span />
            Account recovery
          </p>
          <h1>Reset your demo password.</h1>
        </div>
      </div>
      <div className="auth-form-wrap">
        <form className="auth-form" data-demo-form>
          <h2>Forgot password</h2>
          <p>Enter an email to preview the recovery experience.</p>
          <label>
            Email address
            <input type="email" name="email" required />
          </label>
          <button className="button button-primary" type="submit">
            Send reset instructions <ArrowUpRight size={16} />
          </button>
          <p className="form-success" data-form-success role="status" hidden>
            Demo request accepted. No email was sent.
          </p>
          <Link className="auth-link" to="/login">
            Back to login
          </Link>
        </form>
      </div>
    </section>
  );
}

function AuthLayout({ mode }) {
  const login = mode === "login";
  return (
    <section className="auth-shell">
      <div className="auth-aside">
        <Link className="brand brand-light" to="/">
          <span className="brand-mark">
            M<span>+</span>
          </span>
          <span className="brand-name">
            MediBridge <small>INDIA</small>
          </span>
        </Link>
        <div>
          <p className="eyebrow eyebrow-light">
            <span />A clearer care journey
          </p>
          <h1>{login ? "Welcome back." : "Create your patient journey."}</h1>
          <p>
            Frontend demonstration only. No account is created and no
            credentials are transmitted.
          </p>
        </div>
        <div className="auth-trust">
          <ShieldCheck size={18} />
          <span>Medical decisions remain with qualified professionals.</span>
        </div>
      </div>
      <div className="auth-form-wrap">
        <form className="auth-form" data-demo-form>
          <h2>{login ? "Log in" : "Register"}</h2>
          <p>
            {login
              ? "Choose a demo role to preview the workspace."
              : "Create a demonstration profile."}
          </p>
          {!login && (
            <label>
              Full name
              <input name="name" required />
            </label>
          )}
          <label>
            Email address
            <input type="email" name="email" required />
          </label>
          <label>
            Password
            <span className="password-field">
              <input type="password" name="password" minLength="6" required />
              <button
                type="button"
                data-toggle-password
                aria-label="Show password"
              >
                <Eye size={17} />
              </button>
            </span>
          </label>
          {login && (
            <div className="form-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>
          )}
          <fieldset className="role-picker">
            <legend>Demo role</legend>
            {["Patient", "Hospital", "Admin"].map((role, index) => (
              <label key={role}>
                <input
                  type="radio"
                  name="role"
                  value={role.toLowerCase()}
                  defaultChecked={index === 0}
                />
                {role}
              </label>
            ))}
          </fieldset>
          <button className="button button-primary" type="submit">
            {login ? "Preview Login" : "Create Demo Account"}
            <ArrowUpRight size={16} />
          </button>
          <p className="form-success" data-form-success role="status" hidden>
            Frontend demonstration successful. No account or credentials were
            stored.
          </p>
          <p className="auth-switch">
            {login ? "New to MediBridge?" : "Already have an account?"}{" "}
            <Link to={login ? "/register" : "/login"}>
              {login ? "Create an account" : "Log in"}
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
