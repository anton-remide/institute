export default function SignupPage() {
  return (
    <div className="inst-page inst-auth inst-auth-signup">
      <header className="inst-page-header">
        <h1 className="inst-page-title">Sign up</h1>
        <p className="inst-page-subtitle">Placeholder signup form.</p>
      </header>

      <form className="inst-auth-form" action="#" method="post">
        <div className="inst-auth-field">
          <label htmlFor="inst-signup-name">Name</label>
          <input
            id="inst-signup-name"
            type="text"
            name="name"
            autoComplete="name"
            className="inst-auth-input"
          />
        </div>
        <div className="inst-auth-field">
          <label htmlFor="inst-signup-email">Email</label>
          <input
            id="inst-signup-email"
            type="email"
            name="email"
            autoComplete="email"
            className="inst-auth-input"
          />
        </div>
        <div className="inst-auth-field">
          <label htmlFor="inst-signup-password">Password</label>
          <input
            id="inst-signup-password"
            type="password"
            name="password"
            autoComplete="new-password"
            className="inst-auth-input"
          />
        </div>
        <button type="submit" className="inst-auth-submit">
          Create account
        </button>
      </form>
    </div>
  );
}
