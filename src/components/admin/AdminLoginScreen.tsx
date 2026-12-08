import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
  Globe,
  KeyRound
} from 'lucide-react';
import { loginAdmin } from '../../services/adminAuth';
import { HexaLearnLogo } from '../ui/HexaLearnLogo';

interface AdminLoginScreenProps {
  onLoginSuccess: () => void;
  onNavigatePublic?: (route: string) => void;
}

export const AdminLoginScreen: React.FC<AdminLoginScreenProps> = ({
  onLoginSuccess,
  onNavigatePublic
}) => {
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [attemptsCount, setAttemptsCount] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!usernameOrEmail.trim() || !password) {
      setErrorMessage('Please enter both administrative username/email and password.');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await loginAdmin(usernameOrEmail, password);

      if (result.success) {
        setIsSubmitting(false);
        onLoginSuccess();
      } else {
        setIsSubmitting(false);
        setAttemptsCount(prev => prev + 1);
        setErrorMessage(
          result.error ||
          'Access Denied: Invalid credentials. Unauthorized access attempts are monitored under ISO/IEC 27001:2022 security policies.'
        );
      }
    } catch {
      setIsSubmitting(false);
      setAttemptsCount(prev => prev + 1);
      setErrorMessage(
        'Access Denied: Invalid credentials. Unauthorized access attempts are monitored under ISO/IEC 27001:2022 security policies.'
      );
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#020b1e',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "var(--font-sans, 'Inter', -apple-system, sans-serif)"
      }}
    >
      {/* Background Cyber Grid & Ambient Radial Glows */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 50% 20%, rgba(103, 200, 74, 0.12) 0%, transparent 60%),
            radial-gradient(circle at 80% 80%, rgba(0, 210, 212, 0.08) 0%, transparent 50%),
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 32px 32px, 32px 32px',
          pointerEvents: 'none'
        }}
      />

      {/* Main Authentication Card */}
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          backgroundColor: '#0a1329',
          borderRadius: '20px',
          border: '1.5px solid rgba(0, 210, 212, 0.3)',
          boxShadow: '0 25px 65px rgba(0, 0, 0, 0.7), 0 0 45px rgba(0, 210, 212, 0.12)',
          padding: 'clamp(2rem, 5vw, 2.75rem)',
          position: 'relative',
          zIndex: 10
        }}
      >
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
            <HexaLearnLogo variant="light" height={44} />
          </div>

          {/* Security Eyebrow */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.70rem',
              fontWeight: 800,
              padding: '0.25rem 0.75rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(103, 200, 74, 0.12)',
              color: 'var(--brand-accent-vibrant, #67C84A)',
              border: '1px solid rgba(103, 200, 74, 0.35)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '0.75rem'
            }}
          >
            <ShieldCheck size={12} color="#67C84A" />
            <span>CONTROL CENTER ACCESS GATE</span>
          </div>

          <h1
            style={{
              fontSize: '1.55rem',
              fontWeight: 800,
              color: '#ffffff',
              margin: '0 0 0.4rem',
              letterSpacing: '-0.025em'
            }}
          >
            HexaLearn Control Center
          </h1>
          <p
            style={{
              fontSize: '0.85rem',
              color: '#94a3b8',
              margin: 0,
              lineHeight: 1.5
            }}
          >
            Restricted administrative governance, operational command &amp; release pipeline
          </p>
        </div>

        {/* Error Alert Box */}
        {errorMessage && (
          <div
            role="alert"
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.65rem',
              padding: '0.85rem 1rem',
              borderRadius: '10px',
              backgroundColor: 'rgba(239, 68, 68, 0.12)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              color: '#fca5a5',
              fontSize: '0.82rem',
              lineHeight: 1.5,
              marginBottom: '1.5rem',
              animation: 'fadeIn 0.25s ease'
            }}
          >
            <AlertCircle size={16} color="#ef4444" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ display: 'block', color: '#f87171', marginBottom: '0.15rem' }}>
                Authentication Failed
              </strong>
              <span>{errorMessage}</span>
              {attemptsCount >= 2 && (
                <div style={{ marginTop: '0.4rem', fontSize: '0.75rem', color: '#cbd5e1' }}>
                  Security Notice: Repeated failed attempts trigger automated forensic audit alerts.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Username / Email Field */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label
              htmlFor="admin-username"
              style={{
                display: 'block',
                fontSize: '0.80rem',
                fontWeight: 700,
                color: '#cbd5e1',
                marginBottom: '0.45rem',
                letterSpacing: '0.02em'
              }}
            >
              Administrator Username or Corporate Email
            </label>
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  pointerEvents: 'none'
                }}
              >
                <User size={16} />
              </div>
              <input
                id="admin-username"
                type="text"
                value={usernameOrEmail}
                onChange={(e) => setUsernameOrEmail(e.target.value)}
                placeholder="Enter username or email"
                autoComplete="username"
                autoFocus
                required
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem 0.75rem 2.45rem',
                  borderRadius: '10px',
                  backgroundColor: '#050a16',
                  border: '1.5px solid rgba(255, 255, 255, 0.12)',
                  color: '#ffffff',
                  fontSize: '0.90rem',
                  outline: 'none',
                  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-cyan-300, #00d2d4)';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0, 210, 212, 0.15)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          {/* Password Field */}
          <div style={{ marginBottom: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
              <label
                htmlFor="admin-password"
                style={{
                  fontSize: '0.80rem',
                  fontWeight: 700,
                  color: '#cbd5e1',
                  letterSpacing: '0.02em'
                }}
              >
                Security Password
              </label>
              <span
                style={{
                  fontSize: '0.70rem',
                  fontWeight: 700,
                  color: '#00d2d4',
                  letterSpacing: '0.04em'
                }}
              >
                256-BIT ENCRYPTED
              </span>
            </div>
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  pointerEvents: 'none'
                }}
              >
                <Lock size={16} />
              </div>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
                required
                style={{
                  width: '100%',
                  padding: '0.75rem 2.65rem 0.75rem 2.45rem',
                  borderRadius: '10px',
                  backgroundColor: '#050a16',
                  border: '1.5px solid rgba(255, 255, 255, 0.12)',
                  color: '#ffffff',
                  fontSize: '0.90rem',
                  outline: 'none',
                  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-cyan-300, #00d2d4)';
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0, 210, 212, 0.15)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  padding: '2px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary"
            style={{
              width: '100%',
              padding: '0.85rem 1.5rem',
              fontSize: '15.2px',
              fontWeight: 700,
              borderRadius: '9999px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.55rem',
              cursor: isSubmitting ? 'wait' : 'pointer',
              opacity: isSubmitting ? 0.8 : 1,
              boxShadow: '0 8px 24px rgba(62, 143, 42, 0.35)',
              marginBottom: '1.25rem'
            }}
          >
            {isSubmitting ? (
              <>
                <KeyRound size={16} style={{ animation: 'spin 1s linear infinite' }} />
                <span>Verifying credentials...</span>
              </>
            ) : (
              <>
                <ShieldCheck size={16} />
                <span>Sign in to Control Center</span>
                <ArrowRight size={15} />
              </>
            )}
          </button>
        </form>

        {/* Public Website Return */}
        <div style={{ textAlign: 'center', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <button
            type="button"
            onClick={() => onNavigatePublic ? onNavigatePublic('/') : (window.location.href = '/')}
            style={{
              background: 'none',
              border: 'none',
              color: '#94a3b8',
              fontSize: '0.80rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.4rem 0.8rem',
              borderRadius: '6px',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#ffffff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#94a3b8'; }}
          >
            <Globe size={14} color="#00d2d4" />
            <span>Return to Public Website</span>
          </button>
        </div>
      </div>

      {/* Security Governance Footer Notice */}
      <div
        style={{
          marginTop: '1.75rem',
          textAlign: 'center',
          maxWidth: '520px',
          fontSize: '0.74rem',
          color: '#64748b',
          lineHeight: 1.6,
          zIndex: 10
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
          <ShieldAlert size={12} color="#67C84A" />
          <strong style={{ color: '#94a3b8' }}>ISO/IEC 27001:2022 Verified Infrastructure</strong>
        </div>
        <span>
          Access to this management interface is strictly monitored and limited to authenticated HexaLearn personnel.
        </span>
      </div>
    </div>
  );
};
export default AdminLoginScreen;
