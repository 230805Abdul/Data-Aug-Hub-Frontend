import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { userService } from '../services';
import { PrimaryButton } from '../components';
import { useAuth } from '../context';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDatabase, faMagic, faHdd, faPlus, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    datasets: 0,
    augmentations: 0,
    storage: 0,
  });
  const [recentDatasets, setRecentDatasets] = useState([]);
  const [recentAugmentations, setRecentAugmentations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper function to format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    if (bytes < 1024) return `${bytes.toFixed(2)} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const dashboardData = await userService.getDashboard();

      
      if (dashboardData.data) {
        setStats({
          datasets: dashboardData.data.stats?.totalDatasets || 0,
          augmentations: dashboardData.data.stats?.totalAugmentations || 0,
          storage: dashboardData.data.stats?.storageUsed || 0,
        });
        setRecentDatasets(dashboardData.data.recentDatasets || []);
        setRecentAugmentations(dashboardData.data.recentAugmentations || []);
      }
    } catch {
      // Failed to fetch dashboard data - show empty state
      setStats({ datasets: 0, augmentations: 0, storage: 0 });
      setRecentDatasets([]);
      setRecentAugmentations([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        backgroundColor: '#F8F8F8', 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: 'clamp(20px, 4vw, 40px)'
      }}>
        <p className="font-primary" style={{ fontSize: 'clamp(18px, 3vw, 24px)', color: '#000000' }}>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#F8F8F8', minHeight: '100vh', paddingTop: 0 }}>
      {/* Page Header */}
      <div style={{ padding: 'clamp(20px, 3vw, 40px) clamp(16px, 2vw, 32px) clamp(16px, 2vw, 24px)' }}>
        <h1 className="font-primary font-semibold" style={{ 
          fontSize: 'clamp(18px, 2.5vw, 26px)', 
          lineHeight: '1.2', 
          color: '#030303',
          fontWeight: '600',
          marginBottom: 'clamp(8px, 1vw, 12px)'
        }}>
          Welcome back, {user?.name || 'User'}!
        </h1>
        <p className="font-secondary" style={{ 
          color: '#030303', 
          fontSize: 'clamp(12px, 1.5vw, 14px)', 
          fontWeight: '300', 
          lineHeight: '1.3'
        }}>
          Here's an overview of your data augmentation activity
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{ padding: `0 clamp(16px, 2vw, 32px)`, marginBottom: 'clamp(20px, 3vw, 40px)' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(160px, 100%), 1fr))', 
          gap: 'clamp(12px, 2vw, 20px)'
        }}>
          {/* Datasets Card */}
          <div style={{ 
            background: '#B4D2E7', 
            borderRadius: '10px', 
            padding: 'clamp(16px, 2.5vw, 28px) clamp(12px, 2vw, 24px)',
            minHeight: 'clamp(120px, 18vw, 160px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ marginBottom: 'clamp(8px, 1.5vw, 12px)' }}>
                <FontAwesomeIcon icon={faDatabase} style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', color: '#000100' }} />
              </div>
              <h3 className="font-primary" style={{ 
                fontSize: 'clamp(14px, 2vw, 18px)', 
                lineHeight: '1.2', 
                color: '#000100',
                fontWeight: '400',
                marginBottom: 'clamp(8px, 1.5vw, 12px)'
              }}>
                Total Datasets
              </h3>
              <p className="font-primary" style={{ 
                fontSize: 'clamp(28px, 5vw, 40px)', 
                fontWeight: '700', 
                color: '#030303',
                lineHeight: '1'
              }}>
                {stats.datasets || 0}
              </p>
            </div>
            <div style={{ marginTop: 'clamp(12px, 2vw, 16px)' }}>
              <PrimaryButton to="/datasets">View All →</PrimaryButton>
            </div>
          </div>

          {/* Augmentations Card */}
          <div style={{ 
            background: '#B4D2E7', 
            borderRadius: '10px', 
            padding: 'clamp(16px, 2.5vw, 28px) clamp(12px, 2vw, 24px)',
            minHeight: 'clamp(120px, 18vw, 160px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ marginBottom: 'clamp(8px, 1.5vw, 12px)' }}>
                <FontAwesomeIcon icon={faMagic} style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', color: '#000100' }} />
              </div>
              <h3 className="font-primary" style={{ 
                fontSize: 'clamp(14px, 2vw, 18px)', 
                lineHeight: '1.2', 
                color: '#000100',
                fontWeight: '400',
                marginBottom: 'clamp(8px, 1.5vw, 12px)'
              }}>
                Augmentations
              </h3>
              <p className="font-primary" style={{ 
                fontSize: 'clamp(28px, 5vw, 40px)', 
                fontWeight: '700', 
                color: '#030303',
                lineHeight: '1'
              }}>
                {stats.augmentations || 0}
              </p>
            </div>
            <div style={{ marginTop: 'clamp(12px, 2vw, 16px)' }}>
              <PrimaryButton to="/augmentations">View All →</PrimaryButton>
            </div>
          </div>

          {/* Storage Card */}
          <div style={{ 
            background: '#B4D2E7', 
            borderRadius: '10px', 
            padding: 'clamp(16px, 2.5vw, 28px) clamp(12px, 2vw, 24px)',
            minHeight: 'clamp(120px, 18vw, 160px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ marginBottom: 'clamp(8px, 1.5vw, 12px)' }}>
                <FontAwesomeIcon icon={faHdd} style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', color: '#000100' }} />
              </div>
              <h3 className="font-primary" style={{ 
                fontSize: 'clamp(14px, 2vw, 18px)', 
                lineHeight: '1.2', 
                color: '#000100',
                fontWeight: '400',
                marginBottom: 'clamp(8px, 1.5vw, 12px)'
              }}>
                Storage Used
              </h3>
              <p className="font-primary" style={{ 
                fontSize: 'clamp(20px, 3.5vw, 28px)', 
                fontWeight: '700', 
                color: '#030303',
                lineHeight: '1.2'
              }}>
                {formatFileSize(stats.storage)}
              </p>
              <p className="font-secondary" style={{ 
                fontSize: 'clamp(10px, 1.2vw, 12px)', 
                fontWeight: '300', 
                color: '#000100',
                marginTop: 'clamp(4px, 0.8vw, 6px)'
              }}>
                of total storage consumed
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Divider Line */}
      <div style={{ maxWidth: '100%', width: 'clamp(320px, 90vw, 1720px)', height: '1px', background: '#000000', margin: `0 auto clamp(20px, 3vw, 32px)` }}></div>

      {/* Recent Sections */}
      <div style={{ padding: `0 clamp(16px, 2vw, 32px)`, marginBottom: 'clamp(20px, 3vw, 40px)' }}>
        <h2 className="font-primary font-semibold" style={{ 
          fontSize: 'clamp(20px, 3vw, 28px)', 
          lineHeight: '1.2', 
          color: '#030303',
          fontWeight: '600',
          marginBottom: 'clamp(16px, 2.5vw, 24px)'
        }}>
          Recent Activity
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: 'clamp(12px, 2.5vw, 24px)' }}>
          {/* Recent Datasets */}
          <div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: 'clamp(12px, 2vw, 20px)',
              flexWrap: 'wrap',
              gap: '10px'
            }}>
              <h3 className="font-primary" style={{ 
                fontSize: 'clamp(15px, 2vw, 18px)', 
                lineHeight: '1.2', 
                color: '#030303',
                fontWeight: '400'
              }}>
                Recent Datasets
              </h3>
              <Link to="/datasets/upload" style={{ 
                minWidth: '90px', 
                height: 'clamp(30px, 3vw, 36px)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                background: '#94C5CC',
                borderRadius: '6px',
                color: '#F8F8F8',
                fontFamily: 'Inter',
                fontSize: 'clamp(12px, 1.5vw, 13px)',
                textDecoration: 'none',
                fontWeight: '400',
                padding: '0 12px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#7fb3ba'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#94C5CC'}
              onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Upload New
              </Link>
            </div>

            {recentDatasets.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(10px, 2vw, 16px)' }}>
                {recentDatasets.map((dataset) => (
                  <div 
                    key={dataset._id} 
                    style={{ 
                      background: '#B9D4ED',
                      borderRadius: '6px',
                      padding: 'clamp(12px, 2vw, 20px) clamp(12px, 2vw, 24px)'
                    }}
                  >
                    <h4 className="font-primary" style={{ 
                      fontSize: 'clamp(14px, 1.8vw, 17px)', 
                      fontWeight: '600', 
                      color: '#000100',
                      marginBottom: 'clamp(6px, 0.8vw, 8px)'
                    }}>
                      {dataset.name}
                    </h4>
                    <p className="font-secondary" style={{ 
                      fontSize: 'clamp(12px, 1.5vw, 14px)', 
                      fontWeight: '300', 
                      color: '#000100',
                      marginBottom: 'clamp(8px, 1.5vw, 12px)'
                    }}>
                      {dataset.description}
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                      <span className="font-secondary" style={{ 
                        fontSize: 'clamp(13px, 1.5vw, 16px)', 
                        color: '#000100',
                        opacity: '0.7'
                      }}>
                        {dataset.type}
                      </span>
                      {dataset.fileSize && (
                        <span className="font-secondary" style={{ 
                          fontSize: 'clamp(13px, 1.5vw, 16px)', 
                          color: '#000100',
                          opacity: '0.7'
                        }}>
                          {formatFileSize(dataset.fileSize)}
                        </span>
                      )}
                      <span style={{ 
                        padding: '6px 16px',
                        background: dataset.status === 'active' ? '#94C5CC' : '#A1A6B4',
                        borderRadius: '4px',
                        color: '#F8F8F8',
                        fontSize: 'clamp(12px, 1.5vw, 14px)',
                        fontFamily: 'Inter'
                      }}>
                        {dataset.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ 
                background: '#B9D4ED',
                borderRadius: '8px',
                padding: 'clamp(40px, 6vw, 80px) clamp(20px, 3vw, 40px)',
                textAlign: 'center',
                minHeight: 'clamp(200px, 25vw, 300px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <p className="font-secondary" style={{ 
                  fontSize: 'clamp(16px, 2vw, 20px)', 
                  color: '#000100',
                  marginBottom: 'clamp(16px, 2vw, 24px)'
                }}>
                  No datasets yet. Upload your first dataset!
                </p>
                <Link
                  to="/datasets/upload"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: 'clamp(12px, 2vw, 14px) clamp(20px, 3vw, 28px)',
                    background: '#94C5CC',
                    borderRadius: '8px',
                    color: '#F8F8F8',
                    fontFamily: 'Inter',
                    fontSize: 'clamp(14px, 2vw, 16px)',
                    fontWeight: '600',
                    textDecoration: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#7fb3ba'}
                  onMouseLeave={(e) => e.currentTarget.style.background = '#94C5CC'}
                  onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
                  onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <FontAwesomeIcon icon={faPlus} />
                  Upload Dataset
                </Link>
              </div>
            )}
          </div>

          {/* Recent Augmentations */}
          <div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: 'clamp(12px, 2vw, 20px)',
              flexWrap: 'wrap',
              gap: '10px'
            }}>
              <h3 className="font-primary" style={{ 
                fontSize: 'clamp(15px, 2vw, 18px)', 
                lineHeight: '1.2', 
                color: '#030303',
                fontWeight: '400'
              }}>
                Recent Augmentations
              </h3>
              <Link to="/augmentations/create" style={{ 
                minWidth: '90px', 
                height: 'clamp(30px, 3vw, 36px)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                background: '#94C5CC',
                borderRadius: '6px',
                color: '#F8F8F8',
                fontFamily: 'Inter',
                fontSize: 'clamp(12px, 1.5vw, 13px)',
                textDecoration: 'none',
                fontWeight: '400',
                padding: '0 12px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#7fb3ba'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#94C5CC'}
              onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
              onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Create New
              </Link>
            </div>

            {recentAugmentations.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(10px, 2vw, 16px)' }}>
                {recentAugmentations.map((aug) => (
                  <div 
                    key={aug._id} 
                    style={{ 
                      background: '#B9D4ED',
                      borderRadius: '6px',
                      padding: 'clamp(12px, 2vw, 20px) clamp(12px, 2vw, 24px)'
                    }}
                  >
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'flex-start',
                      marginBottom: 'clamp(6px, 0.8vw, 8px)',
                      gap: '12px'
                    }}>
                      <h4 className="font-primary" style={{ 
                        fontSize: 'clamp(14px, 1.8vw, 17px)', 
                        fontWeight: '600', 
                        color: '#000100'
                      }}>
                        {aug.name}
                      </h4>
                      <span style={{ 
                        padding: '6px 16px',
                        background: aug.status === 'completed' ? '#94C5CC' : aug.status === 'processing' ? '#B4D2E7' : '#A1A6B4',
                        borderRadius: '4px',
                        color: '#F8F8F8',
                        fontSize: 'clamp(12px, 1.5vw, 14px)',
                        fontFamily: 'Inter',
                        whiteSpace: 'nowrap'
                      }}>
                        {aug.status}
                      </span>
                    </div>
                    {aug.techniques && aug.techniques.length > 0 && (
                      <p className="font-secondary" style={{ 
                        fontSize: 'clamp(12px, 1.5vw, 14px)', 
                        fontWeight: '300', 
                        color: '#000100',
                        marginBottom: 'clamp(8px, 1.5vw, 12px)'
                      }}>
                        {aug.techniques.length} technique{aug.techniques.length > 1 ? 's' : ''} applied
                      </p>
                    )}
                    {aug.progress !== undefined && aug.status === 'processing' && (
                      <div style={{ marginTop: 'clamp(8px, 1.5vw, 12px)' }}>
                        <div style={{ 
                          width: '100%',
                          height: '8px',
                          background: 'rgba(0,0,0,0.1)',
                          borderRadius: '4px',
                          overflow: 'hidden'
                        }}>
                          <div style={{ 
                            width: `${aug.progress}%`,
                            height: '100%',
                            background: '#94C5CC',
                            transition: 'width 0.3s ease'
                          }}></div>
                        </div>
                        <p className="font-secondary" style={{ 
                          fontSize: 'clamp(12px, 1.5vw, 14px)', 
                          color: '#000100',
                          opacity: '0.7',
                          marginTop: '8px'
                        }}>
                          {aug.progress}% complete
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ 
                background: '#B9D4ED',
                borderRadius: '8px',
                padding: 'clamp(40px, 6vw, 80px) clamp(20px, 3vw, 40px)',
                textAlign: 'center',
                minHeight: 'clamp(200px, 25vw, 300px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <p className="font-secondary" style={{ 
                  fontSize: 'clamp(16px, 2vw, 20px)', 
                  color: '#000100',
                  marginBottom: 'clamp(16px, 2vw, 24px)'
                }}>
                  No augmentations yet. Create your first augmentation!
                </p>
                <Link
                  to="/augmentations/create"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: 'clamp(12px, 2vw, 14px) clamp(20px, 3vw, 28px)',
                    background: '#94C5CC',
                    borderRadius: '8px',
                    color: '#F8F8F8',
                    fontFamily: 'Inter',
                    fontSize: 'clamp(14px, 2vw, 16px)',
                    fontWeight: '600',
                    textDecoration: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#7fb3ba'}
                  onMouseLeave={(e) => e.currentTarget.style.background = '#94C5CC'}
                  onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
                  onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <FontAwesomeIcon icon={faPlus} />
                  Create Augmentation
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Divider Line */}
      <div style={{ maxWidth: '100%', width: 'clamp(320px, 90vw, 1720px)', height: '1px', background: '#000000', margin: `0 auto clamp(20px, 3vw, 32px)` }}></div>

      {/* Quick Actions Section */}
      <div style={{ padding: `0 clamp(20px, 4vw, 180px) clamp(40px, 8vw, 136px)` }}>
        <h2 className="font-primary font-semibold" style={{ 
          fontSize: 'clamp(28px, 5vw, 44px)', 
          lineHeight: '1.2', 
          color: '#030303',
          fontWeight: '600',
          marginBottom: 'clamp(30px, 5vw, 77px)'
        }}>
          Quick Actions
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))', gap: 'clamp(16px, 3vw, 40px)' }}>
          <Link to="/datasets/upload" style={{ 
            background: '#B4D2E7',
            borderRadius: '10px',
            padding: 'clamp(20px, 3vw, 36px) clamp(16px, 2.5vw, 28px)',
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            transition: 'all 0.2s ease',
            minHeight: 'clamp(140px, 18vw, 180px)',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#a3c4d8'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#B4D2E7'; e.currentTarget.style.transform = 'translateY(0)'; }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
          >
            <div style={{ 
              marginBottom: 'clamp(12px, 2vw, 20px)'
            }}>
              <FontAwesomeIcon icon={faDatabase} style={{ fontSize: 'clamp(28px, 4vw, 44px)', color: '#000100' }} />
            </div>
            <h3 className="font-primary" style={{ 
              fontSize: 'clamp(14px, 2vw, 20px)', 
              lineHeight: '1.2', 
              color: '#000100',
              fontWeight: '600'
            }}>
              Upload Dataset
            </h3>
          </Link>

          <Link to="/augmentations/create" style={{ 
            background: '#B4D2E7',
            borderRadius: '10px',
            padding: 'clamp(20px, 3vw, 36px) clamp(16px, 2.5vw, 28px)',
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            transition: 'all 0.2s ease',
            minHeight: 'clamp(140px, 18vw, 180px)',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#a3c4d8'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#B4D2E7'; e.currentTarget.style.transform = 'translateY(0)'; }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
          >
            <div style={{ 
              marginBottom: 'clamp(12px, 2vw, 20px)'
            }}>
              <FontAwesomeIcon icon={faMagic} style={{ fontSize: 'clamp(28px, 4vw, 44px)', color: '#000100' }} />
            </div>
            <h3 className="font-primary" style={{ 
              fontSize: 'clamp(14px, 2vw, 20px)', 
              lineHeight: '1.2', 
              color: '#000100',
              fontWeight: '600'
            }}>
              Create Augmentation
            </h3>
          </Link>

          <Link to="/datasets" style={{ 
            background: '#B4D2E7',
            borderRadius: '10px',
            padding: 'clamp(20px, 3vw, 36px) clamp(16px, 2.5vw, 28px)',
            textDecoration: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            transition: 'all 0.2s ease',
            minHeight: 'clamp(140px, 18vw, 180px)',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#a3c4d8'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = '#B4D2E7'; e.currentTarget.style.transform = 'translateY(0)'; }}
          onMouseDown={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseUp={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
          >
            <div style={{ 
              marginBottom: 'clamp(12px, 2vw, 20px)'
            }}>
              <FontAwesomeIcon icon={faArrowRight} style={{ fontSize: 'clamp(28px, 4vw, 44px)', color: '#000100' }} />
            </div>
            <h3 className="font-primary" style={{ 
              fontSize: 'clamp(14px, 2vw, 20px)', 
              lineHeight: '1.2', 
              color: '#000100',
              fontWeight: '600'
            }}>
              Browse Datasets
            </h3>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
