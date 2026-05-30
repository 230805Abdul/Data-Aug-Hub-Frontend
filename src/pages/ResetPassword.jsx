import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { authService } from '../services';

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await authService.resetPassword(token, password);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to reset password. Token may be invalid or expired.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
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
              <path d="M20 6L9 17L4 12" stroke="#94C5CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="font-primary" style={{ 
            fontSize: 'clamp(22px, 3vw, 32px)', 
            fontWeight: '600',
            color: '#030303',
            marginBottom: '16px'
          }}>
            Password Reset Successful!
          </h1>
          <p className="font-secondary" style={{ 
            fontSize: 'clamp(14px, 2vw, 16px)',
            color: '#000100',
            lineHeight: '1.6',
            marginBottom: '8px'
          }}>
            Your password has been successfully reset.
          </p>
          <p className="font-secondary" style={{ 
            fontSize: 'clamp(13px, 1.5vw, 15px)',
            color: '#000100',
            opacity: '0.7'
          }}>
            Redirecting to login page...
          </p>
        </div>
      </div>
    );
  }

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
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}>
        <h1 className="font-primary" style={{ 
          fontSize: 'clamp(24px, 3vw, 36px)', 
          fontWeight: '600',
          color: '#030303',
          marginBottom: '12px',
          textAlign: 'center'
        }}>
          Reset Password
        </h1>
        
        <p className="font-secondary" style={{ 
          fontSize: 'clamp(14px, 2vw, 16px)',
          color: '#000100',
          textAlign: 'center',
          marginBottom: '32px',
          lineHeight: '1.6'
        }}>
          Enter your new password below.
        </p>

        {error && (
          <div style={{
            background: '#fee',
            border: '1px solid #fcc',
            borderRadius: '6px',
            padding: '12px 16px',
            marginBottom: '20px'
          }}>
            <p className="font-secondary" style={{ 
              fontSize: 'clamp(13px, 1.5vw, 14px)',
              color: '#c33',
              margin: 0
            }}>
              {error}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label className="font-secondary" style={{ 
              display: 'block',
              fontSize: 'clamp(13px, 1.5vw, 15px)',
              fontWeight: '500',
              color: '#030303',
              marginBottom: '8px'
            }}>
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength="6"
              placeholder="Enter new password"
              style={{
                width: '100%',
                padding: 'clamp(10px, 1.5vw, 14px) clamp(12px, 2vw, 16px)',
                fontSize: 'clamp(14px, 2vw, 16px)',
                border: '1px solid #B4D2E7',
                borderRadius: '8px',
                fontFamily: 'Inter',
                color: '#030303',
                outline: 'none',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = '#94C5CC'}
              onBlur={(e) => e.currentTarget.style.borderColor = '#B4D2E7'}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label className="font-secondary" style={{ 
              display: 'block',
              fontSize: 'clamp(13px, 1.5vw, 15px)',
              fontWeight: '500',
              color: '#030303',
              marginBottom: '8px'
            }}>
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength="6"
              placeholder="Confirm new password"
              style={{
                width: '100%',
                padding: 'clamp(10px, 1.5vw, 14px) clamp(12px, 2vw, 16px)',
                fontSize: 'clamp(14px, 2vw, 16px)',
                border: '1px solid #B4D2E7',
                borderRadius: '8px',
                fontFamily: 'Inter',
                color: '#030303',
                outline: 'none',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = '#94C5CC'}
              onBlur={(e) => e.currentTarget.style.borderColor = '#B4D2E7'}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: 'clamp(12px, 2vw, 16px)',
              background: loading ? '#A1A6B4' : '#94C5CC',
              color: '#F8F8F8',
              border: 'none',
              borderRadius: '8px',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: '600',
              fontFamily: 'Inter',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              marginBottom: '20px'
            }}
            onMouseEnter={(e) => !loading && (e.currentTarget.style.background = '#7fb3ba')}
            onMouseLeave={(e) => !loading && (e.currentTarget.style.background = '#94C5CC')}
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>

          <div style={{ textAlign: 'center' }}>
            <Link 
              to="/login"
              className="font-secondary"
              style={{ 
                color: '#94C5CC',
                fontSize: 'clamp(13px, 1.5vw, 15px)',
                textDecoration: 'none',
                fontWeight: '500',
                transition: 'color 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#7fb3ba'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#94C5CC'}
            >
              Back to Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
