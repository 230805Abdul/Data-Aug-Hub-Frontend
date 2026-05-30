import { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { authService } from '../services';

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('loading'); // loading, success, error
  const [message, setMessage] = useState('');
  const verificationAttempted = useRef(false);

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        setStatus('error');
        setMessage('No verification token provided');
        return;
      }

      // Prevent duplicate requests in React Strict Mode
      if (verificationAttempted.current) {
        return;
      }
      verificationAttempted.current = true;

      try {
        const response = await authService.verifyEmail(token);
        setStatus('success');
        setMessage(response.message || 'Email verified successfully!');
        
        // Redirect to dashboard after 3 seconds
        setTimeout(() => {
          navigate('/dashboard');
        }, 3000);
      } catch (err) {
        setStatus('error');
        setMessage(err.response?.data?.error || 'Email verification failed. The link may be invalid or expired.');
      }
    };

    verifyEmail();
  }, [token, navigate]);

  if (status === 'loading') {
    return (
      <div style={{ 
        backgroundColor: '#F8F8F8', 
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(20px, 4vw, 40px)'
      }}>
        <div style={{
          background: '#FFFFFF',
          borderRadius: '12px',
          padding: 'clamp(30px, 5vw, 60px)',
          maxWidth: '500px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ marginBottom: '24px' }}>
            <div style={{
              width: '64px',
              height: '64px',
              margin: '0 auto',
              border: '4px solid #B4D2E7',
              borderTop: '4px solid #94C5CC',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
          </div>
          <h1 className="font-primary" style={{ 
            fontSize: 'clamp(22px, 3vw, 32px)', 
            fontWeight: '600',
            color: '#030303',
            marginBottom: '16px'
          }}>
            Verifying Your Email...
          </h1>
          <p className="font-secondary" style={{ 
            fontSize: 'clamp(14px, 2vw, 16px)',
            color: '#000100',
            lineHeight: '1.6'
          }}>
            Please wait while we verify your email address.
          </p>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div style={{ 
        backgroundColor: '#F8F8F8', 
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(20px, 4vw, 40px)'
      }}>
        <div style={{
          background: '#FFFFFF',
          borderRadius: '12px',
          padding: 'clamp(30px, 5vw, 60px)',
          maxWidth: '500px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ marginBottom: '24px' }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" style={{ margin: '0 auto' }}>
              <circle cx="12" cy="12" r="10" stroke="#94C5CC" strokeWidth="2" fill="none"/>
              <path d="M8 12L11 15L16 9" stroke="#94C5CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="font-primary" style={{ 
            fontSize: 'clamp(22px, 3vw, 32px)', 
            fontWeight: '600',
            color: '#030303',
            marginBottom: '16px'
          }}>
            Email Verified!
          </h1>
          <p className="font-secondary" style={{ 
            fontSize: 'clamp(14px, 2vw, 16px)',
            color: '#000100',
            lineHeight: '1.6',
            marginBottom: '8px'
          }}>
            {message}
          </p>
          <p className="font-secondary" style={{ 
            fontSize: 'clamp(13px, 1.5vw, 15px)',
            color: '#000100',
            opacity: '0.7',
            marginBottom: '24px'
          }}>
            Redirecting to dashboard...
          </p>
          <Link 
            to="/dashboard"
            style={{
              display: 'inline-block',
              padding: 'clamp(10px, 1.5vw, 14px) clamp(24px, 3vw, 36px)',
              background: '#94C5CC',
              color: '#F8F8F8',
              borderRadius: '8px',
              textDecoration: 'none',
              fontFamily: 'Inter',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: '500',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#7fb3ba'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#94C5CC'}
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // Error state
  return (
    <div style={{ 
      backgroundColor: '#F8F8F8', 
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'clamp(20px, 4vw, 40px)'
    }}>
      <div style={{
        background: '#FFFFFF',
        borderRadius: '12px',
        padding: 'clamp(30px, 5vw, 60px)',
        maxWidth: '500px',
        width: '100%',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ marginBottom: '24px' }}>
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" style={{ margin: '0 auto' }}>
            <circle cx="12" cy="12" r="10" stroke="#c33" strokeWidth="2" fill="none"/>
            <path d="M15 9L9 15M9 9L15 15" stroke="#c33" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
        <h1 className="font-primary" style={{ 
          fontSize: 'clamp(22px, 3vw, 32px)', 
          fontWeight: '600',
          color: '#030303',
          marginBottom: '16px'
        }}>
          Verification Failed
        </h1>
        <p className="font-secondary" style={{ 
          fontSize: 'clamp(14px, 2vw, 16px)',
          color: '#c33',
          lineHeight: '1.6',
          marginBottom: '24px'
        }}>
          {message}
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link 
            to="/login"
            style={{
              display: 'inline-block',
              padding: 'clamp(10px, 1.5vw, 14px) clamp(24px, 3vw, 36px)',
              background: '#94C5CC',
              color: '#F8F8F8',
              borderRadius: '8px',
              textDecoration: 'none',
              fontFamily: 'Inter',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: '500',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#7fb3ba'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#94C5CC'}
          >
            Go to Login
          </Link>
          <Link 
            to="/"
            style={{
              display: 'inline-block',
              padding: 'clamp(10px, 1.5vw, 14px) clamp(24px, 3vw, 36px)',
              background: '#B4D2E7',
              color: '#030303',
              borderRadius: '8px',
              textDecoration: 'none',
              fontFamily: 'Inter',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: '500',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#a3c4d8'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#B4D2E7'}
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
