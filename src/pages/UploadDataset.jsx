import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { datasetService } from '../services';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUpload, faFileZipper, faCheckCircle } from '@fortawesome/free-solid-svg-icons';

const UploadDataset = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'other',
    isPublic: false,
    tags: '',
  });
  
  const [file, setFile] = useState(null);

  const categories = [
    { value: 'classification', label: 'Classification' },
    { value: 'regression', label: 'Regression' },
    { value: 'clustering', label: 'Clustering' },
    { value: 'text', label: 'Text' },
    { value: 'image', label: 'Image' },
    { value: 'timeseries', label: 'Time Series' },
    { value: 'other', label: 'Other' },
  ];

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    
    if (!selectedFile) {
      setFile(null);
      return;
    }

    // Validate file type
    if (!selectedFile.name.toLowerCase().endsWith('.zip')) {
      setError('Please upload a ZIP file');
      setFile(null);
      return;
    }

    // Validate file size (500MB max)
    const maxSize = 500 * 1024 * 1024; // 500MB in bytes
    if (selectedFile.size > maxSize) {
      setError('File size exceeds 500MB limit');
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    try {
      setLoading(true);
      setError('');

      // Create FormData
      const data = new FormData();
      data.append('file', file);
      data.append('name', formData.name);
      data.append('description', formData.description);
      data.append('type', 'batch'); // Required by backend for ZIP files
      data.append('category', formData.category);
      data.append('isPublic', formData.isPublic.toString());
      
      // Handle tags - convert comma-separated string to array
      if (formData.tags.trim()) {
        const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(Boolean);
        tagsArray.forEach(tag => data.append('tags[]', tag));
      }

      await datasetService.uploadDataset(data);
      
      // Success - navigate to my datasets page
      navigate('/my-datasets');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload dataset');
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div style={{
      padding: 'clamp(20px, 4vw, 40px)',
      maxWidth: '1000px',
      margin: '0 auto'
    }}>
      <h1 style={{ 
        fontSize: 'clamp(18px, 2.8vw, 26px)',
        fontWeight: '600',
        color: '#030303',
        fontFamily: 'Inter',
        marginBottom: 'clamp(16px, 2.5vw, 24px)'
      }}>
        Upload Dataset
      </h1>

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

      {/* Requirements Box */}
      <div style={{
        background: '#E8F4F8',
        borderRadius: '12px',
        padding: 'clamp(20px, 3vw, 32px)',
        marginBottom: 'clamp(24px, 4vw, 40px)'
      }}>
        <h3 style={{ 
          fontSize: 'clamp(18px, 2.5vw, 20px)',
          fontWeight: '600',
          color: '#030303',
          fontFamily: 'Inter',
          marginBottom: 'clamp(12px, 2vw, 16px)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <FontAwesomeIcon icon={faFileZipper} />
          Upload Requirements:
        </h3>
        <ul style={{ 
          listStyle: 'disc',
          paddingLeft: 'clamp(20px, 3vw, 24px)',
          fontFamily: 'Inter',
          fontSize: 'clamp(13px, 2vw, 14px)',
          color: '#030303',
          lineHeight: '1.8'
        }}>
          <li>Upload a <strong>ZIP file</strong> containing your dataset</li>
          <li>All files inside must be the <strong>same type</strong> (e.g., all images, all text files)</li>
          <li>Maximum file size: <strong>500MB</strong></li>
          <li>Supported types: Images (.jpg, .jpeg, .png, .gif, .bmp, .webp), Text (.txt, .text), Audio (.wav)</li>
        </ul>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(24px, 4vw, 40px)' }}>
        <div style={{
          background: '#ffffff',
          borderRadius: '12px',
          padding: 'clamp(24px, 4vw, 40px)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          {/* File Upload */}
          <div style={{ marginBottom: 'clamp(16px, 2vw, 24px)' }}>
            <label style={{
              display: 'block',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '600',
              color: '#030303',
              marginBottom: '8px',
              fontFamily: 'Inter'
            }}>Dataset File (ZIP) *</label>
            <input
              type="file"
              accept=".zip"
              onChange={handleFileChange}
              required
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px)',
                fontSize: 'clamp(14px, 2vw, 16px)',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontFamily: 'Inter',
                outline: 'none'
              }}
            />
            {file && (
              <p style={{ 
                fontSize: 'clamp(12px, 1.5vw, 13px)',
                color: '#666',
                marginTop: '8px',
                fontFamily: 'Inter'
              }}>
                Selected: {file.name} ({(file.size / (1024 * 1024)).toFixed(2)} MB)
              </p>
            )}
          </div>

          {/* Name */}
          <div style={{ marginBottom: 'clamp(16px, 2vw, 24px)' }}>
            <label style={{
              display: 'block',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '600',
              color: '#030303',
              marginBottom: '8px',
              fontFamily: 'Inter'
            }}>Dataset Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              maxLength={100}
              placeholder="e.g., Image Classification Dataset"
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px)',
                fontSize: 'clamp(14px, 2vw, 16px)',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontFamily: 'Inter',
                outline: 'none'
              }}
            />
          </div>

          {/* Description */}
          <div style={{ marginBottom: 'clamp(16px, 2vw, 24px)' }}>
            <label style={{
              display: 'block',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '600',
              color: '#030303',
              marginBottom: '8px',
              fontFamily: 'Inter'
            }}>Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              rows="4"
              placeholder="Describe your dataset..."
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px)',
                fontSize: 'clamp(14px, 2vw, 16px)',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontFamily: 'Inter',
                outline: 'none',
                resize: 'vertical',
                minHeight: '100px',
                maxHeight: '200px'
              }}
            />
          </div>

          {/* Category */}
          <div style={{ marginBottom: 'clamp(16px, 2vw, 24px)' }}>
            <label style={{
              display: 'block',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '600',
              color: '#030303',
              marginBottom: '8px',
              fontFamily: 'Inter'
            }}>Category *</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px)',
                fontSize: 'clamp(14px, 2vw, 16px)',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontFamily: 'Inter',
                outline: 'none',
                background: '#fff',
                cursor: 'pointer'
              }}
            >
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tags */}
          <div style={{ marginBottom: 'clamp(16px, 2vw, 24px)' }}>
            <label style={{
              display: 'block',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '600',
              color: '#030303',
              marginBottom: '8px',
              fontFamily: 'Inter'
            }}>Tags (comma-separated)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="e.g., machine learning, computer vision, classification"
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px)',
                fontSize: 'clamp(14px, 2vw, 16px)',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontFamily: 'Inter',
                outline: 'none'
              }}
            />
            <p style={{ 
              fontSize: 'clamp(11px, 1.5vw, 12px)',
              color: '#666',
              marginTop: '6px',
              fontFamily: 'Inter'
            }}>
              Separate tags with commas
            </p>
          </div>

          {/* Public/Private */}
          <div style={{ marginBottom: 0 }}>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={formData.isPublic}
                onChange={(e) => setFormData({ ...formData, isPublic: e.target.checked })}
                style={{
                  width: '18px',
                  height: '18px',
                  marginRight: '10px',
                  cursor: 'pointer'
                }}
              />
              <span style={{
                fontSize: 'clamp(14px, 2vw, 16px)',
                fontWeight: '600',
                color: '#030303',
                fontFamily: 'Inter'
              }}>
                Make this dataset public
              </span>
            </label>
            <p style={{ 
              fontSize: 'clamp(11px, 1.5vw, 12px)',
              color: '#666',
              marginTop: '6px',
              marginLeft: '28px',
              fontFamily: 'Inter'
            }}>
              Public datasets can be viewed by other users
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        {loading && uploadProgress > 0 && (
          <div style={{
            background: '#ffffff',
            borderRadius: '12px',
            padding: 'clamp(20px, 3vw, 32px)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <p style={{ 
              fontSize: 'clamp(13px, 2vw, 14px)',
              color: '#666',
              marginBottom: 'clamp(10px, 2vw, 12px)',
              fontFamily: 'Inter'
            }}>
              Uploading... {uploadProgress}%
            </p>
            <div style={{
              width: '100%',
              height: '10px',
              background: '#f0f0f0',
              borderRadius: '5px',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${uploadProgress}%`,
                height: '100%',
                background: '#94C5CC',
                transition: 'width 0.3s ease'
              }}></div>
            </div>
          </div>
        )}

        {/* Submit Buttons */}
        <div style={{ 
          display: 'flex', 
          gap: 'clamp(12px, 2vw, 16px)',
          flexWrap: 'wrap'
        }}>
          <button
            type="submit"
            disabled={loading || !file}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: 'clamp(12px, 2vw, 14px) clamp(20px, 3vw, 28px)',
              background: (loading || !file) ? '#ccc' : '#94C5CC',
              color: '#F8F8F8',
              borderRadius: '8px',
              fontFamily: 'Inter',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: '600',
              border: 'none',
              cursor: (loading || !file) ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => { if (!loading && file) e.currentTarget.style.background = '#7fb3ba'; }}
            onMouseLeave={(e) => { if (!loading && file) e.currentTarget.style.background = '#94C5CC'; }}
            onMouseDown={(e) => { if (!loading && file) e.currentTarget.style.transform = 'scale(0.98)'; }}
            onMouseUp={(e) => { if (!loading && file) e.currentTarget.style.transform = 'scale(1)'; }}
          >
            <FontAwesomeIcon icon={loading ? faCheckCircle : faUpload} />
            {loading ? 'Uploading...' : 'Upload Dataset'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/datasets')}
            disabled={loading}
            style={{
              padding: 'clamp(12px, 2vw, 14px) clamp(20px, 3vw, 28px)',
              background: '#fff',
              color: '#030303',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontFamily: 'Inter',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: '400',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => { if (!loading) { e.currentTarget.style.background = '#f8f8f8'; e.currentTarget.style.borderColor = '#94C5CC'; } }}
            onMouseLeave={(e) => { if (!loading) { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#ddd'; } }}
            onMouseDown={(e) => { if (!loading) e.currentTarget.style.transform = 'scale(0.98)'; }}
            onMouseUp={(e) => { if (!loading) e.currentTarget.style.transform = 'scale(1)'; }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default UploadDataset;
