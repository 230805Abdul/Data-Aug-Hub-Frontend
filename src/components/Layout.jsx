import Sidebar from './Sidebar';
import Footer from './Footer';
import { useState, useEffect } from 'react';

const Layout = ({ children }) => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  
  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#F8F8F8' }}>
      <Sidebar />
      <div style={{ 
        marginLeft: isMobile ? '48px' : '70px', 
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        width: isMobile ? 'calc(100% - 48px)' : 'calc(100% - 70px)',
        overflow: 'hidden'
      }}>
        <main style={{ flex: 1, width: '100%', overflow: 'auto' }}>
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Layout;
