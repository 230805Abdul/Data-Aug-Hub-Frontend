import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { augmentationService, feedbackService } from '../services';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faDownload, faTrash, faStar, faTimes, faCommentDots } from '@fortawesome/free-solid-svg-icons';

const Augmentations = () => {
  const [augmentations, setAugmentations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0 });
  const [statusFilter, setStatusFilter] = useState('all');
  
  // Feedback modal state
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [selectedAugmentation, setSelectedAugmentation] = useState(null);
  const [feedbackData, setFeedbackData] = useState({
    rating: 5,
    feedback: '',
    improvements: '',
    wouldRecommend: true,
    category: 'quality'
  });
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackError, setFeedbackError] = useState('');

  const fetchAugmentations = async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
      }
      setError('');
      const params = { 
        page: pagination.page, 
        limit: pagination.limit,
      };
      
      if (statusFilter !== 'all') {
        params.status = statusFilter;
      }
      
      const data = await augmentationService.getMyAugmentations(params);
      const newAugmentations = data.data.augmentations || [];
      setAugmentations(newAugmentations);
      if (data.pagination) {
        setPagination(prev => ({ ...prev, total: data.pagination.total }));
      }
      
      // Return whether there are any processing/pending augmentations
      return newAugmentations.some(aug => aug.status === 'processing' || aug.status === 'pending');
    } catch (error) {
      setError('Failed to load augmentations');
      return false;
    } finally {
      if (!silent) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchAugmentations();

    // Set up polling to refresh data every 3 seconds
    const pollInterval = setInterval(async () => {
      // Fetch silently (without showing loading state)
      const hasActiveAugmentations = await fetchAugmentations(true);
      
      // If no active augmentations, stop polling
      if (!hasActiveAugmentations) {
        clearInterval(pollInterval);
      }
    }, 3000); // Poll every 3 seconds

    // Cleanup interval on unmount or when dependencies change
    return () => clearInterval(pollInterval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagination.page, statusFilter]);


  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this augmentation?')) {
      return;
    }

    try {
      await augmentationService.deleteAugmentation(id);
      setAugmentations(augmentations.filter(aug => aug._id !== id));
    } catch (error) {
      alert('Failed to delete augmentation');
    }
  };

  const handleDownload = async (id, name) => {
    try {
      const blob = await augmentationService.downloadAugmentedDataset(id);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${name}_augmented.zip`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      alert('Failed to download augmented dataset');
    }
  };

  const handleOpenFeedback = (augmentation) => {
    setSelectedAugmentation(augmentation);
    setShowFeedbackModal(true);
    setFeedbackData({
      rating: 5,
      feedback: '',
      improvements: '',
      wouldRecommend: true,
      category: 'quality'
    });
    setFeedbackError('');
  };

  const handleCloseFeedback = () => {
    setShowFeedbackModal(false);
    setSelectedAugmentation(null);
    setFeedbackError('');
  };

  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    setFeedbackLoading(true);
    setFeedbackError('');

    try {
      await feedbackService.submitFeedback({
        augmentationId: selectedAugmentation._id,
        rating: feedbackData.rating,
        feedback: feedbackData.feedback,
        improvements: feedbackData.improvements,
        wouldRecommend: feedbackData.wouldRecommend,
        category: feedbackData.category
      });
      
      alert('Thank you for your feedback!');
      handleCloseFeedback();
    } catch (error) {
      setFeedbackError(error.response?.data?.error || 'Failed to submit feedback');
    } finally {
      setFeedbackLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        minHeight: '60vh',
        padding: 'clamp(20px, 4vw, 40px)'
      }}>
        <p style={{ fontSize: 'clamp(16px, 2vw, 18px)', color: '#000000' }}>Loading augmentations...</p>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: 'clamp(16px, 2.5vw, 28px)',
      maxWidth: '1400px',
      margin: '0 auto'
    }}>
      {/* Header */}
      <header style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: 'clamp(16px, 2.5vw, 24px)',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <h1 style={{ 
          fontSize: 'clamp(18px, 2.8vw, 26px)',
          fontWeight: '600',
          color: '#030303',
          fontFamily: 'Inter'
        }}>
          Augmentations
        </h1>
        <Link to="/augmentations/create" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: 'clamp(8px, 1.5vw, 10px) clamp(14px, 2vw, 18px)',
          background: '#94C5CC',
          borderRadius: '6px',
          color: '#F8F8F8',
          fontFamily: 'Inter',
          fontSize: 'clamp(12px, 1.6vw, 14px)',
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
      </header>

      {/* Filter Tabs */}
      <div style={{ 
        display: 'flex', 
        gap: 'clamp(8px, 1.5vw, 12px)',
        marginBottom: 'clamp(24px, 4vw, 40px)',
        flexWrap: 'wrap'
      }}>
        {['all', 'pending', 'processing', 'completed', 'failed'].map(status => (
          <button
            key={status}
            onClick={() => { setStatusFilter(status); setPagination(prev => ({ ...prev, page: 1 })); }}
            style={{
              padding: 'clamp(8px, 1.5vw, 12px) clamp(16px, 2.5vw, 24px)',
              background: statusFilter === status ? '#94C5CC' : 'transparent',
              color: statusFilter === status ? '#F8F8F8' : '#030303',
              border: `1px solid ${statusFilter === status ? '#94C5CC' : '#ddd'}`,
              borderRadius: '8px',
              fontFamily: 'Inter',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '400',
              cursor: 'pointer',
              textTransform: 'capitalize',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              if (statusFilter !== status) {
                e.currentTarget.style.background = '#f0f0f0';
                e.currentTarget.style.borderColor = '#94C5CC';
              } else {
                e.currentTarget.style.background = '#7fb3ba';
              }
            }}
            onMouseLeave={(e) => {
              if (statusFilter !== status) {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.borderColor = '#ddd';
              } else {
                e.currentTarget.style.background = '#94C5CC';
              }
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            {status}
          </button>
        ))}
      </div>

      {error && (
        <div style={{
          background: '#fee',
          border: '1px solid #fcc',
          color: '#c33',
          padding: 'clamp(12px, 2vw, 16px)',
          borderRadius: '8px',
          marginBottom: 'clamp(16px, 3vw, 24px)',
          fontFamily: 'Inter',
          fontSize: 'clamp(14px, 2vw, 16px)'
        }}>
          {error}
        </div>
      )}

      {augmentations.length > 0 ? (
        <>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
            gap: 'clamp(20px, 4vw, 32px)',
            marginBottom: 'clamp(24px, 4vw, 40px)'
          }}>
            {augmentations.map((aug) => (
              <div 
                key={aug._id} 
                style={{ 
                  background: '#ffffff',
                  borderRadius: '12px',
                  padding: 'clamp(20px, 3vw, 32px)',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <h3 style={{ 
                  fontSize: 'clamp(20px, 3vw, 24px)',
                  fontWeight: '600',
                  color: '#030303',
                  marginBottom: 'clamp(8px, 1.5vw, 12px)',
                  fontFamily: 'Inter'
                }}>
                  {aug.name}
                </h3>
                
                <p style={{ 
                  fontSize: 'clamp(14px, 2vw, 16px)',
                  color: '#666',
                  marginBottom: 'clamp(12px, 2vw, 16px)',
                  fontFamily: 'Inter',
                  lineHeight: '1.5'
                }}>
                  {aug.description}
                </p>
                
                <div style={{ 
                  display: 'flex', 
                  gap: '8px', 
                  marginBottom: 'clamp(12px, 2vw, 16px)',
                  flexWrap: 'wrap',
                  alignItems: 'center'
                }}>
                  <span style={{
                    padding: '6px 12px',
                    background: aug.status === 'completed' ? '#d4edda' : 
                                aug.status === 'processing' ? '#d1ecf1' : 
                                aug.status === 'failed' ? '#f8d7da' : '#fff3cd',
                    color: aug.status === 'completed' ? '#155724' : 
                           aug.status === 'processing' ? '#0c5460' : 
                           aug.status === 'failed' ? '#721c24' : '#856404',
                    borderRadius: '4px',
                    fontSize: 'clamp(12px, 1.5vw, 13px)',
                    fontFamily: 'Inter',
                    fontWeight: '500',
                    textTransform: 'capitalize'
                  }}>
                    {aug.status}
                  </span>
                  {aug.progress !== undefined && aug.status === 'processing' && (
                    <span style={{ 
                      fontSize: 'clamp(12px, 1.5vw, 14px)',
                      color: '#030303',
                      fontFamily: 'Inter',
                      fontWeight: '500'
                    }}>
                      {aug.progress}%
                    </span>
                  )}
                </div>
                
                {/* Techniques */}
                {aug.techniques && aug.techniques.length > 0 && (
                  <div style={{ marginBottom: 'clamp(12px, 2vw, 16px)' }}>
                    <strong style={{ 
                      fontSize: 'clamp(13px, 2vw, 14px)',
                      color: '#030303',
                      fontFamily: 'Inter',
                      display: 'block',
                      marginBottom: '8px'
                    }}>
                      Techniques ({aug.techniques.length}):
                    </strong>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {aug.techniques.slice(0, 3).map((tech, idx) => (
                        <span 
                          key={idx}
                          style={{
                            padding: '4px 10px',
                            background: '#f0f0f0',
                            borderRadius: '4px',
                            fontSize: 'clamp(11px, 1.5vw, 12px)',
                            color: '#333',
                            fontFamily: 'Inter'
                          }}
                        >
                          {tech.id || null}
                        </span>
                      ))}
                      {aug.techniques.length > 3 && (
                        <span style={{
                          padding: '4px 10px',
                          background: '#f0f0f0',
                          borderRadius: '4px',
                          fontSize: 'clamp(11px, 1.5vw, 12px)',
                          color: '#333',
                          fontFamily: 'Inter'
                        }}>
                          +{aug.techniques.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}
                
                {aug.resultFileSize && (
                  <div style={{ 
                    marginBottom: 'clamp(12px, 2vw, 16px)',
                    fontSize: 'clamp(13px, 2vw, 14px)',
                    color: '#666',
                    fontFamily: 'Inter'
                  }}>
                    Output: {(aug.resultFileSize / (1024 * 1024)).toFixed(2)} MB
                  </div>
                )}
                
                {/* Actions */}
                <div style={{ 
                  display: 'flex', 
                  gap: '8px', 
                  marginTop: 'auto',
                  paddingTop: 'clamp(12px, 2vw, 16px)',
                  flexWrap: 'wrap'
                }}>
                  {aug.status === 'completed' && (
                    <>
                      <button 
                        onClick={() => handleDownload(aug._id, aug.name)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '8px 16px',
                          background: '#28a745',
                          color: '#fff',
                          borderRadius: '6px',
                          fontSize: 'clamp(13px, 2vw, 14px)',
                          fontFamily: 'Inter',
                          fontWeight: '500',
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#218838'}
                        onMouseLeave={(e) => e.currentTarget.style.background = '#28a745'}
                        onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
                        onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        <FontAwesomeIcon icon={faDownload} />
                        Download
                      </button>
                      <button 
                        onClick={() => handleOpenFeedback(aug)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '8px 16px',
                          background: '#007bff',
                          color: '#fff',
                          borderRadius: '6px',
                          fontSize: 'clamp(13px, 2vw, 14px)',
                          fontFamily: 'Inter',
                          fontWeight: '500',
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#0056b3'}
                        onMouseLeave={(e) => e.currentTarget.style.background = '#007bff'}
                        onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
                        onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        <FontAwesomeIcon icon={faCommentDots} />
                        Feedback
                      </button>
                    </>
                  )}
                  <button 
                    onClick={() => handleDelete(aug._id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 16px',
                      background: '#dc3545',
                      color: '#fff',
                      borderRadius: '6px',
                      fontSize: 'clamp(13px, 2vw, 14px)',
                      fontFamily: 'Inter',
                      fontWeight: '500',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = '#c82333'}
                    onMouseLeave={(e) => e.currentTarget.style.background = '#dc3545'}
                    onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
                    onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <FontAwesomeIcon icon={faTrash} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Pagination */}
          {pagination.total > pagination.limit && (
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center',
              gap: 'clamp(12px, 2vw, 20px)',
              marginTop: 'clamp(24px, 4vw, 40px)'
            }}>
              <button 
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                disabled={pagination.page === 1}
                style={{
                  padding: '10px 20px',
                  background: pagination.page === 1 ? '#f0f0f0' : '#fff',
                  color: pagination.page === 1 ? '#999' : '#030303',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  fontSize: 'clamp(13px, 2vw, 14px)',
                  fontFamily: 'Inter',
                  cursor: pagination.page === 1 ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  if (pagination.page !== 1) {
                    e.currentTarget.style.background = '#f8f8f8';
                    e.currentTarget.style.borderColor = '#94C5CC';
                  }
                }}
                onMouseLeave={(e) => {
                  if (pagination.page !== 1) {
                    e.currentTarget.style.background = '#fff';
                    e.currentTarget.style.borderColor = '#ddd';
                  }
                }}
                onMouseDown={(e) => { if (pagination.page !== 1) e.currentTarget.style.transform = 'scale(0.98)'; }}
                onMouseUp={(e) => { if (pagination.page !== 1) e.currentTarget.style.transform = 'scale(1)'; }}
              >
                Previous
              </button>
              <span style={{ 
                fontSize: 'clamp(14px, 2vw, 16px)',
                color: '#030303',
                fontFamily: 'Inter'
              }}>
                Page {pagination.page} of {Math.ceil(pagination.total / pagination.limit)}
              </span>
              <button 
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                disabled={pagination.page >= Math.ceil(pagination.total / pagination.limit)}
                style={{
                  padding: '10px 20px',
                  background: pagination.page >= Math.ceil(pagination.total / pagination.limit) ? '#f0f0f0' : '#fff',
                  color: pagination.page >= Math.ceil(pagination.total / pagination.limit) ? '#999' : '#030303',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  fontSize: 'clamp(13px, 2vw, 14px)',
                  fontFamily: 'Inter',
                  cursor: pagination.page >= Math.ceil(pagination.total / pagination.limit) ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  if (pagination.page < Math.ceil(pagination.total / pagination.limit)) {
                    e.currentTarget.style.background = '#f8f8f8';
                    e.currentTarget.style.borderColor = '#94C5CC';
                  }
                }}
                onMouseLeave={(e) => {
                  if (pagination.page < Math.ceil(pagination.total / pagination.limit)) {
                    e.currentTarget.style.background = '#fff';
                    e.currentTarget.style.borderColor = '#ddd';
                  }
                }}
                onMouseDown={(e) => { if (pagination.page < Math.ceil(pagination.total / pagination.limit)) e.currentTarget.style.transform = 'scale(0.98)'; }}
                onMouseUp={(e) => { if (pagination.page < Math.ceil(pagination.total / pagination.limit)) e.currentTarget.style.transform = 'scale(1)'; }}
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div style={{ 
          textAlign: 'center',
          padding: 'clamp(40px, 8vw, 80px) clamp(20px, 4vw, 40px)',
          background: '#fff',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <p style={{ 
            fontSize: 'clamp(18px, 3vw, 20px)',
            color: '#666',
            marginBottom: 'clamp(20px, 3vw, 32px)',
            fontFamily: 'Inter'
          }}>
            No augmentations found.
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
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#7fb3ba'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#94C5CC'}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <FontAwesomeIcon icon={faPlus} />
            Create Your First Augmentation
          </Link>
        </div>
      )}

      {/* Feedback Modal */}
      {showFeedbackModal && selectedAugmentation && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}
          onClick={handleCloseFeedback}
        >
          <div 
            style={{
              background: '#FFFFFF',
              borderRadius: '12px',
              maxWidth: '600px',
              width: '100%',
              padding: '40px',
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleCloseFeedback}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'transparent',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                color: '#000000',
                padding: '5px',
                lineHeight: 1
              }}
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>

            <h2 style={{
              fontFamily: 'Inter',
              fontSize: '24px',
              fontWeight: '600',
              color: '#030303',
              marginBottom: '10px'
            }}>
              Share Your Feedback
            </h2>
            
            <p style={{
              fontFamily: 'Inter',
              fontSize: '14px',
              color: '#666',
              marginBottom: '30px'
            }}>
              Help us improve by sharing your experience with "{selectedAugmentation.name}"
            </p>

            {feedbackError && (
              <div style={{
                background: '#fee',
                border: '1px solid #fcc',
                color: '#c33',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '20px',
                fontFamily: 'Inter',
                fontSize: '14px'
              }}>
                {feedbackError}
              </div>
            )}

            <form onSubmit={handleSubmitFeedback}>
              {/* Rating */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#030303',
                  marginBottom: '12px',
                  fontFamily: 'Inter'
                }}>
                  Rating *
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFeedbackData({ ...feedbackData, rating: star })}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        fontSize: '32px',
                        cursor: 'pointer',
                        color: star <= feedbackData.rating ? '#ffc107' : '#ddd',
                        transition: 'color 0.2s ease'
                      }}
                    >
                      <FontAwesomeIcon icon={faStar} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#030303',
                  marginBottom: '8px',
                  fontFamily: 'Inter'
                }}>
                  Category *
                </label>
                <select
                  value={feedbackData.category}
                  onChange={(e) => setFeedbackData({ ...feedbackData, category: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    fontSize: '14px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontFamily: 'Inter',
                    outline: 'none',
                    background: '#fff',
                    cursor: 'pointer'
                  }}
                >
                  <option value="quality">Quality</option>
                  <option value="speed">Speed</option>
                  <option value="features">Features</option>
                  <option value="usability">Usability</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Feedback */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#030303',
                  marginBottom: '8px',
                  fontFamily: 'Inter'
                }}>
                  Your Feedback * (10-1000 characters)
                </label>
                <textarea
                  value={feedbackData.feedback}
                  onChange={(e) => setFeedbackData({ ...feedbackData, feedback: e.target.value })}
                  required
                  minLength={10}
                  maxLength={1000}
                  rows="4"
                  placeholder="Tell us about your experience..."
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    fontSize: '14px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontFamily: 'Inter',
                    outline: 'none',
                    resize: 'vertical',
                    minHeight: '100px',
                    maxHeight: '200px'
                  }}
                />
                <p style={{ fontSize: '12px', color: '#666', marginTop: '4px', fontFamily: 'Inter' }}>
                  {feedbackData.feedback.length}/1000 characters
                </p>
              </div>

              {/* Improvements */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#030303',
                  marginBottom: '8px',
                  fontFamily: 'Inter'
                }}>
                  Suggested Improvements (optional)
                </label>
                <textarea
                  value={feedbackData.improvements}
                  onChange={(e) => setFeedbackData({ ...feedbackData, improvements: e.target.value })}
                  maxLength={1000}
                  rows="3"
                  placeholder="How can we make this better?"
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    fontSize: '14px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontFamily: 'Inter',
                    outline: 'none',
                    resize: 'vertical',
                    minHeight: '80px',
                    maxHeight: '160px'
                  }}
                />
              </div>

              {/* Would Recommend */}
              <div style={{ marginBottom: '30px' }}>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  fontFamily: 'Inter',
                  fontSize: '14px'
                }}>
                  <input
                    type="checkbox"
                    checked={feedbackData.wouldRecommend}
                    onChange={(e) => setFeedbackData({ ...feedbackData, wouldRecommend: e.target.checked })}
                    style={{
                      width: '18px',
                      height: '18px',
                      marginRight: '10px',
                      cursor: 'pointer'
                    }}
                  />
                  <span style={{ fontWeight: '600', color: '#030303' }}>
                    I would recommend this augmentation feature
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={handleCloseFeedback}
                  disabled={feedbackLoading}
                  style={{
                    padding: '10px 20px',
                    background: '#fff',
                    color: '#030303',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: feedbackLoading ? 'not-allowed' : 'pointer',
                    opacity: feedbackLoading ? 0.6 : 1
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={feedbackLoading || feedbackData.feedback.length < 10}
                  style={{
                    padding: '10px 24px',
                    background: feedbackLoading || feedbackData.feedback.length < 10 ? '#ccc' : '#007bff',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '8px',
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: feedbackLoading || feedbackData.feedback.length < 10 ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!feedbackLoading && feedbackData.feedback.length >= 10) {
                      e.currentTarget.style.background = '#0056b3';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!feedbackLoading && feedbackData.feedback.length >= 10) {
                      e.currentTarget.style.background = '#007bff';
                    }
                  }}
                >
                  {feedbackLoading ? 'Submitting...' : 'Submit Feedback'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Augmentations;
