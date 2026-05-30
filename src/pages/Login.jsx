import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
    setLoading(true);

    try {
      await login(formData);
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.error || 'Login failed. Please try again.');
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
          Login to DataAugHub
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
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(20px, 3vw, 24px)' }}>
          <div>
            <label htmlFor="email" className="form-label" style={{
              display: 'block',
              marginBottom: '8px',
              fontFamily: 'Inter',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '600',
              color: 'var(--color-text-primary)'
            }}>
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              className="form-input"
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px)',
                borderRadius: '8px',
                border: '1px solid #ddd',
                fontSize: 'clamp(14px, 2vw, 16px)',
                fontFamily: 'Inter',
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
            />
          </div>
          
          <div>
            <label htmlFor="password" className="form-label" style={{
              display: 'block',
              marginBottom: '8px',
              fontFamily: 'Inter',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '600',
              color: 'var(--color-text-primary)'
            }}>
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              className="form-input"
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px)',
                borderRadius: '8px',
                border: '1px solid #ddd',
                fontSize: 'clamp(14px, 2vw, 16px)',
                fontFamily: 'Inter',
                outline: 'none',
                transition: 'border-color 0.2s'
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
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <div style={{ 
          marginTop: 'clamp(24px, 4vw, 32px)', 
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          <Link 
            to="/forgot-password" 
            style={{ 
              color: 'var(--color-primary)',
              textDecoration: 'none',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontFamily: 'Inter'
            }}
          >
            Forgot Password?
          </Link>
          <p style={{ 
            fontFamily: 'Inter', 
            fontSize: 'clamp(13px, 2vw, 14px)', 
            color: 'var(--color-text-secondary)',
            margin: 0
          }}>
            Don't have an account?{' '}
            <Link 
              to="/register" 
              style={{ 
                fontWeight: '600',
                color: 'var(--color-primary)',
                textDecoration: 'none'
              }}
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
