import React, { useState } from 'react';
import { Mail, Phone } from 'lucide-react';

const SignInView = ({ onNavigate }) => {
  const [email, setEmail] = useState('');

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-white)', padding: '24px' }}>
      
      {/* Top Section - Logo */}
      <div style={{ flex: '0.3', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '32px' }}>
        <h1 style={{ fontFamily: 'var(--font-sans)', fontWeight: 800, letterSpacing: '-0.02em', fontSize: '28px', color: 'var(--nykaa-pink)' }}>
          NYKAA <span style={{ fontWeight: 400 }}>AI</span>
        </h1>
      </div>

      {/* Middle Section - Setup */}
      <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <button className="btn-outline">
          <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>
        
        <button className="btn-outline">
          <Phone size={20} />
          Continue with Phone
        </button>

        <div style={{ display: 'flex', alignItems: 'center', margin: '16px 0' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
          <span style={{ fontSize: '11px', color: 'var(--text-light-gray)', padding: '0 12px' }}>or</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
        </div>

        <div style={{ position: 'relative' }}>
          <Mail size={18} style={{ position: 'absolute', left: '16px', top: '15px', color: 'var(--text-gray)' }} />
          <input 
            type="email" 
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ 
              width: '100%', 
              height: '48px', 
              borderRadius: 'var(--radius-standard)', 
              border: '1px solid var(--border-color)',
              padding: '0 16px 0 44px',
              fontSize: '16px',
              fontFamily: 'var(--font-sans)',
              outline: 'none'
            }}
          />
        </div>

        <button className="btn-primary flex-row justify-center" onClick={() => onNavigate('avatar')} style={{ marginTop: '8px' }}>
          Sign In
        </button>

        <p style={{ textAlign: 'center', fontSize: '13px', marginTop: '16px' }}>
          New here? <span className="link-underline" style={{ fontSize: '13px', cursor: 'pointer' }}>Create account</span>
        </p>

      </div>

      <div style={{ paddingBottom: '16px', textAlign: 'center' }}>
        <p style={{ fontSize: '11px', color: 'var(--text-light-gray)' }}>
          By continuing you agree to Nykaa's Terms & Privacy Policy
        </p>
      </div>

    </div>
  );
};

export default SignInView;
