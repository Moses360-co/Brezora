import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.scss";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (event) => {
    event.preventDefault();
    setError("");

    const adminEmail = "admin@brezora.com";
    const adminPassword = "Brezora@123";

    const normalizedEmail = email.trim().toLowerCase();

    if (
      normalizedEmail === adminEmail &&
      password === adminPassword
    ) {
      setIsLoading(true);

      localStorage.setItem("brezora_admin", "true");

      setTimeout(() => {
        navigate("/admin/dashboard", { replace: true });
      }, 400);
    } else {
      setError("Invalid email or password. Please try again.");
      setPassword("");
    }
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-decoration decoration-one" />
      <div className="admin-login-decoration decoration-two" />

      <section className="admin-login-card">
        {/* Logo */}
        <div className="admin-login-logo">
          <div className="admin-logo-icon">B</div>

          <h1>Brezora</h1>
          <p>Luxury Stays & Experiences</p>
        </div>

        {/* Heading */}
        <div className="admin-login-title">
          <span className="admin-welcome-label">
            WELCOME BACK
          </span>

          <h2>Admin Login</h2>

          <p>
            Sign in to manage your rooms and reservations.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin}>
          <div className="admin-input">
            <label htmlFor="admin-email">
              Email Address
            </label>

            <div className="admin-input-wrapper">
              <span className="admin-input-icon">✉</span>

              <input
                id="admin-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
                autoComplete="username"
                required
              />
            </div>
          </div>

          <div className="admin-input">
            <label htmlFor="admin-password">
              Password
            </label>

            <div className="admin-input-wrapper">
              <span className="admin-input-icon">♙</span>

              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div
              className="admin-login-error"
              role="alert"
              aria-live="polite"
            >
              <span>!</span>
              {error}
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="admin-login-button"
            disabled={isLoading}
          >
            <span>
              {isLoading ? "Signing in..." : "Sign In"}
            </span>

            {!isLoading && <span className="login-arrow">→</span>}
          </button>
        </form>

        {/* Footer */}
        <div className="admin-login-footer">
          <span className="security-icon">◆</span>
          Secure Admin Access
        </div>
      </section>

      <p className="admin-copyright">
        © {new Date().getFullYear()} Brezora. All rights reserved.
      </p>
    </main>
  );
}

export default AdminLogin;