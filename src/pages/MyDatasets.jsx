import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { datasetService } from '../services';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDatabase, faSearch, faTrash, faDownload, faTimes, faFileAlt } from '@fortawesome/free-solid-svg-icons';

const MyDatasets = () => {
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 18, total: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    if (bytes < 1024) return `${bytes.toFixed(2)} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const getTTLInfo = (dataset) => {
    // External datasets don't have TTL
    if (!dataset.ttl && !dataset.expiresAt) {
      return null;
    }

    const ttl = dataset.ttl;
    if (ttl) {
      return {
        daysRemaining: ttl.daysRemaining || 0,
        expiresAt: ttl.expiresAt,
        isExpiringSoon: ttl.isExpiringSoon || ttl.daysRemaining <= 7
      };
    }

    // Fallback: calculate from expiresAt
    if (dataset.expiresAt) {
      const expiresDate = new Date(dataset.expiresAt);
      const now = new Date();
      const daysRemaining = Math.max(0, Math.ceil((expiresDate - now) / (1000 * 60 * 60 * 24)));
      return {
        daysRemaining,
        expiresAt: dataset.expiresAt,
        isExpiringSoon: daysRemaining <= 7
      };
    }

    return null;
  };

  const formatExpirationDate = (expiresAt) => {
    return new Date(expiresAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const fetchDatasets = async () => {
    try {
      setLoading(true);
      setError('');
      const params = { 
        page: pagination.page, 
        limit: pagination.limit,
        search: searchQuery,
        sort: '-createdAt'
      };

      const response = await datasetService.getMyDatasets(params);
      
      const datasetsArray = response.data?.datasets || response.data?.data || response.data || [];
      setDatasets(Array.isArray(datasetsArray) ? datasetsArray : []);
      
      const paginationData = response.pagination || response.data?.pagination || response;
      if (paginationData?.total !== undefined) {
        setPagination(prev => ({ ...prev, total: paginationData.total }));
      }
    } catch (error) {
      setError('Failed to load datasets: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDatasets();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pagination.page, searchQuery]);

  const handleViewMore = (dataset) => {
    setSelectedDataset(dataset);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedDataset(null);
  };

  const handleDelete = async (datasetId) => {
    if (!window.confirm('Are you sure you want to delete this dataset? This action cannot be undone.')) {
      return;
    }

    try {
      setDeleteLoading(true);
      await datasetService.deleteDataset(datasetId);
      setDatasets(datasets.filter(d => d._id !== datasetId));
      closeModal();
      alert('Dataset deleted successfully');
    } catch (error) {
      alert('Failed to delete dataset: ' + (error.response?.data?.error || error.message));
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleDownload = async (datasetId, fileName) => {
    try {
      const blob = await datasetService.downloadDataset(datasetId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName || 'dataset.zip';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      alert('Failed to download dataset: ' + (error.response?.data?.error || error.message));
    }
  };

  console.log(datasets)

  const hasDatasets = datasets.length > 0 || searchQuery.trim() !== '';

  return (
    <>
    <div style={{ backgroundColor: '#F8F8F8', minHeight: '100vh', paddingTop: 0 }}>
      {/* Page Header */}
      <div style={{ textAlign: 'center', padding: 'clamp(16px, 2.5vw, 28px) 16px clamp(16px, 2.5vw, 28px)' }}>
        <h1 className="font-primary font-bold" style={{ 
          fontSize: 'clamp(20px, 3vw, 28px)', 
          lineHeight: '1.2', 
          color: '#000000',
          fontWeight: '700',
          marginBottom: 'clamp(8px, 1.5vw, 12px)'
        }}>
          MY DATASETS
        </h1>
        <p className="font-primary" style={{ 
          fontSize: 'clamp(12px, 1.6vw, 14px)', 
          lineHeight: '1.4', 
          color: '#000000',
          fontWeight: '400',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          Manage all your uploaded datasets in one place.
        </p>
      </div>

      {/* Search Bar */}
      <div style={{ padding: '0 clamp(16px, 3vw, 32px)', marginBottom: 'clamp(16px, 2.5vw, 24px)', maxWidth: '1400px', margin: '0 auto clamp(16px, 2.5vw, 24px)' }}>
        <div style={{ 
          background: '#A1A6B4', 
          height: 'clamp(36px, 4.5vw, 50px)', 
          borderRadius: '6px', 
          display: 'flex', 
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(20px, 4vw, 68px)',
          gap: '15px'
        }}>
          <FontAwesomeIcon icon={faSearch} style={{ 
            fontSize: 'clamp(20px, 2.5vw, 32px)', 
            color: '#000000', 
            opacity: '0.6',
            flexShrink: 0
          }} />
          <input
            type="text"
            placeholder="Search your datasets"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="font-secondary"
            style={{ 
              border: 'none',
              background: 'transparent',
              outline: 'none',
              color: '#000000',
              opacity: '0.6',
              fontSize: 'clamp(16px, 2vw, 32px)',
              fontWeight: '700',
              lineHeight: '1.2',
              flex: 1,
              fontFamily: 'Montserrat',
              minWidth: 0
            }}
          />
        </div>
      </div>

      {/* Upload New Dataset Button */}
      <div style={{ textAlign: 'center', marginBottom: 'clamp(24px, 4vw, 40px)' }}>
        <Link to="/datasets/upload">
          <button style={{
            padding: 'clamp(10px, 1.5vw, 14px) clamp(24px, 3vw, 32px)',
            background: '#000100',
            color: '#F8F8F8',
            border: 'none',
            borderRadius: '8px',
            fontSize: 'clamp(14px, 1.5vw, 16px)',
            fontFamily: 'Inter',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}
          onMouseEnter={(e) => e.target.style.background = '#333333'}
          onMouseLeave={(e) => e.target.style.background = '#000100'}
          >
            + Upload New Dataset
          </button>
        </Link>
      </div>

      {error && <div style={{ color: 'red', textAlign: 'center', marginBottom: '40px' }}>{error}</div>}

      {/* Dataset Cards Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <p className="font-secondary" style={{ fontSize: '20px', color: '#000000' }}>
            Loading your datasets...
          </p>
        </div>
      ) : datasets.length > 0 ? (
        <div style={{ padding: '0 clamp(16px, 3vw, 32px)', maxWidth: '2000px', margin: '0 auto' }}>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(200px, 100%), 1fr))', 
            gap: 'clamp(12px, 2.5vw, 24px)', 
            justifyContent: 'center',
            marginBottom: 'clamp(24px, 4vw, 48px)',
            padding: '0 clamp(12px, 2vw, 24px)'
          }}>
            {datasets.map((dataset) => {
              const ttlInfo = getTTLInfo(dataset);
              return (
              <div key={dataset._id} style={{ 
                width: '100%',
                minHeight: 'clamp(260px, 32vw, 340px)',
                background: '#B9D4ED', 
                borderRadius: '6px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: 'clamp(16px, 2.5vw, 24px) clamp(12px, 2vw, 20px)',
                justifyContent: 'space-between',
                position: 'relative'
              }}>
                {/* TTL Warning Badge */}
                {ttlInfo && ttlInfo.daysRemaining <= 7 && (
                  <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    background: ttlInfo.daysRemaining === 0 ? '#FF6B6B' : '#FFA500',
                    color: '#FFFFFF',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: 'clamp(10px, 1.2vw, 11px)',
                    fontFamily: 'Inter',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.3px'
                  }}>
                    {ttlInfo.daysRemaining === 0 ? 'Expires Today' : `${ttlInfo.daysRemaining}d left`}
                  </div>
                )}

                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center',
                  gap: 'clamp(8px, 1.5vw, 12px)',
                  flex: 1,
                  width: '100%'
                }}>
                  {/* Database Icon */}
                  <FontAwesomeIcon icon={dataset.type === 'batch' ? faDatabase : faFileAlt} style={{ 
                    fontSize: 'clamp(32px, 5vw, 48px)', 
                    color: '#000100'
                  }} />

                  {/* Title */}
                  <div style={{
                    minHeight: 'clamp(32px, 4vw, 44px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%'
                  }}>
                    <h3 style={{ 
                      fontSize: 'clamp(13px, 1.6vw, 16px)', 
                      fontWeight: '600', 
                      color: '#000000',
                      fontFamily: 'Montserrat',
                      textAlign: 'center',
                      margin: '0',
                      textTransform: 'uppercase',
                      letterSpacing: '0.3px',
                      lineHeight: '1.3',
                      overflow: 'hidden',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      wordBreak: 'break-word'
                    }}>
                      {dataset.name}
                    </h3>
                  </div>

                  {/* Metadata */}
                  <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'clamp(4px, 1vw, 8px)' }}>
                    <p style={{ 
                      fontSize: 'clamp(12px, 1.4vw, 14px)', 
                      fontWeight: '400', 
                      color: '#000000',
                      fontFamily: 'Montserrat',
                      margin: '0',
                      textAlign: 'left'
                    }}>
                      Type: {dataset.type ? dataset.type.charAt(0).toUpperCase() + dataset.type.slice(1) : 'N/A'}
                    </p>

                    <p style={{ 
                      fontSize: 'clamp(12px, 1.4vw, 14px)', 
                      fontWeight: '400', 
                      color: '#000000',
                      fontFamily: 'Montserrat',
                      margin: '0',
                      textAlign: 'left'
                    }}>
                      Category: {dataset.category ? dataset.category.charAt(0).toUpperCase() + dataset.category.slice(1) : 'N/A'}
                    </p>

                    <p style={{ 
                      fontSize: 'clamp(12px, 1.4vw, 14px)', 
                      fontWeight: '400', 
                      color: '#000000',
                      fontFamily: 'Montserrat',
                      margin: '0',
                      textAlign: 'left'
                    }}>
                      Size: {formatFileSize(dataset.fileSize || 0)}
                    </p>

                    <p style={{ 
                      fontSize: 'clamp(12px, 1.4vw, 14px)', 
                      fontWeight: '400', 
                      color: '#000000',
                      fontFamily: 'Montserrat',
                      margin: '0',
                      textAlign: 'left'
                    }}>
                      Status: {dataset.status ? dataset.status.charAt(0).toUpperCase() + dataset.status.slice(1) : 'Ready'}
                    </p>

                    {ttlInfo && (
                      <p style={{ 
                        fontSize: 'clamp(12px, 1.4vw, 14px)', 
                        fontWeight: '600', 
                        color: ttlInfo.isExpiringSoon ? '#FF6B6B' : '#000000',
                        fontFamily: 'Montserrat',
                        margin: '0',
                        textAlign: 'left'
                      }}>
                        Expires: {formatExpirationDate(ttlInfo.expiresAt)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div style={{ 
                  display: 'flex', 
                  gap: 'clamp(8px, 1.5vw, 12px)', 
                  width: '100%', 
                  justifyContent: 'center',
                  marginTop: 'clamp(12px, 2vw, 16px)'
                }}>
                  <button 
                    onClick={() => handleViewMore(dataset)} 
                    style={{ 
                      flex: 1,
                      maxWidth: '120px',
                      height: 'clamp(32px, 3.5vw, 36px)', 
                      background: '#000100', 
                      borderRadius: '6px', 
                      color: '#F8F8F8',
                      fontFamily: 'Inter',
                      fontSize: 'clamp(11px, 1.1vw, 12px)',
                      border: 'none',
                      fontWeight: '500',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textTransform: 'uppercase',
                      letterSpacing: '0.3px'
                    }}
                    onMouseEnter={(e) => e.target.style.background = '#333333'}
                    onMouseLeave={(e) => e.target.style.background = '#000100'}
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
            })}
          </div>

          {/* Pagination */}
          {pagination.total > pagination.limit && (
            <div style={{ display: 'flex', gap: 'clamp(10px, 2vw, 20px)', justifyContent: 'center', marginBottom: 'clamp(40px, 6vw, 80px)', flexWrap: 'wrap', alignItems: 'center' }}>
              <button 
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                disabled={pagination.page === 1}
                style={{
                  padding: 'clamp(8px, 1vw, 10px) clamp(15px, 2vw, 20px)',
                  background: pagination.page === 1 ? '#ccc' : '#000100',
                  color: '#F8F8F8',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: pagination.page === 1 ? 'not-allowed' : 'pointer',
                  fontFamily: 'Inter',
                  fontSize: 'clamp(14px, 1.5vw, 16px)',
                  transition: 'all 0.2s ease'
                }}
              >
                Previous
              </button>
              <span style={{ fontFamily: 'Inter', fontSize: 'clamp(14px, 1.5vw, 16px)', display: 'flex', alignItems: 'center', padding: '0 10px' }}>
                Page {pagination.page} of {Math.ceil(pagination.total / pagination.limit)}
              </span>
              <button 
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                disabled={pagination.page >= Math.ceil(pagination.total / pagination.limit)}
                style={{
                  padding: 'clamp(8px, 1vw, 10px) clamp(15px, 2vw, 20px)',
                  background: pagination.page >= Math.ceil(pagination.total / pagination.limit) ? '#ccc' : '#000100',
                  color: '#F8F8F8',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: pagination.page >= Math.ceil(pagination.total / pagination.limit) ? 'not-allowed' : 'pointer',
                  fontFamily: 'Inter',
                  fontSize: 'clamp(14px, 1.5vw, 16px)',
                  transition: 'all 0.2s ease'
                }}
              >
                Next
              </button>
            </div>
          )}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <FontAwesomeIcon icon={faDatabase} style={{ fontSize: '64px', color: '#A1A6B4', marginBottom: '20px' }} />
          {searchQuery.trim() ? (
            <>
              <p className="font-secondary" style={{ fontSize: '20px', color: '#000000', marginBottom: '30px' }}>
                No datasets found matching "{searchQuery}".
              </p>
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  padding: '12px 28px',
                  background: '#000100',
                  color: '#F8F8F8',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontFamily: 'Inter',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.background = '#333333'}
                onMouseLeave={(e) => e.target.style.background = '#000100'}
              >
                Clear Search
              </button>
            </>
          ) : (
            <>
              <p className="font-secondary" style={{ fontSize: '20px', color: '#000000', marginBottom: '30px' }}>
                You haven't uploaded any datasets yet.
              </p>
              <Link to="/datasets/upload">
                <button style={{
                  padding: '12px 28px',
                  background: '#000100',
                  color: '#F8F8F8',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontFamily: 'Inter',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => e.target.style.background = '#333333'}
                onMouseLeave={(e) => e.target.style.background = '#000100'}
                >
                  Upload Your First Dataset
                </button>
              </Link>
            </>
          )}
        </div>
      )}
    </div>

    {/* Modal */}
    {showModal && selectedDataset && (
      <div style={{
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
      }} onClick={closeModal}>
        <div style={{
          background: '#FFFFFF',
          borderRadius: '12px',
          maxWidth: '600px',
          width: '100%',
          padding: '40px',
          position: 'relative',
          maxHeight: '90vh',
          overflowY: 'auto'
        }} onClick={(e) => e.stopPropagation()}>
          {/* Close Button */}
          <button
            onClick={closeModal}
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

          {/* Modal Content */}
          <h2 style={{
            fontFamily: 'Inter',
            fontSize: '24px',
            fontWeight: '400',
            color: '#94C5CC',
            textAlign: 'center',
            marginBottom: '30px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            paddingRight: '40px'
          }}>
            {selectedDataset.name}
          </h2>

          <div style={{ marginBottom: '30px' }}>
            <p style={{
              fontFamily: 'Inter',
              fontSize: '14px',
              fontWeight: '700',
              color: '#000000',
              marginBottom: '10px'
            }}>
              DESCRIPTION :
            </p>
            <p style={{
              fontFamily: 'Inter',
              fontSize: '14px',
              fontWeight: '400',
              color: '#000000',
              lineHeight: '1.6'
            }}>
              {selectedDataset.description || 'No description provided'}
            </p>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <p style={{
              fontFamily: 'Inter',
              fontSize: '14px',
              fontWeight: '700',
              color: '#000000',
              marginBottom: '15px'
            }}>
              METADATA :
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <span style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: '400',
                  color: '#000000',
                  minWidth: '140px'
                }}>
                  Type :
                </span>
                <span style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: '400',
                  color: '#000000'
                }}>
                  {selectedDataset.type ? selectedDataset.type.charAt(0).toUpperCase() + selectedDataset.type.slice(1) : 'N/A'}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <span style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: '400',
                  color: '#000000',
                  minWidth: '140px'
                }}>
                  Category :
                </span>
                <span style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: '400',
                  color: '#000000'
                }}>
                  {selectedDataset.category ? selectedDataset.category.charAt(0).toUpperCase() + selectedDataset.category.slice(1) : 'N/A'}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <span style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: '400',
                  color: '#000000',
                  minWidth: '140px'
                }}>
                  File Size :
                </span>
                <span style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: '400',
                  color: '#000000'
                }}>
                  {formatFileSize(selectedDataset.fileSize || 0)}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <span style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: '400',
                  color: '#000000',
                  minWidth: '140px'
                }}>
                  Status :
                </span>
                <span style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: '400',
                  color: '#000000'
                }}>
                  {selectedDataset.status ? selectedDataset.status.charAt(0).toUpperCase() + selectedDataset.status.slice(1) : 'Ready'}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline' }}>
                <span style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: '400',
                  color: '#000000',
                  minWidth: '140px'
                }}>
                  Uploaded :
                </span>
                <span style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: '400',
                  color: '#000000'
                }}>
                  {new Date(selectedDataset.createdAt).toLocaleDateString()}
                </span>
              </div>

              {selectedDataset.metadata?.fileCount && (
                <div style={{ display: 'flex', alignItems: 'baseline' }}>
                  <span style={{
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    fontWeight: '400',
                    color: '#000000',
                    minWidth: '140px'
                  }}>
                    File Count :
                  </span>
                  <span style={{
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    fontWeight: '400',
                    color: '#000000'
                  }}>
                    {selectedDataset.metadata.fileCount} files
                  </span>
                </div>
              )}

              {(() => {
                const ttlInfo = getTTLInfo(selectedDataset);
                return ttlInfo && (
                  <>
                    <div style={{ display: 'flex', alignItems: 'baseline' }}>
                      <span style={{
                        fontFamily: 'Inter',
                        fontSize: '14px',
                        fontWeight: '400',
                        color: '#000000',
                        minWidth: '140px'
                      }}>
                        Expires On :
                      </span>
                      <span style={{
                        fontFamily: 'Inter',
                        fontSize: '14px',
                        fontWeight: '600',
                        color: ttlInfo.isExpiringSoon ? '#FF6B6B' : '#000000'
                      }}>
                        {formatExpirationDate(ttlInfo.expiresAt)}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'baseline' }}>
                      <span style={{
                        fontFamily: 'Inter',
                        fontSize: '14px',
                        fontWeight: '400',
                        color: '#000000',
                        minWidth: '140px'
                      }}>
                        Days Remaining :
                      </span>
                      <span style={{
                        fontFamily: 'Inter',
                        fontSize: '14px',
                        fontWeight: '700',
                        color: ttlInfo.daysRemaining === 0 ? '#FF6B6B' : ttlInfo.isExpiringSoon ? '#FFA500' : '#4CAF50'
                      }}>
                        {ttlInfo.daysRemaining} {ttlInfo.daysRemaining === 1 ? 'day' : 'days'}
                      </span>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>

          {/* TTL Notice */}
          {(() => {
            const ttlInfo = getTTLInfo(selectedDataset);
            return ttlInfo && (
              <div style={{
                background: ttlInfo.isExpiringSoon ? '#FFF3CD' : '#E8F4F8',
                border: `1px solid ${ttlInfo.isExpiringSoon ? '#FFA500' : '#94C5CC'}`,
                borderRadius: '8px',
                padding: '15px',
                marginBottom: '20px'
              }}>
                <p style={{
                  fontFamily: 'Inter',
                  fontSize: '13px',
                  fontWeight: '600',
                  color: '#000000',
                  margin: '0 0 8px 0'
                }}>
                  Dataset Expiration Notice
                </p>
                <p style={{
                  fontFamily: 'Inter',
                  fontSize: '12px',
                  fontWeight: '400',
                  color: '#000000',
                  lineHeight: '1.5',
                  margin: 0
                }}>
                  {ttlInfo.daysRemaining === 0 
                    ? 'This dataset expires today and will be automatically deleted at 2:00 AM UTC.'
                    : ttlInfo.isExpiringSoon
                    ? `This dataset will be automatically deleted in ${ttlInfo.daysRemaining} ${ttlInfo.daysRemaining === 1 ? 'day' : 'days'}. Download it now if you want to keep it.`
                    : `All user-uploaded datasets have a 30-day lifespan. This dataset will be deleted on ${formatExpirationDate(ttlInfo.expiresAt)}.`
                  }
                </p>
              </div>
            );
          })()}

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '30px' }}>
            <button
              onClick={() => handleDownload(selectedDataset._id, selectedDataset.fileName)}
              style={{
                width: '140px',
                height: '40px',
                background: '#94C5CC',
                borderRadius: '8px',
                border: 'none',
                color: '#000000',
                fontFamily: 'Inter',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => e.target.style.background = '#7fb3bc'}
              onMouseLeave={(e) => e.target.style.background = '#94C5CC'}
            >
              <FontAwesomeIcon icon={faDownload} />
              Download
            </button>

            <button
              onClick={() => handleDelete(selectedDataset._id)}
              disabled={deleteLoading}
              style={{
                width: '140px',
                height: '40px',
                background: '#FF6B6B',
                borderRadius: '8px',
                border: 'none',
                color: '#FFFFFF',
                fontFamily: 'Inter',
                fontSize: '14px',
                fontWeight: '500',
                cursor: deleteLoading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                opacity: deleteLoading ? 0.6 : 1,
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => !deleteLoading && (e.target.style.background = '#ff5252')}
              onMouseLeave={(e) => !deleteLoading && (e.target.style.background = '#FF6B6B')}
            >
              <FontAwesomeIcon icon={faTrash} />
              {deleteLoading ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </div>
    )}
    </>
  );
};

export default MyDatasets;
