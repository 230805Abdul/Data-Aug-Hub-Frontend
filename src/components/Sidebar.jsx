import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context';
import logo from '../assets/logo.svg';

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Complete menu items with all states
  const menuItems = isAuthenticated ? [
    { 
      path: '/', 
      label: 'Home',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 12L12 22V38H20V28H28V38H36V22L24 12Z" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    { 
      path: '/contact', 
      label: 'Contact',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="28" height="20" rx="2" stroke="white" strokeWidth="2" fill="none"/>
          <path d="M10 14L24 24L38 14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    { 
      path: '/dashboard', 
      label: 'Dashboard',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 8 A16 16 0 0 1 24 40 A16 16 0 0 1 24 8" stroke="white" strokeWidth="2.5" fill="none"/>
          <circle cx="24" cy="24" r="3" fill="white"/>
          <line x1="24" y1="24" x2="32" y2="16" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
          <line x1="15" y1="15" x2="17" y2="17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <line x1="33" y1="15" x2="31" y2="17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <line x1="12" y1="24" x2="15" y2="24" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
    { 
      path: '/datasets', 
      label: 'Datasets',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="22" cy="22" r="10" stroke="white" strokeWidth="3" fill="none"/>
          <path d="M29 29L36 36" stroke="white" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      )
    },
    { 
      path: '/my-datasets', 
      label: 'My Datasets',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="12" width="24" height="24" rx="2" stroke="white" strokeWidth="2" fill="none"/>
          <line x1="12" y1="20" x2="36" y2="20" stroke="white" strokeWidth="2"/>
          <line x1="12" y1="28" x2="36" y2="28" stroke="white" strokeWidth="2"/>
          <circle cx="18" cy="16" r="1.5" fill="white"/>
          <circle cx="18" cy="24" r="1.5" fill="white"/>
          <circle cx="18" cy="32" r="1.5" fill="white"/>
        </svg>
      )
    },
    { 
      path: '/augmentations', 
      label: 'Augmentations',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="4" stroke="white" strokeWidth="2" fill="none"/>
          <path d="M24 10V14M24 34V38M38 24H34M14 24H10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <path d="M33 15L30 18M18 30L15 33M33 33L30 30M18 18L15 15" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
    { 
      path: '/profile', 
      label: 'Profile',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="18" r="8" stroke="white" strokeWidth="2" fill="none"/>
          <path d="M10 40C10 31.7157 16.7157 25 25 25C33.2843 25 40 31.7157 40 40" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    }
  ] : [
    { 
      path: '/', 
      label: 'Home',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 12L12 22V38H20V28H28V38H36V22L24 12Z" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    { 
      path: '/contact', 
      label: 'Contact',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="14" width="28" height="20" rx="2" stroke="white" strokeWidth="2" fill="none"/>
          <path d="M10 14L24 24L38 14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    { 
      path: '/datasets', 
      label: 'Datasets',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="22" cy="22" r="10" stroke="white" strokeWidth="3" fill="none"/>
          <path d="M29 29L36 36" stroke="white" strokeWidth="3" strokeLinecap="round"/>
        </svg>
      )
    },
    { 
      path: '/login', 
      label: 'Login',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 12H14C12.8954 12 12 12.8954 12 14V34C12 35.1046 12.8954 36 14 36H20" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <path d="M28 24H20M28 24L24 20M28 24L24 28" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M28 24H36" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
    { 
      path: '/register', 
      label: 'Register',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="18" r="6" stroke="white" strokeWidth="2" fill="none"/>
          <path d="M14 38C14 32.4772 18.4772 28 24 28C29.5228 28 34 32.4772 34 38" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          <path d="M32 16H36M34 14V18" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    }
  ];

  return (
    <aside
      onMouseEnter={() => !isMobile && setIsExpanded(true)}
      onMouseLeave={() => !isMobile && setIsExpanded(false)}
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        height: '100vh',
        width: isMobile ? '48px' : (isExpanded ? '200px' : '70px'),
        backgroundColor: '#000100',
        transition: 'width 0.3s ease',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        paddingTop: isMobile ? '8px' : '16px',
        paddingBottom: isMobile ? '8px' : '16px',
        overflow: 'hidden'
      }}
    >
      {/* Logo Section - Hidden by default, shown on hover */}
      <div style={{ 
        marginBottom: isMobile ? '12px' : '24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
        paddingLeft: isMobile ? '4px' : '8px',
        paddingRight: isMobile ? '4px' : '8px',
        minHeight: isMobile ? '36px' : '56px'
      }}>
        <img src={logo} alt="Data Aug Hub Logo" style={{ 
          width: isMobile ? '28px' : '36px', 
          height: isMobile ? '28px' : '36px', 
          marginBottom: isMobile ? '3px' : '6px' 
        }} />
        {!isMobile && (
          <span className="font-primary" style={{
            fontSize: '11px',
            fontWeight: '400',
            color: '#94C5CC',
            textAlign: 'center',
            whiteSpace: 'nowrap',
            opacity: isExpanded ? 1 : 0,
            transition: 'opacity 0.3s ease',
            visibility: isExpanded ? 'visible' : 'hidden'
          }}>
            Data Aug Hub
          </span>
        )}
      </div>

      {/* Navigation Menu */}
      <nav style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        gap: isMobile ? '3px' : '6px',
        paddingLeft: isMobile ? '6px' : '10px',
        paddingRight: isMobile ? '6px' : '10px',
        overflowY: 'auto',
        overflowX: 'hidden'
      }}>
        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-start',
                textDecoration: 'none',
                transition: 'background-color 0.2s ease, border-color 0.2s ease',
                padding: isMobile ? '4px 4px' : '8px 8px',
                borderRadius: isMobile ? '5px' : '6px',
                backgroundColor: active ? 'rgba(148, 197, 204, 0.2)' : 'transparent',
                border: active ? '1px solid #94C5CC' : '1px solid transparent',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.backgroundColor = 'rgba(148, 197, 204, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(148, 197, 204, 0.3)';
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.borderColor = 'transparent';
                }
              }}
            >
              <div style={{
                width: isMobile ? '24px' : '32px',
                height: isMobile ? '24px' : '32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <div style={{
                  transform: isMobile ? 'scale(0.5)' : 'scale(0.65)',
                  transformOrigin: 'center'
                }}>
                  {item.icon}
                </div>
              </div>
              {!isMobile && (
                <span className="font-primary" style={{
                  marginLeft: '8px',
                  fontSize: '13px',
                  fontWeight: active ? '600' : '400',
                  color: active ? '#94C5CC' : '#FFFFFF',
                  whiteSpace: 'nowrap',
                  opacity: isExpanded ? 1 : 0,
                  transition: 'opacity 0.3s ease',
                  visibility: isExpanded ? 'visible' : 'hidden',
                  width: isExpanded ? 'auto' : 0,
                  overflow: 'hidden'
                }}>
                  {item.label}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile and Logout at Bottom - Only when authenticated */}
      {isAuthenticated && (
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          gap: '6px',
          marginTop: '16px',
          paddingLeft: '10px',
          paddingRight: '10px'
        }}>
          {/* Logout Button */}
            <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'flex-start',
              textDecoration: 'none',
              transition: 'background-color 0.2s ease, border-color 0.2s ease',
              padding: isMobile ? '6px 4px' : '8px 10px',
              borderRadius: isMobile ? '5px' : '6px',
              backgroundColor: 'transparent',
              border: '1px solid transparent',
              cursor: 'pointer',
              width: '100%',
              outline: 'none'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(148, 197, 204, 0.1)';
              e.currentTarget.style.borderColor = 'rgba(148, 197, 204, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = 'transparent';
            }}
          >
            <div style={{
              width: isMobile ? '24px' : '32px',
              height: isMobile ? '24px' : '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}>
              <div style={{
                transform: isMobile ? 'scale(0.5)' : 'scale(0.65)',
                transformOrigin: 'center'
              }}>
                <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 12H14C12.8954 12 12 12.8954 12 14V34C12 35.1046 12.8954 36 14 36H20" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M28 24H20M28 24L24 20M28 24L24 28" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M28 24H36" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
            {!isMobile && (
              <span className="font-primary" style={{
                marginLeft: '8px',
                fontSize: '13px',
                fontWeight: '400',
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
                opacity: isExpanded ? 1 : 0,
                transition: 'opacity 0.3s ease',
                visibility: isExpanded ? 'visible' : 'hidden',
                width: isExpanded ? 'auto' : 0,
                overflow: 'hidden'
              }}>
                Logout
              </span>
            )}
          </button>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
