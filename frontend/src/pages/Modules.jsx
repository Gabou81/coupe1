import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import axios from 'axios';

const Modules = () => {
  const navigate = useNavigate();
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedModules, setExpandedModules] = useState(new Set());

  useEffect(() => {
    fetchModules();
  }, []);

  const fetchModules = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3001/api/modules');
      setModules(response.data);
    } catch (error) {
      console.error('Error fetching modules:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredModules = modules.filter(module =>
    module.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    module.famille.projet.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    module.famille.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleModuleExpansion = (moduleId) => {
    const newExpanded = new Set(expandedModules);
    if (newExpanded.has(moduleId)) {
      newExpanded.delete(moduleId);
    } else {
      newExpanded.add(moduleId);
    }
    setExpandedModules(newExpanded);
  };

  const handleAdd = () => {
    console.log('Add new module');
    // TODO: Implement add functionality
  };

  const handleImport = () => {
    console.log('Import modules data');
    // TODO: Implement import functionality
  };

  const handleViewMCC = (mccId) => {
    navigate(`/fiche-mcc/${mccId}`);
  };

  const handlePrint = (mccId) => {
    window.open(`/print-mcc/${mccId}`, '_blank');
  };

  return (
    <div className="main-content">
      <Header
        title="Modules"
        onAdd={handleAdd}
        onImport={handleImport}
      />

      <div className="dashboard-content">
        <div className="dashboard-description">
          Vue d'ensemble de tous les modules avec leurs MCC associés. Utilisez la recherche pour filtrer les résultats.
        </div>

        {/* Search bar */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ maxWidth: '400px' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
              🔍 Rechercher
            </label>
            <input
              type="text"
              placeholder="Rechercher par projet, famille ou module..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem 0.75rem',
                border: '1px solid #d1d5db',
                borderRadius: '0.375rem',
                fontSize: '0.875rem',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
            />
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div className="spinner"></div>
            <p style={{ marginTop: '1rem', color: '#6b7280' }}>Chargement des modules...</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {filteredModules.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#6b7280' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
                <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
                  Aucun module trouvé
                </div>
                <div style={{ fontSize: '0.875rem' }}>
                  {searchTerm ? 'Aucun module ne correspond à votre recherche.' : 'Aucun module n\'a encore été créé.'}
                </div>
              </div>
            ) : (
              filteredModules.map(module => (
                <ModuleCard
                  key={module.id}
                  module={module}
                  isExpanded={expandedModules.has(module.id)}
                  onToggle={() => toggleModuleExpansion(module.id)}
                      onViewMCC={handleViewMCC}
                      onPrintMCC={handlePrint}
                />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const ModuleCard = ({ module, isExpanded, onToggle, onViewMCC, onPrintMCC }) => {
  return (
    <div style={{
      background: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      border: '1px solid #e5e7eb',
      overflow: 'hidden'
    }}>
      {/* Module Header */}
      <div
        style={{
          padding: '1.5rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
        onClick={onToggle}
      >
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>
            📦 {module.nom}
          </h3>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>
            {module.famille.projet.nom} → {module.famille.nom}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.875rem', background: 'rgba(255,255,255,0.2)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>
            {module.mccs.length} MCC{module.mccs.length !== 1 ? 's' : ''}
          </span>
          <span style={{ fontSize: '1.25rem', transition: 'transform 0.2s' }}>
            {isExpanded ? '▼' : '▶'}
          </span>
        </div>
      </div>

      {/* MCC List */}
      {isExpanded && (
        <div style={{ padding: '1.5rem' }}>
          {module.mccs.length === 0 ? (
            <p style={{ color: '#6b7280', fontStyle: 'italic', textAlign: 'center', padding: '2rem' }}>
              Aucun MCC associé à ce module
            </p>
          ) : (
            <div style={{ display: 'grid', gap: '1rem' }}>
              {module.mccs.map(mcc => (
                <MCCRow key={mcc.id} mcc={mcc} onViewMCC={onViewMCC} onPrint={() => onPrintMCC(mcc.id)} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const MCCRow = ({ mcc, onViewMCC, onPrint }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div style={{
      border: '1px solid #e5e7eb',
      borderRadius: '0.375rem',
      padding: '1rem',
      background: '#f9fafb'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.875rem',
              color: '#6b7280'
            }}
          >
            {isExpanded ? '▼' : '▶'}
          </button>
          <h4 style={{ fontSize: '1rem', fontWeight: '600', color: '#374151', cursor: 'pointer' }} onClick={() => onViewMCC(mcc.id)}>
            🔌 {mcc.nom}
          </h4>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={() => onViewMCC(mcc.id)}
            style={{
              background: '#10b981',
              color: 'white',
              border: 'none',
              padding: '0.25rem 0.75rem',
              borderRadius: '0.25rem',
              fontSize: '0.75rem',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#059669'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#10b981'}
          >
            ✏️ Modifier
          </button>
          <button
            onClick={onPrint}
            style={{
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              padding: '0.25rem 0.75rem',
              borderRadius: '0.25rem',
              fontSize: '0.75rem',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#2563eb'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#3b82f6'}
          >
            🖨️ Imprimer
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', fontSize: '0.875rem' }}>
        <div>
          <span style={{ fontWeight: '500', color: '#6b7280' }}>Câble:</span>
          <span style={{ marginLeft: '0.5rem' }}>{mcc.cable || '-'}</span>
        </div>
        <div>
          <span style={{ fontWeight: '500', color: '#6b7280' }}>Longueur:</span>
          <span style={{ marginLeft: '0.5rem' }}>{mcc.longueur ? `${mcc.longueur} mm` : '-'}</span>
        </div>
        <div>
          <span style={{ fontWeight: '500', color: '#6b7280' }}>Deg1:</span>
          <span style={{ marginLeft: '0.5rem' }}>{mcc.deg1 || '-'}</span>
        </div>
        <div>
          <span style={{ fontWeight: '500', color: '#6b7280' }}>Deg2:</span>
          <span style={{ marginLeft: '0.5rem' }}>{mcc.deg2 || '-'}</span>
        </div>
        <div>
          <span style={{ fontWeight: '500', color: '#6b7280' }}>Fils:</span>
          <span style={{ marginLeft: '0.5rem' }}>{mcc.fils?.length || 0}</span>
        </div>
      </div>

      {/* Wire Details */}
      {isExpanded && mcc.fils && mcc.fils.length > 0 && (
        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
          <h5 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
            📋 Composition des fils:
          </h5>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {mcc.fils
              .sort((a, b) => (a.ordre || 0) - (b.ordre || 0))
              .map((wire, index) => (
                <div key={wire.id} style={{
                  background: 'white',
                  padding: '0.5rem',
                  borderRadius: '0.25rem',
                  border: '1px solid #e5e7eb',
                  fontSize: '0.75rem'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.5rem' }}>
                    <div><strong>#{wire.ordre || index + 1}</strong></div>
                    <div><span style={{ color: '#6b7280' }}>Section:</span> {wire.section || '-'}</div>
                    <div><span style={{ color: '#6b7280' }}>Couleur:</span> {wire.couleur || '-'}</div>
                    <div><span style={{ color: '#6b7280' }}>Marquage:</span> {wire.marquage || '-'}</div>
                    <div><span style={{ color: '#6b7280' }}>Ref Contact 1:</span> {wire.refContact1 || '-'}</div>
                    <div><span style={{ color: '#6b7280' }}>Ref Seal 1:</span> {wire.refSeal1 || '-'}</div>
                    <div><span style={{ color: '#6b7280' }}>Ref Contact 2:</span> {wire.refContact2 || '-'}</div>
                    <div><span style={{ color: '#6b7280' }}>Ref Seal 2:</span> {wire.refSeal2 || '-'}</div>
                    <div><span style={{ color: '#6b7280' }}>L Coupe:</span> {wire.lcoupe ? `${wire.lcoupe} mm` : '-'}</div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Modules;