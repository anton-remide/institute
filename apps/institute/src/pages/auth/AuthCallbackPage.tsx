export default function AuthCallbackPage() {
  return (
    <div className="inst-page inst-auth inst-auth-callback">
      <header className="inst-page-header">
        <h1 className="inst-page-title">Processing authentication…</h1>
        <p className="inst-page-subtitle">
          Please wait while we complete your sign-in.
        </p>
      </header>

      <p className="inst-auth-callback-message" role="status" aria-live="polite">
        Processing authentication...
      </p>
    </div>
  );
}
