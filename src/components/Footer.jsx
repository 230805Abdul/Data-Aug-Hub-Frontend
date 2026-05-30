import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Footer = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isVerySmall = windowWidth < 400;
  
  return (
    <footer style={{ 
      backgroundColor: '#000100',
      padding: isVerySmall ? '10px 10px' : isMobile ? '12px 12px' : '14px 24px',
      marginTop: 'auto',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      <div style={{ 
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: isMobile ? 'flex-start' : 'center',
        justifyContent: isMobile ? 'flex-start' : 'space-between',
        width: '100%',
        gap: isMobile ? '12px' : '0'
      }}>
        {/* Logo/Brand */}
        <div style={{ display: 'flex', alignItems: 'center', cursor:'pointer' }}>
          <h3 className="font-primary" style={{ 
            fontSize: isVerySmall ? '12px' : isMobile ? '13px' : '14px', 
            fontWeight: '400',
            color: '#FFFFFF',
            margin: 0,
            letterSpacing: '0.3px'
          }}>
            DataAug Hub
          </h3>
        </div>

        {/* Navigation Links */}
        <nav style={{ 
          display: 'flex', 
          gap: isVerySmall ? '6px' : isMobile ? '8px' : windowWidth < 1024 ? '20px' : '80px',
          alignItems: 'center',
          flexWrap: isMobile ? 'wrap' : 'nowrap',
          width: isMobile ? '100%' : 'auto'
        }}>
          {[
            { to: '/', label: 'Home' },
            { to: '/datasets', label: 'Datasets' },
            { to: '/dashboard', label: 'Dashboard' },
            { to: '/contact', label: 'Contact' }
          ].map(link => (
            <Link 
              key={link.to}
              to={link.to}
              className="font-primary"
              style={{ 
                fontSize: isVerySmall ? '10px' : isMobile ? '11px' : '12px',
                fontWeight: '400',
                color: '#FFFFFF',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                letterSpacing: '0.2px',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => e.target.style.color = '#94C5CC'}
              onMouseLeave={(e) => e.target.style.color = '#FFFFFF'}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
