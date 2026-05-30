import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const PrimaryButton = ({ to, children, onClick, type = "link" }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isVerySmall = windowWidth < 400;
  const isMobile = windowWidth < 768;

  const baseStyle = {
    width: isVerySmall ? '100%' : isMobile ? '100px' : '110px',
    minWidth: isVerySmall ? '80px' : 'auto',
    height: isVerySmall ? '32px' : isMobile ? '36px' : '38px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: isPressed ? '#1a1a1a' : isHovered ? '#2a2a2a' : '#000100',
    borderRadius: isVerySmall ? '5px' : '6px',
    color: '#F8F8F8',
    fontFamily: 'Inter',
    fontSize: isVerySmall ? '12px' : isMobile ? '13px' : '14px',
    lineHeight: '1.2102272851126534',
    textDecoration: 'none',
    fontWeight: '400',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
    border: 'none',
    transform: isPressed ? 'scale(0.98)' : 'scale(1)',
    boxShadow: isHovered ? '0 4px 12px rgba(0, 0, 0, 0.3)' : 'none',
    padding: isVerySmall ? '6px 10px' : '0'
  };

  const handleMouseDown = () => setIsPressed(true);
  const handleMouseUp = () => setIsPressed(false);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
  };

  if (type === "button") {
    return (
      <button
        onClick={onClick}
        style={baseStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
      >
        {children}
      </button>
    );
  }

  return (
    <Link
      to={to}
      style={baseStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {children}
    </Link>
  );
};

export default PrimaryButton;
