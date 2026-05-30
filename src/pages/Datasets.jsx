import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { datasetService } from '../services';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDatabase, faSearch, faFilter, faTimes } from '@fortawesome/free-solid-svg-icons';

const Datasets = () => {
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalDatasets, setTotalDatasets] = useState(0); // ✅ ADD THIS
  const itemsPerPage = 18;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSource, setSelectedSource] = useState('');
  const [sortBy, setSortBy] = useState('-downloadCount');
  const [selectedDataset, setSelectedDataset] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const fetchDatasets = async (resetPage = false) => {
    try {
      setLoading(true);
      setError('');
      
      const pageToFetch = resetPage ? 1 : currentPage;
      
      const params = { 
        page: pageToFetch,
        limit: itemsPerPage,
        search: searchQuery,
        sort: sortBy
      };

      if (selectedCategory) params.category = selectedCategory;
      if (selectedSource) params.source = selectedSource;
      
      // Always fetch only public datasets (internal + external)
      const response = await datasetService.getPublicDatasets(params);
      
      
      // Handle different response structures
      const datasetsArray = response.data?.datasets || response.data?.data || response.data || [];
      const newDatasets = Array.isArray(datasetsArray) ? datasetsArray : [];
      
      // Update datasets
      setDatasets(newDatasets);
      
      // Update page navigation info
      if (resetPage) {
        setCurrentPage(1);
      }
      
      // ✅ FIXED: Extract hasMore from response root level
      const hasMoreData = response.hasMore !== undefined 
        ? response.hasMore 
        : response.data?.hasMore !== undefined 
          ? response.data.hasMore 
          : newDatasets.length >= itemsPerPage;
      
      setHasMore(hasMoreData);
      
      
      // Update total count if available
      if (response.total !== undefined) {
        setTotalDatasets(response.total);
      } else if (response.data?.total !== undefined) {
        setTotalDatasets(response.data.total);
      }
    } catch (error) {
      setError('Failed to load datasets: ' + (error.response?.data?.error || error.message));
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Reset to page 1 when filters change
    setCurrentPage(1);
    fetchDatasets(true);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, selectedCategory, selectedSource, sortBy]);

  useEffect(() => {
    // Fetch current page when page changes (but not on initial mount with filters)
    if (currentPage > 1) {
      fetchDatasets(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);

  const handleViewMore = (dataset) => {
    setSelectedDataset(dataset);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedDataset(null);
  };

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
          POPULAR DATASETS
        </h1>
        <p className="font-primary" style={{ 
          fontSize: 'clamp(12px, 1.6vw, 14px)', 
          lineHeight: '1.4', 
          color: '#000000',
          fontWeight: '400',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          Explore the most used datasets to enhance your data augmentation workflow.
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
            placeholder="Search datasets"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="font-secondary placeholder-gray-500"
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
          <div style={{ 
            width: 'clamp(40px, 4vw, 50px)', 
            height: 'clamp(40px, 4vw, 50px)', 
            background: 'transparent', 
            borderRadius: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexShrink: 0,
            border: 'none'
          }}
          onClick={() => setShowFilters(!showFilters)}
          >
            <FontAwesomeIcon icon={faFilter} style={{ fontSize: 'clamp(16px, 2vw, 24px)', color: '#000000', opacity: '0.6' }} />
          </div>
        </div>
      </div>

      {/* Filter Controls */}
      {showFilters && (
        <div style={{ padding: '0 clamp(16px, 3vw, 32px)', marginBottom: 'clamp(16px, 2.5vw, 24px)', maxWidth: '1400px', margin: '0 auto clamp(16px, 2.5vw, 24px)' }}>
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center' }}>
            {/* Source Filter */}
            <select
              value={selectedSource}
              onChange={(e) => {
                setSelectedSource(e.target.value);
                setCurrentPage(1);
              }}
              style={{
                padding: 'clamp(8px, 1vw, 12px) clamp(12px, 1.5vw, 16px)',
                borderRadius: '8px',
                border: '2px solid #94C5CC',
                background: '#F8F8F8',
                fontSize: 'clamp(12px, 1.2vw, 14px)',
                fontFamily: 'Inter',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="">All Sources</option>
              <option value="internal">Internal (Website Users)</option>
              <option value="kaggle">Kaggle</option>
              <option value="uci">UCI Repository</option>
            </select>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              style={{
                padding: 'clamp(8px, 1vw, 12px) clamp(12px, 1.5vw, 16px)',
                borderRadius: '8px',
                border: '2px solid #94C5CC',
                background: '#F8F8F8',
                fontSize: 'clamp(12px, 1.2vw, 14px)',
                fontFamily: 'Inter',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="">All Categories</option>
              <option value="classification">Classification</option>
              <option value="regression">Regression</option>
              <option value="clustering">Clustering</option>
              <option value="text">Text</option>
              <option value="image">Image</option>
              <option value="timeseries">Time Series</option>
              <option value="other">Other</option>
            </select>

            {/* Sort Filter */}
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              style={{
                padding: 'clamp(8px, 1vw, 12px) clamp(12px, 1.5vw, 16px)',
                borderRadius: '8px',
                border: '2px solid #94C5CC',
                background: '#F8F8F8',
                fontSize: 'clamp(12px, 1.2vw, 14px)',
                fontFamily: 'Inter',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="-downloadCount">Most Downloaded</option>
              <option value="downloadCount">Least Downloaded</option>
              <option value="-createdAt">Newest</option>
              <option value="createdAt">Oldest</option>
              <option value="name">Name (A-Z)</option>
              <option value="-name">Name (Z-A)</option>
            </select>

            {/* Clear Filters Button */}
            {(selectedSource || selectedCategory || sortBy !== '-downloadCount') && (
              <button
                onClick={() => {
                  setSelectedSource('');
                  setSelectedCategory('');
                  setSortBy('-downloadCount');
                  setCurrentPage(1);
                }}
                style={{
                  padding: 'clamp(8px, 1vw, 12px) clamp(12px, 1.5vw, 16px)',
                  borderRadius: '8px',
                  border: '2px solid #000100',
                  background: 'transparent',
                  fontSize: 'clamp(12px, 1.2vw, 14px)',
                  fontFamily: 'Inter',
                  cursor: 'pointer',
                  color: '#000100',
                  fontWeight: '500'
                }}
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      )}

      {error && <div style={{ color: 'red', textAlign: 'center', marginBottom: '40px' }}>{error}</div>}

      {/* Dataset Cards Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <p className="font-secondary" style={{ fontSize: '20px', color: '#000000' }}>
            Loading datasets...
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
            {datasets.map((dataset) => (
              <div key={dataset._id || dataset.id} style={{ 
                width: '100%',
                height: 'clamp(240px, 30vw, 320px)',
                background: '#B9D4ED', 
                borderRadius: '6px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: 'clamp(16px, 2.5vw, 24px) clamp(12px, 2vw, 20px)',
                justifyContent: 'space-between'
              }}>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center',
                  gap: 'clamp(8px, 1.5vw, 12px)',
                  flex: 1,
                  width: '100%'
                }}>
                  {/* Database Icon */}
                  <FontAwesomeIcon icon={faDatabase} style={{ 
                    fontSize: 'clamp(32px, 5vw, 48px)', 
                    color: '#000100'
                  }} />

                  {/* Title - Fixed height container */}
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
                      {dataset.name || dataset.title || 'TITLE'}
                    </h3>
                  </div>

                  <p style={{ 
                    fontSize: 'clamp(14px, 1.5vw, 16px)', 
                    fontWeight: '400', 
                    color: '#000000',
                    fontFamily: 'Montserrat',
                    margin: '0',
                    textAlign: 'left',
                    width: '100%'
                  }}>
                    Category: {dataset.category ? dataset.category.charAt(0).toUpperCase() + dataset.category.slice(1) : 'N/A'}
                  </p>

                  {/* Source */}
                  <p style={{ 
                    fontSize: 'clamp(14px, 1.5vw, 16px)', 
                    fontWeight: '400', 
                    color: '#000000',
                    fontFamily: 'Montserrat',
                    margin: '0',
                    textAlign: 'left',
                    width: '100%'
                  }}>
                    Source : {dataset.source === 'kaggle' ? 'Kaggle' : dataset.source === 'uci' ? 'UCI' : dataset.owner || 'Internal'}
                  </p>
                </div>

                {/* View More Button - Always at bottom */}
                <button 
                  onClick={() => handleViewMore(dataset)} 
                  style={{ 
                    width: '100%',
                    maxWidth: '140px',
                    height: 'clamp(35px, 4vw, 40px)', 
                    background: '#000100', 
                    borderRadius: '8px', 
                    color: '#F8F8F8',
                    fontFamily: 'Inter',
                    fontSize: 'clamp(12px, 1.2vw, 14px)',
                    border: 'none',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    flexShrink: 0
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#333333'}
                  onMouseLeave={(e) => e.target.style.background = '#000100'}
                >
                  View More
                </button>
              </div>
            ))}
          </div>

          {/* Page Navigation */}
          {(currentPage > 1 || hasMore) && (
            <div style={{ display: 'flex', gap: 'clamp(10px, 2vw, 20px)', justifyContent: 'center', marginBottom: 'clamp(40px, 6vw, 80px)', flexWrap: 'wrap', alignItems: 'center' }}>
              <button 
                onClick={() => setCurrentPage(prev => prev - 1)}
                disabled={currentPage === 1}
                style={{
                  padding: 'clamp(8px, 1vw, 10px) clamp(15px, 2vw, 20px)',
                  background: currentPage === 1 ? '#ccc' : '#000100',
                  color: '#F8F8F8',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                  fontFamily: 'Inter',
                  fontSize: 'clamp(14px, 1.5vw, 16px)',
                  transition: 'all 0.2s ease'
                }}
              >
                Previous
              </button>
              <span style={{ fontFamily: 'Inter', fontSize: 'clamp(14px, 1.5vw, 16px)', display: 'flex', alignItems: 'center', padding: '0 10px', flexDirection: 'column', gap: '4px' }}>
                <span>Page {currentPage}</span>
              </span>
              <button 
                onClick={() => setCurrentPage(prev => prev + 1)}
                disabled={!hasMore}
                style={{
                  padding: 'clamp(8px, 1vw, 10px) clamp(15px, 2vw, 20px)',
                  background: !hasMore ? '#ccc' : '#000100',
                  color: '#F8F8F8',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: !hasMore ? 'not-allowed' : 'pointer',
                  fontFamily: 'Inter',
                  fontSize: 'clamp(14px, 1.5vw, 16px)',
                  transition: 'all 0.2s ease'
                }}
              >
                {hasMore ? 'Next Page' : 'No More Pages'}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '80px 0' }}>
          <p className="font-secondary" style={{ fontSize: '24px', color: '#000000' }}>
            No datasets found.
          </p>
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
          maxWidth: '500px',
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
            letterSpacing: '1px'
          }}>
            {selectedDataset.name || selectedDataset.title}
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
              {selectedDataset.description || selectedDataset.subtitle || 'No description available'}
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
                  Source :
                </span>
                <span style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  fontWeight: '400',
                  color: '#000000'
                }}>
                  {selectedDataset.owner || (selectedDataset.source === 'uci' ? 'UCI ML Repository' : selectedDataset.source === 'kaggle' ? 'Kaggle' : 'Internal')}
                </span>
              </div>

              {selectedDataset.license && (
                <div style={{ display: 'flex', alignItems: 'baseline' }}>
                  <span style={{
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    fontWeight: '400',
                    color: '#000000',
                    minWidth: '140px'
                  }}>
                    License :
                  </span>
                  <span style={{
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    fontWeight: '400',
                    color: '#000000'
                  }}>
                    {selectedDataset.license}
                  </span>
                </div>
              )}

              {selectedDataset.lastUpdated && (
                <div style={{ display: 'flex', alignItems: 'baseline' }}>
                  <span style={{
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    fontWeight: '400',
                    color: '#000000',
                    minWidth: '140px'
                  }}>
                    Last Updated :
                  </span>
                  <span style={{
                    fontFamily: 'Inter',
                    fontSize: '14px',
                    fontWeight: '400',
                    color: '#000000'
                  }}>
                    {selectedDataset.lastUpdated}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Download Button */}
          {(selectedDataset.source === 'kaggle' || selectedDataset.source === 'uci' || selectedDataset.url) ? (
            <a
              href={selectedDataset.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                width: '140px',
                height: '40px',
                background: '#B9D4ED',
                borderRadius: '8px',
                border: 'none',
                color: '#000000',
                fontFamily: 'Inter',
                fontSize: '14px',
                fontWeight: '400',
                cursor: 'pointer',
                margin: '0 auto',
                textDecoration: 'none',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              View on {selectedDataset.source === 'kaggle' ? 'Kaggle' : 'UCI'}
            </a>
          ) : (
            <button
              style={{
                width: '140px',
                height: '40px',
                background: '#B9D4ED',
                borderRadius: '8px',
                border: 'none',
                color: '#000000',
                fontFamily: 'Inter',
                fontSize: '14px',
                fontWeight: '400',
                cursor: 'pointer',
                margin: '0 auto',
                display: 'block'
              }}
            >
              Download
            </button>
          )}
        </div>
      </div>
    )}
    </>
  );
};

export default Datasets;
