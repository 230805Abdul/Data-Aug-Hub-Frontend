import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PrimaryButton, SecondaryButton } from '../components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCloudArrowUp, faLayerGroup, faBolt, faDatabase, faHardDrive, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import heroImage from '../assets/hero-image.svg';

const Home = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;

  return (
    <div style={{ backgroundColor: '#F8F8F8', paddingTop: 0 }}>
      {/* Hero Section - Responsive */}
      <section style={{ 
        display: 'flex', 
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: 'center', 
        minHeight: 'clamp(300px, 50vw, 516px)',
        padding: isMobile ? 'clamp(40px, 8vw, 60px) clamp(20px, 5vw, 30px)' : 'clamp(60px, 10vw, 134px) clamp(40px, 8vw, 273px)',
        gap: 'clamp(20px, 3vw, 26px)'
      }}>
        <div style={{ maxWidth: isMobile ? '100%' : 'clamp(400px, 45vw, 690px)', flex: '0 0 auto', width: '100%' }}>
          <h1 className="font-primary font-semibold" style={{ 
            color: '#030303', 
            fontSize: isMobile ? 'clamp(24px, 7vw, 32px)' : 'clamp(28px, 4vw, 42px)', 
            lineHeight: '1.2', 
            marginBottom: 'clamp(12px, 2vw, 20px)',
            fontWeight: '600',
            textAlign: isMobile ? 'center' : 'left'
          }}>
            Automate Your Data Augmentation
          </h1>
          <p className="font-secondary" style={{ 
            color: '#030303', 
            fontSize: isMobile ? 'clamp(13px, 2.5vw, 16px)' : 'clamp(14px, 1.8vw, 18px)', 
            fontWeight: '300', 
            lineHeight: '1.3',
            marginBottom: 'clamp(16px, 2vw, 21px)',
            textAlign: isMobile ? 'center' : 'left'
          }}>
            Transform your machine learning datasets with professional-grade augmentation. No coding required. Support for images, audio, and text. Reduce dataset preparation from hours to minutes.
          </p>
          <div style={{ 
            display: 'flex', 
            gap: isMobile ? '16px' : 'clamp(24px, 5vw, 76px)',
            justifyContent: isMobile ? 'center' : 'flex-start',
            flexWrap: 'wrap'
          }}>
            <PrimaryButton to="/register">Get Started</PrimaryButton>
            <SecondaryButton to="/datasets">Explore</SecondaryButton>
          </div>
        </div>
        {!isMobile && (
          <div style={{ width: '100%', maxWidth: 'clamp(400px, 45vw, 774px)', height: 'auto', aspectRatio: '774 / 516' }}>
            <img src={heroImage} alt="Data Augmentation Visualization" style={{ width: '100%', height: '100%', borderRadius: '8px', objectFit: 'cover' }} />
          </div>
        )}
      </section>

      {/* Divider Line */}
      <div style={{ width: 'clamp(90%, 95%, 1720px)', height: '1px', background: '#000000', margin: '0 auto clamp(20px, 4vw, 40px)' }}></div>

      {/* What We Offer Section */}
      <section style={{ padding: `0 clamp(16px, 3vw, 32px)`, marginBottom: 'clamp(32px, 6vw, 60px)' }}>
        <h2 className="font-primary font-semibold" style={{ 
          fontSize: 'clamp(18px, 2.8vw, 24px)', 
          lineHeight: '1.2', 
          textAlign: 'center',
          color: '#030303',
          fontWeight: '600',
          marginBottom: '4px'
        }}>
          What we Offer
        </h2>
        <p className="font-secondary" style={{ 
          color: '#001000', 
          fontSize: 'clamp(12px, 1.5vw, 14px)', 
          fontWeight: '300', 
          lineHeight: '1.3',
          textAlign: 'center',
          marginTop: '4px',
          marginBottom: 'clamp(24px, 4vw, 40px)'
        }}>
          Powerful Features Designed for ML Practitioners
        </p>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', 
          gap: 'clamp(20px, 3vw, 43px)',
          maxWidth: '1600px',
          margin: '0 auto'
        }}>
          {[
            { icon: faCloudArrowUp, title: 'Upload & Process', desc: 'Upload your datasets and apply augmentation with a few clicks.' },
            { icon: faLayerGroup, title: 'Multi-Modal Support', desc: 'Images, audio, and text datasets all in one platform.' },
            { icon: faBolt, title: 'Lightning Fast', desc: 'Process datasets in under 5 minutes with our proposed pipeline.' },
            { icon: faDatabase, title: 'Dataset Discovery', desc: 'Access 350+ Datasets from Kaggle and UCI Repository.' },
            { icon: faHardDrive, title: '30-Day Storage', desc: 'Your augmented datasets stored safely for easy re-download.' },
            { icon: faGraduationCap, title: 'Beginner Friendly', desc: 'No coding required. Perfect for students and researchers.' }
          ].map((feature, index) => (
            <div key={index} style={{ 
              width: '100%',
              minHeight: 'clamp(180px, 22vw, 280px)',
              background: '#B4D2E7', 
              borderRadius: '10px', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              padding: 'clamp(16px, 3vw, 32px) clamp(12px, 2vw, 20px)',
              justifyContent: 'flex-start'
            }}>
              <FontAwesomeIcon icon={feature.icon} style={{ 
                width: 'clamp(32px, 6vw, 60px)', 
                height: 'clamp(32px, 6vw, 60px)', 
                marginBottom: 'clamp(12px, 2vw, 20px)', 
                color: '#000100' 
              }} />
              <h3 className="font-primary" style={{ 
                fontSize: 'clamp(16px, 2vw, 20px)', 
                lineHeight: '1.2', 
                color: '#000100', 
                textAlign: 'center', 
                marginBottom: '4px', 
                fontWeight: '400' 
              }}>
                {feature.title}
              </h3>
              <p className="font-secondary" style={{ 
                fontSize: 'clamp(13px, 1.6vw, 15px)', 
                fontWeight: '200', 
                lineHeight: '1.3', 
                color: '#000100', 
                textAlign: 'center'
              }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Divider Line */}
      <div style={{ width: 'clamp(90%, 95%, 1720px)', height: '1px', background: '#000000', margin: '0 auto clamp(20px, 4vw, 40px)' }}></div>

      {/* How it Works Section */}
      <section style={{ padding: `0 clamp(16px, 3vw, 32px)`, marginBottom: 'clamp(32px, 6vw, 60px)' }}>
        <h2 className="font-primary font-semibold" style={{ 
          fontSize: 'clamp(18px, 2.8vw, 24px)', 
          lineHeight: '1.2', 
          textAlign: 'center',
          color: '#030303',
          fontWeight: '600',
          marginBottom: '4px'
        }}>
          How it Works
        </h2>
        <p className="font-secondary" style={{ 
          color: '#030303', 
          fontSize: 'clamp(12px, 1.5vw, 14px)', 
          fontWeight: '300', 
          lineHeight: '1.3',
          textAlign: 'center',
          marginTop: '4px',
          marginBottom: 'clamp(24px, 4vw, 40px)'
        }}>
          Get Started in three simple steps
        </p>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', 
          gap: 'clamp(16px, 2.5vw, 24px)',
          maxWidth: '1600px',
          margin: '0 auto'
        }}>
          {[
            { num: '1', title: 'Upload Dataset', desc: 'Select and upload your image, audio or text dataset.\n\nSupported formats:\nJPEG, PNG, WAV, TXT, CSV' },
            { num: '2', title: 'Configure Settings', desc: 'Choose augmentation parameters or use our smart presets. Customize rotation, flipping, noise addition, and much more.' },
            { num: '3', title: 'Download Results', desc: 'Process completes in minutes. Download your augmented dataset as a ZIP file. Access anytime for 30 days.' }
          ].map((step, idx) => (
            <div key={idx} style={{ width: '100%', minHeight: 'clamp(220px, 35vw, 380px)', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ 
                width: 'clamp(80px, 15vw, 140px)', 
                height: 'clamp(80px, 15vw, 140px)', 
                background: '#B4D2E7', 
                borderRadius: '50%', 
                margin: '0 auto', 
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 'bold', color: '#030303' }}>{step.num}</span>
              </div>
              <div style={{ 
                marginTop: 'clamp(16px, 2.5vw, 28px)', 
                background: '#B4D2E7', 
                borderRadius: '10px', 
                padding: 'clamp(16px, 2.5vw, 28px) clamp(12px, 2vw, 20px)', 
                minHeight: 'clamp(140px, 20vw, 200px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                width: '100%'
              }}>
                <h3 className="font-primary text-center" style={{ 
                  fontSize: 'clamp(16px, 2vw, 20px)', 
                  lineHeight: '1.2', 
                  color: '#030303',
                  marginBottom: 'clamp(10px, 1.5vw, 16px)',
                  fontWeight: '400'
                }}>
                  {step.title}
                </h3>
                <p className="font-secondary text-center" style={{ 
                  fontSize: 'clamp(12px, 1.5vw, 14px)', 
                  fontWeight: '200', 
                  lineHeight: '1.3', 
                  color: '#000100',
                  whiteSpace: 'pre-line'
                }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Divider Line */}
      <div style={{ width: 'clamp(90%, 95%, 1720px)', height: '1px', background: '#000000', margin: '0 auto clamp(20px, 4vw, 40px)' }}></div>

      {/* Final CTA Section */}
      <section style={{ padding: `0 clamp(16px, 3vw, 32px) clamp(24px, 4vw, 48px)` }}>
        <div style={{ 
          background: '#B4D2E7', 
          borderRadius: '12px', 
          padding: 'clamp(24px, 4vw, 40px) clamp(16px, 2.5vw, 32px)', 
          textAlign: 'center', 
          minHeight: 'clamp(160px, 22vw, 240px)', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center' 
        }}>
          <h2 className="font-primary font-semibold" style={{ 
            fontSize: 'clamp(18px, 3vw, 28px)', 
            lineHeight: '1.2', 
            color: '#030303',
            fontWeight: '600',
            marginBottom: '4px'
          }}>
            Ready to transform your datasets
          </h2>
          <p className="font-secondary" style={{ 
            fontSize: 'clamp(12px, 1.6vw, 14px)', 
            fontWeight: '300', 
            lineHeight: '1.3', 
            color: '#030303',
            marginBottom: 'clamp(16px, 3vw, 32px)'
          }}>
            Get started in three simple steps
          </p>
          <div style={{ 
            display: 'flex', 
            gap: isMobile ? '16px' : 'clamp(24px, 5vw, 76px)', 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <PrimaryButton to="/register">Get Started</PrimaryButton>
            <SecondaryButton to="/datasets">Explore</SecondaryButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
