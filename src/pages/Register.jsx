import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate name length (2-50 characters)
    if (formData.name.length < 2 || formData.name.length > 50) {
      setError('Name must be between 2 and 50 characters');
      return;
    }

    // Validate password requirements (min 6 chars, uppercase, lowercase, number)
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;
    if (!passwordRegex.test(formData.password)) {
      setError('Password must be at least 6 characters and contain uppercase, lowercase, and a number');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      // eslint-disable-next-line no-unused-vars
      const { confirmPassword, ...registerData } = formData;
      await register(registerData);
      
      // Always show success message and redirect to login
      alert('Registration successful! Please check your email to verify your account before logging in.');
      navigate('/login');
    } catch (error) {
      setError(error.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '60vh', 
      padding: 'clamp(20px, 5vw, 48px)'
    }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '500px',
        background: 'var(--color-bg-white)',
        borderRadius: '12px',
        padding: 'clamp(30px, 5vw, 48px)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h2 className="font-primary" style={{ 
          fontSize: 'clamp(18px, 2.8vw, 24px)', 
          fontWeight: '600',
          color: 'var(--color-text-primary)',
          textAlign: 'center',
          marginBottom: 'clamp(16px, 2.5vw, 24px)'
        }}>
          Register for DataAugHub
        </h2>
        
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
              placeholder="Enter your name (2-50 characters)"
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
              placeholder="Enter your email"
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
            <label htmlFor="password" style={{
              display: 'block',
              marginBottom: '8px',
              fontFamily: 'Inter',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '600',
              color: 'var(--color-text-primary)'
            }}>Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Min 6 chars, include A-Z, a-z, 0-9"
              minLength="6"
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
            }}>Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="Confirm your password"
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
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        
        <div style={{ 
          marginTop: 'clamp(24px, 4vw, 32px)', 
          textAlign: 'center'
        }}>
          <p style={{ 
            fontFamily: 'Inter', 
            fontSize: 'clamp(13px, 2vw, 14px)', 
            color: 'var(--color-text-secondary)',
            margin: 0
          }}>
            Already have an account?{' '}
            <Link 
              to="/login" 
              style={{ 
                fontWeight: '600',
                color: 'var(--color-primary)',
                textDecoration: 'none'
              }}
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
