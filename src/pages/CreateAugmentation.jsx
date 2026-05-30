import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { augmentationService, datasetService } from '../services';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';

const CreateAugmentation = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [datasets, setDatasets] = useState([]);
  const [availableTechniques, setAvailableTechniques] = useState([]);
  const [selectedTechniques, setSelectedTechniques] = useState([]);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    datasetId: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [datasetsRes, techniquesRes] = await Promise.all([
        datasetService.getMyDatasets(),
        augmentationService.getTechniques(),
      ]);
      setDatasets(datasetsRes.data.datasets || []);
      setAvailableTechniques(techniquesRes.data.techniques || []);
    } catch {
      setError('Failed to load data');
    }
  };

  const handleAddTechnique = (techniqueId) => {
    // availableTechniques is now an object with categories
    let technique = null;
    
    // Search in all categories
    for (const category in availableTechniques) {
      const found = availableTechniques[category]?.find(t => t.id === techniqueId);
      if (found) {
        technique = found;
        break;
      }
    }
    
    if (!technique) return;


    // Get parameters - use backend parameters if available, otherwise use frontend definitions
    const params = technique.parameters && Array.isArray(technique.parameters) && technique.parameters.length > 0
      ? technique.parameters
      : (techniqueParameters[techniqueId] || []);

    // Initialize parameters with default values
    const initialParameters = {};
    if (params && Array.isArray(params)) {
      params.forEach(param => {
        initialParameters[param.name] = param.default !== undefined ? param.default : '';
      });
    }

    const newTechnique = {
      techniqueId: technique.id,
      name: technique.name,
      parameters: initialParameters,
    };

    setSelectedTechniques([...selectedTechniques, newTechnique]);
  };

  const handleRemoveTechnique = (index) => {
    setSelectedTechniques(selectedTechniques.filter((_, i) => i !== index));
  };

  const handleParameterChange = (index, paramName, value) => {
    const updated = [...selectedTechniques];
    updated[index].parameters[paramName] = value;
    setSelectedTechniques(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.datasetId) {
      setError('Please select a dataset');
      return;
    }

    if (selectedTechniques.length === 0) {
      setError('Please select at least one augmentation technique');
      return;
    }

    try {
      setLoading(true);
      setError('');

      // Prepare techniques array for backend
      const techniques = selectedTechniques.map(tech => ({
        id: tech.techniqueId,
        parameters: tech.parameters,
      }));

      const payload = {
        ...formData,
        techniques,
      };

      await augmentationService.createAugmentation(payload);

      navigate('/augmentations');
    } catch (err) {
      // Extract error message from different possible structures
      let errorMessage = 'Failed to create augmentation';
      
      if (err.response?.data?.errors && Array.isArray(err.response.data.errors)) {
        // Validation errors array
        errorMessage = err.response.data.errors.map(e => e.msg || e.message || e).join(', ');
      } else if (err.response?.data?.error) {
        errorMessage = err.response.data.error;
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Get techniques filtered by dataset type
  const getFilteredTechniques = () => {
    if (!formData.datasetId) return [];
    
    const selectedDataset = datasets.find(d => d._id === formData.datasetId);
    if (!selectedDataset) return [];

    // availableTechniques is an object with categories as keys
    // Return the techniques array for the matching category
    const datasetType = selectedDataset.type;
    
    if (datasetType === 'image' && availableTechniques.image) {
      return availableTechniques.image;
    }
    if (datasetType === 'text' && availableTechniques.text) {
      return availableTechniques.text;
    }
    if (datasetType === 'audio' && availableTechniques.audio) {
      return availableTechniques.audio;
    }
    if (datasetType === 'csv' && availableTechniques.tabular) {
      return availableTechniques.tabular;
    }
    
    return [];
  };


  // Define parameter configurations for each technique
  const techniqueParameters = {
    // Image techniques
    'image_resize': [
      { name: 'width', label: 'Width', type: 'number', default: 256, min: 50, max: 2000, description: 'Target width in pixels' },
      { name: 'height', label: 'Height', type: 'number', default: 256, min: 50, max: 2000, description: 'Target height in pixels' }
    ],
    'image_rotate': [
      { name: 'angle', label: 'Angle', type: 'number', default: 15, min: -180, max: 180, description: 'Rotation angle in degrees' }
    ],
    'image_brightness': [
      { name: 'factor', label: 'Brightness Factor', type: 'number', default: 1.2, min: 0.5, max: 2.0, step: 0.1, description: 'Brightness multiplier (1.0 = original)' }
    ],
    'image_contrast': [
      { name: 'factor', label: 'Contrast Factor', type: 'number', default: 1.2, min: 0.5, max: 2.0, step: 0.1, description: 'Contrast multiplier (1.0 = original)' }
    ],
    'image_noise': [
      { name: 'intensity', label: 'Noise Intensity', type: 'number', default: 10, min: 1, max: 50, description: 'Amount of noise to add' }
    ],
    'image_crop': [
      { name: 'percentage', label: 'Crop Percentage', type: 'number', default: 0.8, min: 0.5, max: 0.95, step: 0.05, description: 'Percentage of original size to keep' }
    ],
    'image_blur': [
      { name: 'sigma', label: 'Blur Sigma', type: 'number', default: 2, min: 0.5, max: 10, step: 0.5, description: 'Blur intensity' }
    ],
    
    // Text techniques
    'text_delete_words': [
      { name: 'deleteRate', label: 'Delete Rate', type: 'number', default: 0.1, min: 0.05, max: 0.3, step: 0.05, description: 'Percentage of words to delete' }
    ],
    'text_swap_words': [
      { name: 'swapRate', label: 'Swap Rate', type: 'number', default: 0.1, min: 0.05, max: 0.3, step: 0.05, description: 'Percentage of word pairs to swap' }
    ],
    'text_synonym_replace': [
      { name: 'replaceRate', label: 'Replace Rate', type: 'number', default: 0.2, min: 0.1, max: 0.5, step: 0.05, description: 'Percentage of words to replace with synonyms' }
    ],
    'text_punctuation': [
      { name: 'changeRate', label: 'Change Rate', type: 'number', default: 0.1, min: 0.05, max: 0.3, step: 0.05, description: 'Percentage of punctuation to modify' }
    ],
    'text_change_case': [
      { name: 'caseType', label: 'Case Type', type: 'select', default: 'random', options: ['upper', 'lower', 'title', 'random'], description: 'Type of case transformation' }
    ],
    'text_insert_fillers': [
      { name: 'insertRate', label: 'Insert Rate', type: 'number', default: 0.1, min: 0.05, max: 0.3, step: 0.05, description: 'Percentage of filler words to insert' }
    ],
    'text_char_swap': [
      { name: 'swapRate', label: 'Swap Rate', type: 'number', default: 0.05, min: 0.01, max: 0.2, step: 0.01, description: 'Percentage of adjacent characters to swap' }
    ],
    
    // Audio techniques
    'audio_speed': [
      { name: 'rate', label: 'Speed Rate', type: 'number', default: 1.2, min: 0.5, max: 2.0, step: 0.1, description: 'Playback speed multiplier' }
    ],
    'audio_volume': [
      { name: 'gain', label: 'Volume Gain', type: 'number', default: 1.5, min: 0.5, max: 3.0, step: 0.1, description: 'Volume multiplier' }
    ],
    'audio_noise': [
      { name: 'intensity', label: 'Noise Intensity', type: 'number', default: 0.05, min: 0.01, max: 0.2, step: 0.01, description: 'Background noise level' }
    ],
    'audio_time_shift': [
      { name: 'shift', label: 'Time Shift', type: 'number', default: 0.1, min: 0.01, max: 0.5, step: 0.01, description: 'Time shift as percentage of duration' }
    ],
    'audio_fade': [
      { name: 'type', label: 'Fade Type', type: 'select', default: 'in', options: ['in', 'out', 'both'], description: 'Type of fade effect' },
      { name: 'duration', label: 'Duration', type: 'number', default: 1.0, min: 0.1, max: 5.0, step: 0.1, description: 'Fade duration in seconds' }
    ],
    'audio_filter': [
      { name: 'type', label: 'Filter Type', type: 'select', default: 'lowpass', options: ['lowpass', 'highpass'], description: 'Type of audio filter' },
      { name: 'frequency', label: 'Frequency', type: 'number', default: 1000, min: 100, max: 10000, step: 100, description: 'Cutoff frequency in Hz' }
    ],
    'audio_slice': [
      { name: 'start', label: 'Start Position', type: 'number', default: 0.1, min: 0, max: 0.9, step: 0.05, description: 'Start position as percentage' },
      { name: 'duration', label: 'Duration', type: 'number', default: 0.5, min: 0.1, max: 0.9, step: 0.05, description: 'Slice duration as percentage' }
    ],
    'audio_mix': [
      { name: 'mixLevel', label: 'Mix Level', type: 'number', default: 0.5, min: 0.1, max: 1.0, step: 0.1, description: 'Mix level for blending' }
    ]
  };

  const renderParameterInput = (tech, index, param) => {
    const value = tech.parameters[param.name] || param.default;

    const inputStyle = {
      width: '100%',
      padding: 'clamp(8px, 1.5vw, 10px)',
      fontSize: 'clamp(13px, 2vw, 14px)',
      border: '1px solid #ddd',
      borderRadius: '6px',
      fontFamily: 'Inter',
      outline: 'none'
    };

    switch (param.type) {
      case 'number':
      case 'integer':
        return (
          <input
            type="number"
            value={value}
            min={param.min}
            max={param.max}
            step={param.step || (param.type === 'integer' ? 1 : 0.1)}
            onChange={(e) => handleParameterChange(index, param.name, parseFloat(e.target.value))}
            style={inputStyle}
          />
        );
      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => handleParameterChange(index, param.name, e.target.value)}
            style={{...inputStyle, background: '#fff', cursor: 'pointer'}}
          >
            {param.options.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        );
      case 'boolean':
        return (
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => handleParameterChange(index, param.name, e.target.checked)}
            style={{
              width: '18px',
              height: '18px',
              cursor: 'pointer'
            }}
          />
        );
      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleParameterChange(index, param.name, e.target.value)}
            style={inputStyle}
          />
        );
    }
  };

  return (
    <div style={{
      padding: 'clamp(20px, 4vw, 40px)',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <h1 style={{ 
        fontSize: 'clamp(18px, 2.8vw, 26px)',
        fontWeight: '600',
        color: '#030303',
        fontFamily: 'Inter',
        marginBottom: 'clamp(16px, 2.5vw, 24px)'
      }}>
        Create Augmentation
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

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(24px, 4vw, 40px)' }}>
        {/* Basic Information */}
        <div style={{
          background: '#ffffff',
          borderRadius: '12px',
          padding: 'clamp(24px, 4vw, 40px)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ 
            fontSize: 'clamp(16px, 2vw, 20px)',
            fontWeight: '600',
            color: '#030303',
            fontFamily: 'Inter',
            marginBottom: 'clamp(12px, 1.8vw, 18px)'
          }}>
            Basic Information
          </h2>
          
          <div style={{ marginBottom: 'clamp(16px, 2vw, 24px)' }}>
            <label style={{
              display: 'block',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '600',
              color: '#030303',
              marginBottom: '8px',
              fontFamily: 'Inter'
            }}>Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              maxLength={100}
              placeholder="e.g., Image Enhancement Pipeline"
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

          <div style={{ marginBottom: 'clamp(16px, 2vw, 24px)' }}>
            <label style={{
              display: 'block',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '600',
              color: '#030303',
              marginBottom: '8px',
              fontFamily: 'Inter'
            }}>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              placeholder="Describe what this augmentation does..."
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px)',
                fontSize: 'clamp(14px, 2vw, 16px)',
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

          <div style={{ marginBottom: 0 }}>
            <label style={{
              display: 'block',
              fontSize: 'clamp(13px, 2vw, 14px)',
              fontWeight: '600',
              color: '#030303',
              marginBottom: '8px',
              fontFamily: 'Inter'
            }}>Select Dataset *</label>
            <select
              value={formData.datasetId}
              onChange={(e) => {
                setFormData({ ...formData, datasetId: e.target.value });
                setSelectedTechniques([]); // Reset techniques when dataset changes
              }}
              required
              disabled={!datasets || datasets.length === 0}
              style={{
                width: '100%',
                padding: 'clamp(10px, 2vw, 12px)',
                fontSize: 'clamp(14px, 2vw, 16px)',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontFamily: 'Inter',
                outline: 'none',
                background: '#fff',
                cursor: (!datasets || datasets.length === 0) ? 'not-allowed' : 'pointer'
              }}
            >
              <option value="">
                {!datasets || datasets.length === 0 
                  ? '-- No datasets available --' 
                  : '-- Select a dataset --'}
              </option>
              {datasets && datasets.length > 0 && datasets.map(dataset => (
                <option key={dataset._id} value={dataset._id}>
                  {dataset.name} ({dataset.type})
                </option>
              ))}
            </select>
            {(!datasets || datasets.length === 0) && (
              <p style={{ 
                fontSize: 'clamp(12px, 1.5vw, 13px)',
                color: '#666',
                marginTop: '8px',
                fontFamily: 'Inter'
              }}>
                You need to upload a dataset first before creating an augmentation.
              </p>
            )}
          </div>
        </div>

        {/* Technique Selection */}
        {formData.datasetId && (
          <div style={{
            background: '#ffffff',
            borderRadius: '12px',
            padding: 'clamp(24px, 4vw, 40px)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ 
              fontSize: 'clamp(22px, 3vw, 28px)',
              fontWeight: '600',
              color: '#030303',
              fontFamily: 'Inter',
              marginBottom: 'clamp(12px, 2vw, 16px)'
            }}>
              Add Techniques
            </h2>
            <p style={{ 
              fontSize: 'clamp(14px, 2vw, 16px)',
              color: '#666',
              marginBottom: 'clamp(20px, 3vw, 32px)',
              fontFamily: 'Inter'
            }}>
              Select one or more augmentation techniques to apply sequentially
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
              gap: 'clamp(12px, 2vw, 16px)'
            }}>
              {getFilteredTechniques().map(technique => (
                <button
                  key={technique.id}
                  type="button"
                  onClick={() => handleAddTechnique(technique.id)}
                  disabled={selectedTechniques.some(t => t.techniqueId === technique.id)}
                  style={{
                    padding: 'clamp(14px, 2vw, 16px)',
                    background: '#fff',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    textAlign: 'left',
                    cursor: selectedTechniques.some(t => t.techniqueId === technique.id) ? 'not-allowed' : 'pointer',
                    opacity: selectedTechniques.some(t => t.techniqueId === technique.id) ? '0.5' : '1',
                    transition: 'all 0.2s ease',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    if (!selectedTechniques.some(t => t.techniqueId === technique.id)) {
                      e.currentTarget.style.borderColor = '#94C5CC';
                      e.currentTarget.style.background = '#f8fbfc';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!selectedTechniques.some(t => t.techniqueId === technique.id)) {
                      e.currentTarget.style.borderColor = '#ddd';
                      e.currentTarget.style.background = '#fff';
                    }
                  }}
                  onMouseDown={(e) => { if (!selectedTechniques.some(t => t.techniqueId === technique.id)) e.currentTarget.style.transform = 'scale(0.98)'; }}
                  onMouseUp={(e) => { if (!selectedTechniques.some(t => t.techniqueId === technique.id)) e.currentTarget.style.transform = 'scale(1)'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <FontAwesomeIcon icon={faPlus} style={{ marginTop: '4px', color: '#94C5CC', fontSize: '14px' }} />
                    <strong style={{ 
                      display: 'block',
                      fontSize: 'clamp(15px, 2vw, 16px)',
                      color: '#030303',
                      fontFamily: 'Inter',
                      marginBottom: '6px',
                      flex: 1
                    }}>
                      {technique.name}
                    </strong>
                  </div>
                  <p style={{ 
                    fontSize: 'clamp(13px, 2vw, 14px)',
                    color: '#666',
                    fontFamily: 'Inter',
                    lineHeight: '1.4'
                  }}>
                    {technique.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Selected Techniques */}
        {selectedTechniques.length > 0 && (
          <div style={{
            background: '#ffffff',
            borderRadius: '12px',
            padding: 'clamp(24px, 4vw, 40px)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <h2 style={{ 
              fontSize: 'clamp(20px, 3vw, 24px)',
              fontWeight: '600',
              color: '#030303',
              fontFamily: 'Inter',
              marginBottom: 'clamp(16px, 2vw, 24px)'
            }}>
              Selected Techniques ({selectedTechniques.length})
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(16px, 2vw, 20px)' }}>
              {selectedTechniques.map((tech, index) => {
                // Search for technique info in all categories
                let techniqueInfo = null;
                for (const category in availableTechniques) {
                  const found = availableTechniques[category]?.find(t => t.id === tech.techniqueId);
                  if (found) {
                    techniqueInfo = found;
                    break;
                  }
                }

                // Get parameters - use backend if available, otherwise use frontend definitions
                const params = techniqueInfo?.parameters && Array.isArray(techniqueInfo.parameters) && techniqueInfo.parameters.length > 0
                  ? techniqueInfo.parameters
                  : (techniqueParameters[tech.techniqueId] || []);
                
                return (
                  <div 
                    key={index} 
                    style={{
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      padding: 'clamp(16px, 2vw, 20px)'
                    }}
                  >
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'flex-start',
                      marginBottom: 'clamp(12px, 2vw, 16px)',
                      gap: '12px',
                      flexWrap: 'wrap'
                    }}>
                      <div>
                        <h3 style={{
                          fontSize: 'clamp(16px, 2vw, 18px)',
                          fontWeight: '600',
                          color: '#030303',
                          fontFamily: 'Inter',
                          marginBottom: '4px'
                        }}>
                          {index + 1}. {tech.name}
                        </h3>
                        <p style={{
                          fontSize: 'clamp(13px, 2vw, 14px)',
                          color: '#666',
                          fontFamily: 'Inter'
                        }}>
                          {techniqueInfo?.description}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveTechnique(index)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '8px 16px',
                          background: '#dc3545',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '6px',
                          fontSize: 'clamp(13px, 2vw, 14px)',
                          fontFamily: 'Inter',
                          fontWeight: '500',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = '#c82333'}
                        onMouseLeave={(e) => e.currentTarget.style.background = '#dc3545'}
                        onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
                        onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        <FontAwesomeIcon icon={faTrash} />
                        Remove
                      </button>
                    </div>

                    {/* Parameters */}
                    {params && params.length > 0 && (
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))',
                        gap: 'clamp(12px, 2vw, 16px)',
                        marginTop: 'clamp(12px, 2vw, 16px)'
                      }}>
                        {params.map(param => (
                          <div key={param.name}>
                            <label style={{
                              display: 'block',
                              fontSize: 'clamp(13px, 2vw, 14px)',
                              fontWeight: '600',
                              color: '#030303',
                              marginBottom: '6px',
                              fontFamily: 'Inter'
                            }}>
                              {param.label || param.name}
                              {param.required && ' *'}
                            </label>
                            {renderParameterInput(tech, index, param)}
                            {param.description && (
                              <p style={{
                                fontSize: 'clamp(11px, 1.5vw, 12px)',
                                color: '#666',
                                marginTop: '4px',
                                fontFamily: 'Inter'
                              }}>
                                {param.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Submit */}
        <div style={{ 
          display: 'flex', 
          gap: 'clamp(12px, 2vw, 16px)',
          flexWrap: 'wrap'
        }}>
          <button
            type="submit"
            disabled={loading || selectedTechniques.length === 0}
            style={{
              padding: 'clamp(12px, 2vw, 14px) clamp(20px, 3vw, 28px)',
              background: (loading || selectedTechniques.length === 0) ? '#ccc' : '#94C5CC',
              color: '#F8F8F8',
              borderRadius: '8px',
              fontFamily: 'Inter',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: '600',
              border: 'none',
              cursor: (loading || selectedTechniques.length === 0) ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => { if (!loading && selectedTechniques.length > 0) e.currentTarget.style.background = '#7fb3ba'; }}
            onMouseLeave={(e) => { if (!loading && selectedTechniques.length > 0) e.currentTarget.style.background = '#94C5CC'; }}
            onMouseDown={(e) => { if (!loading && selectedTechniques.length > 0) e.currentTarget.style.transform = 'scale(0.98)'; }}
            onMouseUp={(e) => { if (!loading && selectedTechniques.length > 0) e.currentTarget.style.transform = 'scale(1)'; }}
          >
            {loading ? 'Creating...' : 'Create Augmentation'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/augmentations')}
            style={{
              padding: 'clamp(12px, 2vw, 14px) clamp(20px, 3vw, 28px)',
              background: '#fff',
              color: '#030303',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontFamily: 'Inter',
              fontSize: 'clamp(14px, 2vw, 16px)',
              fontWeight: '400',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#f8f8f8'; e.currentTarget.style.borderColor = '#94C5CC'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#ddd'; }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateAugmentation;
