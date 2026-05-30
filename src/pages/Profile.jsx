import { useState, useEffect } from 'react';
import { useAuth } from '../context';
import { userService, authService } from '../services';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [verificationLoading, setVerificationLoading] = useState(false);
  const [verificationMessage, setVerificationMessage] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const data = await userService.updateProfile(formData);
      updateUser(data.data);
      setMessage('Profile updated successfully!');
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = (e) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordMessage('');

    // Validate password requirements
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordRegex.test(passwordData.newPassword)) {
      setPasswordError('Password must be at least 6 characters and contain uppercase, lowercase, and a number');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    setPasswordLoading(true);

    try {
      await authService.updatePassword(
        passwordData.currentPassword,
        passwordData.newPassword
      );
      setPasswordMessage('Password updated successfully!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      setPasswordError(error.response?.data?.error || 'Failed to update password');
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleResendVerification = async () => {
    setVerificationLoading(true);
    setVerificationMessage('');

    try {
      await authService.resendVerificationEmail(user.email);
      setVerificationMessage('Verification email sent! Please check your inbox.');
    } catch (error) {
      setVerificationMessage(error.response?.data?.error || 'Failed to send verification email');
    } finally {
      setVerificationLoading(false);
    }
  };

  return (
    <div style={{ 
      padding: 'clamp(20px, 4vw, 40px)',
      maxWidth: '1400px',
      margin: '0 auto'
    }}>
      <header style={{ 
        marginBottom: 'clamp(16px, 2.5vw, 24px)'
      }}>
        <h1 style={{ 
          fontFamily: 'Inter',
          fontSize: 'clamp(18px, 2.8vw, 26px)',
          fontWeight: '600',
          color: 'var(--color-text-primary)',
          margin: 0
        }}>
          My Profile
        </h1>
      </header>

      <div style={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))',
        gap: 'clamp(20px, 4vw, 40px)'
      }}>
        <div style={{
          background: 'var(--color-bg-white)',
          borderRadius: '12px',
          padding: 'clamp(24px, 4vw, 40px)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            fontFamily: 'Inter',
            fontSize: 'clamp(18px, 2.5vw, 22px)',
            fontWeight: '600',
            color: 'var(--color-text-primary)',
            marginBottom: 'clamp(16px, 2vw, 24px)'
          }}>Profile Information</h2>
          {message && (
            <div style={{
              background: '#d4edda',
              border: '1px solid #c3e6cb',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '20px',
              color: '#155724',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontFamily: 'Inter'
            }}>
              {message}
            </div>
          )}
          {error && (
            <div style={{
              background: '#fee',
              border: '1px solid #fcc',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '20px',
              color: '#c33',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontFamily: 'Inter'
            }}>
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(16px, 3vw, 20px)' }}>
            <div>
              <label htmlFor="name" style={{
                display: 'block',
                marginBottom: '8px',
                fontFamily: 'Inter',
                fontSize: 'clamp(13px, 2vw, 14px)',
                fontWeight: '600',
                color: 'var(--color-text-primary)'
              }}>Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                minLength="2"
                maxLength="50"
                style={{
                  width: '100%',
                  padding: 'clamp(10px, 2vw, 12px)',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: 'clamp(14px, 2vw, 16px)',
                  fontFamily: 'Inter',
                  outline: 'none'
                }}
              />
            </div>
            <div>
              <label htmlFor="email" style={{
                display: 'block',
                marginBottom: '8px',
                fontFamily: 'Inter',
                fontSize: 'clamp(13px, 2vw, 14px)',
                fontWeight: '600',
                color: 'var(--color-text-primary)'
              }}>Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: 'clamp(10px, 2vw, 12px)',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: 'clamp(14px, 2vw, 16px)',
                  fontFamily: 'Inter',
                  outline: 'none'
                }}
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              style={{
                width: '100%',
                padding: 'clamp(12px, 2vw, 14px)',
                background: loading ? '#ccc' : '#000100',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                fontSize: 'clamp(14px, 2vw, 16px)',
                fontFamily: 'Inter',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background 0.2s'
              }}
            >
              {loading ? 'Updating...' : 'Update Profile'}
            </button>
          </form>
        </div>

        <div style={{
          background: 'var(--color-bg-white)',
          borderRadius: '12px',
          padding: 'clamp(24px, 4vw, 40px)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            fontFamily: 'Inter',
            fontSize: 'clamp(20px, 3vw, 28px)',
            fontWeight: '600',
            color: 'var(--color-text-primary)',
            marginBottom: 'clamp(20px, 3vw, 30px)'
          }}>
            Change Password
          </h2>
          {passwordMessage && (
            <div style={{
              background: '#d4edda',
              border: '1px solid #c3e6cb',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '20px',
              color: '#155724',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontFamily: 'Inter'
            }}>
              {passwordMessage}
            </div>
          )}
          {passwordError && (
            <div style={{
              background: '#fee',
              border: '1px solid #fcc',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '20px',
              color: '#c33',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontFamily: 'Inter'
            }}>
              {passwordError}
            </div>
          )}
          
          <form onSubmit={handlePasswordSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(16px, 3vw, 20px)' }}>
            <div>
              <label htmlFor="currentPassword" style={{
                display: 'block',
                marginBottom: '8px',
                fontFamily: 'Inter',
                fontSize: 'clamp(13px, 2vw, 14px)',
                fontWeight: '600',
                color: 'var(--color-text-primary)'
              }}>Current Password</label>
              <input
                type="password"
                id="currentPassword"
                name="currentPassword"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                required
                style={{
                  width: '100%',
                  padding: 'clamp(10px, 2vw, 12px)',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: 'clamp(14px, 2vw, 16px)',
                  fontFamily: 'Inter',
                  outline: 'none'
                }}
              />
            </div>
            <div>
              <label htmlFor="newPassword" style={{
                display: 'block',
                marginBottom: '8px',
                fontFamily: 'Inter',
                fontSize: 'clamp(13px, 2vw, 14px)',
                fontWeight: '600',
                color: 'var(--color-text-primary)'
              }}>New Password</label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                required
                minLength="6"
                placeholder="Min 6 chars, include A-Z, a-z, 0-9"
                style={{
                  width: '100%',
                  padding: 'clamp(10px, 2vw, 12px)',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: 'clamp(14px, 2vw, 16px)',
                  fontFamily: 'Inter',
                  outline: 'none'
                }}
              />
              <p style={{ 
                fontFamily: 'Inter', 
                fontSize: 'clamp(11px, 1.5vw, 12px)', 
                marginTop: '6px',
                color: 'var(--color-text-gray)'
              }}>
                Must contain uppercase, lowercase, and number
              </p>
            </div>
            <div>
              <label htmlFor="confirmPassword" style={{
                display: 'block',
                marginBottom: '8px',
                fontFamily: 'Inter',
                fontSize: 'clamp(13px, 2vw, 14px)',
                fontWeight: '600',
                color: 'var(--color-text-primary)'
              }}>Confirm New Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                required
                style={{
                  width: '100%',
                  padding: 'clamp(10px, 2vw, 12px)',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: 'clamp(14px, 2vw, 16px)',
                  fontFamily: 'Inter',
                  outline: 'none'
                }}
              />
            </div>
            <button 
              type="submit" 
              disabled={passwordLoading}
              style={{
                width: '100%',
                padding: 'clamp(12px, 2vw, 14px)',
                background: passwordLoading ? '#ccc' : '#000100',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                fontSize: 'clamp(14px, 2vw, 16px)',
                fontFamily: 'Inter',
                fontWeight: '600',
                cursor: passwordLoading ? 'not-allowed' : 'pointer',
                transition: 'background 0.2s'
              }}
            >
              {passwordLoading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>

        <div style={{
          background: 'var(--color-bg-white)',
          borderRadius: '12px',
          padding: 'clamp(24px, 4vw, 40px)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{
            fontFamily: 'Inter',
            fontSize: 'clamp(20px, 3vw, 28px)',
            fontWeight: '600',
            color: 'var(--color-text-primary)',
            marginBottom: 'clamp(20px, 3vw, 30px)'
          }}>
            Account Information
          </h2>
          
          {verificationMessage && (
            <div style={{
              background: verificationMessage.includes('sent') ? '#d4edda' : '#fee',
              border: verificationMessage.includes('sent') ? '1px solid #c3e6cb' : '1px solid #fcc',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '20px',
              color: verificationMessage.includes('sent') ? '#155724' : '#c33',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontFamily: 'Inter'
            }}>
              {verificationMessage}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(12px, 2vw, 16px)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <strong style={{ 
                fontFamily: 'Inter', 
                fontSize: 'clamp(13px, 2vw, 14px)',
                color: 'var(--color-text-primary)' 
              }}>Account Status:</strong>
              <span style={{
                padding: '4px 12px',
                borderRadius: '12px',
                fontSize: 'clamp(11px, 1.5vw, 12px)',
                fontFamily: 'Inter',
                fontWeight: '600',
                background: user?.isEmailVerified ? '#d4edda' : '#fff3cd',
                color: user?.isEmailVerified ? '#155724' : '#856404'
              }}>
                {user?.isEmailVerified ? 'Verified' : 'Unverified'}
              </span>
            </div>
            
            {!user?.isEmailVerified && (
              <div style={{
                background: '#fff3cd',
                border: '1px solid #ffeeba',
                borderRadius: '8px',
                padding: '12px 16px',
                marginTop: '8px'
              }}>
                <p style={{ 
                  fontFamily: 'Inter', 
                  fontSize: 'clamp(12px, 1.8vw, 13px)',
                  color: '#856404',
                  marginBottom: '12px',
                  lineHeight: '1.5'
                }}>
                  Your email is not verified. Please check your inbox for the verification email.
                </p>
                <button
                  onClick={handleResendVerification}
                  disabled={verificationLoading}
                  style={{
                    padding: 'clamp(8px, 1.5vw, 10px) clamp(16px, 2vw, 20px)',
                    background: verificationLoading ? '#ccc' : '#94C5CC',
                    color: '#F8F8F8',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: 'clamp(12px, 1.8vw, 13px)',
                    fontFamily: 'Inter',
                    fontWeight: '600',
                    cursor: verificationLoading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => !verificationLoading && (e.currentTarget.style.background = '#7fb3ba')}
                  onMouseLeave={(e) => !verificationLoading && (e.currentTarget.style.background = '#94C5CC')}
                >
                  {verificationLoading ? 'Sending...' : 'Resend Verification Email'}
                </button>
              </div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <strong style={{ 
                fontFamily: 'Inter', 
                fontSize: 'clamp(13px, 2vw, 14px)',
                color: 'var(--color-text-primary)' 
              }}>Member Since:</strong>
              <span style={{ 
                fontFamily: 'Inter', 
                fontSize: 'clamp(13px, 2vw, 14px)', 
                color: 'var(--color-text-secondary)' 
              }}>
                {new Date(user?.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <strong style={{ 
                fontFamily: 'Inter', 
                fontSize: 'clamp(13px, 2vw, 14px)',
                color: 'var(--color-text-primary)' 
              }}>Role:</strong>
              <span style={{ 
                fontFamily: 'Inter', 
                fontSize: 'clamp(13px, 2vw, 14px)', 
                color: 'var(--color-text-secondary)',
                textTransform: 'capitalize'
              }}>
                {user?.role}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
