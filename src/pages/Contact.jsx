import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faMapMarkerAlt, faClock, faQuestionCircle, faLightbulb, faUsers, faRocket, faShieldAlt } from '@fortawesome/free-solid-svg-icons';

const Contact = () => {
  return (
    <div style={{ 
      padding: 'clamp(20px, 4vw, 40px)',
      maxWidth: '1400px',
      margin: '0 auto'
    }}>
      <header style={{ 
        marginBottom: 'clamp(20px, 3vw, 32px)',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          fontFamily: 'Inter',
          fontSize: 'clamp(20px, 3vw, 28px)',
          fontWeight: '700',
          color: '#030303',
          margin: '0 0 12px 0'
        }}>
          Get in Touch
        </h1>
        <p style={{
          fontFamily: 'Inter',
          fontSize: 'clamp(12px, 1.6vw, 14px)',
          color: '#666',
          maxWidth: '700px',
          margin: '0 auto 12px',
          lineHeight: '1.6'
        }}>
          Have questions or feedback? We'd love to hear from you.
        </p>
        <p style={{
          fontFamily: 'Inter',
          fontSize: 'clamp(14px, 2vw, 16px)',
          color: '#94C5CC',
          fontWeight: '500'
        }}>
          Our team typically responds within 24 hours
        </p>
      </header>

      <div style={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
        gap: 'clamp(24px, 4vw, 40px)',
        marginBottom: 'clamp(30px, 5vw, 50px)'
      }}>
        {/* Email */}
        <div style={{
          background: '#ffffff',
          borderRadius: '12px',
          padding: 'clamp(24px, 4vw, 32px)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          textAlign: 'center',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: '#94C5CC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px'
          }}>
            <FontAwesomeIcon icon={faEnvelope} style={{ fontSize: '24px', color: '#fff' }} />
          </div>
          <h3 style={{
            fontFamily: 'Inter',
            fontSize: 'clamp(16px, 2vw, 20px)',
            fontWeight: '600',
            color: '#030303',
            marginBottom: '8px'
          }}>Email</h3>
          <p style={{
            fontFamily: 'Inter',
            fontSize: 'clamp(13px, 2vw, 14px)',
            color: '#666'
          }}>
            support@dataaughub.com
          </p>
        </div>

        {/* Phone */}
        <div style={{
          background: '#ffffff',
          borderRadius: '12px',
          padding: 'clamp(24px, 4vw, 32px)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          textAlign: 'center',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: '#94C5CC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px'
          }}>
            <FontAwesomeIcon icon={faPhone} style={{ fontSize: '24px', color: '#fff' }} />
          </div>
          <h3 style={{
            fontFamily: 'Inter',
            fontSize: 'clamp(16px, 2vw, 20px)',
            fontWeight: '600',
            color: '#030303',
            marginBottom: '8px'
          }}>Phone</h3>
          <p style={{
            fontFamily: 'Inter',
            fontSize: 'clamp(13px, 2vw, 14px)',
            color: '#666'
          }}>
            +92 311 111-1111
          </p>
        </div>

        {/* Location */}
        <div style={{
          background: '#ffffff',
          borderRadius: '12px',
          padding: 'clamp(24px, 4vw, 32px)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          textAlign: 'center',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-4px)';
          e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: '#94C5CC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px'
          }}>
            <FontAwesomeIcon icon={faMapMarkerAlt} style={{ fontSize: '24px', color: '#fff' }} />
          </div>
          <h3 style={{
            fontFamily: 'Inter',
            fontSize: 'clamp(16px, 2vw, 20px)',
            fontWeight: '600',
            color: '#030303',
            marginBottom: '8px'
          }}>Location</h3>
          <p style={{
            fontFamily: 'Inter',
            fontSize: 'clamp(13px, 2vw, 14px)',
            color: '#666'
          }}>
            Islamabad, Pakistan
          </p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div style={{
        background: '#ffffff',
        borderRadius: '12px',
        padding: 'clamp(32px, 5vw, 48px)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        marginBottom: 'clamp(30px, 5vw, 50px)'
      }}>
        <h2 style={{
          fontFamily: 'Inter',
          fontSize: 'clamp(24px, 4vw, 36px)',
          fontWeight: '600',
          color: '#030303',
          marginBottom: 'clamp(24px, 4vw, 40px)',
          textAlign: 'center'
        }}>
          Why Choose DataAug Hub?
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
          gap: 'clamp(24px, 3vw, 32px)'
        }}>
          {[
            {
              icon: faRocket,
              title: 'Fast & Efficient',
              description: 'Process your data augmentations quickly with our optimized pipeline'
            },
            {
              icon: faShieldAlt,
              title: 'Secure & Reliable',
              description: 'Your data is protected with enterprise-grade security measures'
            },
            {
              icon: faUsers,
              title: 'Expert Support',
              description: 'Get help from our team of data science professionals'
            },
            {
              icon: faLightbulb,
              title: 'Easy to Use',
              description: 'Intuitive interface designed for both beginners and experts'
            }
          ].map((feature, index) => (
            <div key={index} style={{
              padding: 'clamp(20px, 3vw, 24px)',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#94C5CC';
              e.currentTarget.style.background = '#f8fbfc';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e0e0e0';
              e.currentTarget.style.background = 'transparent';
            }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: 'rgba(148, 197, 204, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px'
              }}>
                <FontAwesomeIcon icon={feature.icon} style={{ fontSize: '22px', color: '#94C5CC' }} />
              </div>
              <h3 style={{
                fontFamily: 'Inter',
                fontSize: 'clamp(16px, 2vw, 18px)',
                fontWeight: '600',
                color: '#030303',
                marginBottom: '8px'
              }}>
                {feature.title}
              </h3>
              <p style={{
                fontFamily: 'Inter',
                fontSize: 'clamp(13px, 2vw, 14px)',
                color: '#666',
                lineHeight: '1.5',
                margin: 0
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div style={{
        background: '#ffffff',
        borderRadius: '12px',
        padding: 'clamp(32px, 5vw, 48px)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        marginBottom: 'clamp(30px, 5vw, 50px)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(24px, 4vw, 40px)' }}>
          <FontAwesomeIcon icon={faQuestionCircle} style={{ fontSize: '40px', color: '#94C5CC', marginBottom: '16px' }} />
          <h2 style={{
            fontFamily: 'Inter',
            fontSize: 'clamp(24px, 4vw, 36px)',
            fontWeight: '600',
            color: '#030303',
            margin: 0
          }}>
            Frequently Asked Questions
          </h2>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(16px, 2vw, 20px)',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          {[
            {
              question: 'What types of data augmentation do you support?',
              answer: 'We support image, text, audio, and tabular data augmentation with a wide variety of techniques for each type.'
            },
            {
              question: 'How secure is my data?',
              answer: 'Your data is encrypted in transit and at rest. We follow industry best practices and comply with data protection regulations.'
            },
            {
              question: 'Can I preview augmentations before applying them?',
              answer: 'Yes! You can preview and test different augmentation techniques on sample data before processing your entire dataset.'
            },
            {
              question: 'Is there a limit on dataset size?',
              answer: 'We offer flexible plans based on your needs. Contact us to discuss enterprise solutions for large-scale datasets.'
            },
            {
              question: 'Do you offer API access?',
              answer: 'Yes, API access is available for enterprise customers. Reach out to learn more about integrating DataAug Hub into your workflow.'
            }
          ].map((faq, index) => (
            <div key={index} style={{
              padding: 'clamp(18px, 3vw, 24px)',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#94C5CC';
              e.currentTarget.style.background = '#f8fbfc';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e0e0e0';
              e.currentTarget.style.background = '#ffffff';
            }}>
              <h3 style={{
                fontFamily: 'Inter',
                fontSize: 'clamp(15px, 2vw, 17px)',
                fontWeight: '600',
                color: '#030303',
                marginBottom: '10px'
              }}>
                {faq.question}
              </h3>
              <p style={{
                fontFamily: 'Inter',
                fontSize: 'clamp(13px, 2vw, 14px)',
                color: '#666',
                lineHeight: '1.6',
                margin: 0
              }}>
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Office Hours */}
      <div style={{
        background: 'linear-gradient(135deg, #94C5CC 0%, #7fb3ba 100%)',
        borderRadius: '12px',
        padding: 'clamp(32px, 5vw, 48px)',
        textAlign: 'center',
        color: '#fff'
      }}>
        <FontAwesomeIcon icon={faClock} style={{ fontSize: '48px', marginBottom: '20px', opacity: 0.9 }} />
        <h2 style={{
          fontFamily: 'Inter',
          fontSize: 'clamp(24px, 4vw, 32px)',
          fontWeight: '600',
          margin: '0 0 16px 0'
        }}>
          Office Hours
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
          gap: 'clamp(16px, 2vw, 24px)',
          maxWidth: '700px',
          margin: '0 auto',
          fontSize: 'clamp(14px, 2vw, 16px)',
          fontFamily: 'Inter'
        }}>
          <div>
            <strong style={{ display: 'block', marginBottom: '8px', fontSize: 'clamp(15px, 2vw, 17px)' }}>Monday - Friday</strong>
            <span>9:00 AM - 6:00 PM PST</span>
          </div>
          <div>
            <strong style={{ display: 'block', marginBottom: '8px', fontSize: 'clamp(15px, 2vw, 17px)' }}>Saturday</strong>
            <span>10:00 AM - 4:00 PM PST</span>
          </div>
          <div>
            <strong style={{ display: 'block', marginBottom: '8px', fontSize: 'clamp(15px, 2vw, 17px)' }}>Sunday</strong>
            <span>Closed</span>
          </div>
        </div>
        <p style={{
          fontFamily: 'Inter',
          fontSize: 'clamp(13px, 2vw, 14px)',
          marginTop: '24px',
          opacity: 0.9
        }}>
          Email support available 24/7 with responses within 24 hours
        </p>
      </div>

    </div>
  );
};

export default Contact;
