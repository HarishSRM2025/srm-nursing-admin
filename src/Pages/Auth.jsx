import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import { MdLockOutline, MdMailOutline, MdVisibility, MdVisibilityOff, MdArrowForward, MdAdminPanelSettings } from 'react-icons/md';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.from?.pathname || '/dashboard';

  React.useEffect(() => {
    if (isAuthenticated) navigate(destination, { replace: true });
  }, [isAuthenticated, navigate, destination]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);
    if (result.success) navigate(destination, { replace: true });
    else setError(result.error || 'Invalid email or password.');
  };

  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: 'linear-gradient(135deg,#1e1b4b,#311042 55%,#0f172a)' }}>
      <section style={{ width: '100%', maxWidth: 440, background: '#fff', borderRadius: 22, padding: '36px 32px', boxShadow: '0 25px 60px #0005' }}>
        <header style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{ width: 60, height: 60, margin: '0 auto 14px', borderRadius: 16, display: 'grid', placeItems: 'center', color: 'white', fontSize: 30, background: 'linear-gradient(135deg,var(--primary),#7c3aed)' }}><MdAdminPanelSettings /></div>
          <h1 style={{ margin: 0, fontSize: 22, color: '#1e293b' }}>SRM College of Nursing</h1>
          <p style={{ margin: '6px 0 0', color: '#64748b', fontSize: 13 }}>Administrative Control Panel</p>
        </header>
        {error && <div role="alert" style={{ padding: 12, marginBottom: 18, borderRadius: 10, color: '#b91c1c', background: '#fee2e2', fontSize: 13 }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', marginBottom: 6, color: '#475569', fontWeight: 700, fontSize: 12 }}>Email address</label>
          <div style={{ position: 'relative', marginBottom: 18 }}>
            <MdMailOutline style={{ position: 'absolute', left: 13, top: 12, color: '#94a3b8', fontSize: 20 }} />
            <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@srmnursing.edu.in" style={{ width: '100%', boxSizing: 'border-box', padding: '12px 14px 12px 42px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 14 }} />
          </div>
          <label style={{ display: 'block', marginBottom: 6, color: '#475569', fontWeight: 700, fontSize: 12 }}>Password</label>
          <div style={{ position: 'relative', marginBottom: 22 }}>
            <MdLockOutline style={{ position: 'absolute', left: 13, top: 12, color: '#94a3b8', fontSize: 20 }} />
            <input type={showPassword ? 'text' : 'password'} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" style={{ width: '100%', boxSizing: 'border-box', padding: '12px 42px', borderRadius: 10, border: '1.5px solid #e2e8f0', fontSize: 14 }} />
            <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', top: 9, right: 10, padding: 4, border: 0, background: 'transparent', color: '#64748b', fontSize: 20, cursor: 'pointer' }}>{showPassword ? <MdVisibilityOff /> : <MdVisibility />}</button>
          </div>
          <button type="submit" disabled={submitting} style={{ width: '100%', padding: 13, border: 0, borderRadius: 10, color: '#fff', background: 'linear-gradient(135deg,var(--primary),#7c3aed)', fontWeight: 700, fontSize: 15, cursor: submitting ? 'wait' : 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
            {submitting ? 'Signing in…' : 'Sign in to dashboard'} {!submitting && <MdArrowForward />}
          </button>
        </form>
        <p style={{ margin: '22px 0 0', paddingTop: 16, borderTop: '1px solid #f1f5f9', textAlign: 'center', color: '#64748b', fontSize: 12 }}>Protected administrator session</p>
      </section>
    </main>
  );
}
