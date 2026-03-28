export default function LoginPage() {
  return (
    <div className="inst-page inst-auth inst-auth-login">
      <header className="inst-page-header">
        <h1 className="inst-page-title">Log in</h1>
        <p className="inst-page-subtitle">Placeholder login form.</p>
      </header>

      <form className="inst-auth-form" action="#" method="post">
        <div className="inst-auth-field">
          <label htmlFor="inst-login-email">Email</label>
          <input
            id="inst-login-email"
            type="email"
            name="email"
            autoComplete="email"
            className="inst-auth-input"
          />
        </div>
        <div className="inst-auth-field">
          <label htmlFor="inst-login-password">Password</label>
          <input
            id="inst-login-password"
            type="password"
            name="password"
            autoComplete="current-password"
            className="inst-auth-input"
          />
        </div>
        <button type="submit" className="inst-auth-submit">
          Log in
        </button>
      </form>
    </div>
  );
}
