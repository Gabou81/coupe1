import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import axios from 'axios';

const FicheMcc = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mcc, setMcc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingLine, setEditingLine] = useState(null);

  // États pour les données modifiables
  const [formData, setFormData] = useState({
    nom: '',
    cable: '',
    deg1: '',
    deg2: '',
    refgan: '',
    diametre: '',
    longganf: '',
    reftresse: '',
    longtresse: ''
  });

  const [wires, setWires] = useState([]);

  useEffect(() => {
    fetchMCC();
  }, [id]);

  const fetchMCC = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:3001/api/mccs/${id}`);
      const mccData = response.data;

      setMcc(mccData);
      setFormData({
        nom: mccData.nom || '',
        cable: mccData.cable || '',
        deg1: mccData.deg1 || '',
        deg2: mccData.deg2 || '',
        refgan: mccData.refgan || '',
        diametre: mccData.diametre || '',
        longganf: mccData.longganf || '',
        reftresse: mccData.reftresse || '',
        longtresse: mccData.longtresse || ''
      });
      setWires(mccData.fils || []);
    } catch (error) {
      console.error('Error fetching MCC:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveMCC = async () => {
    try {
      setSaving(true);
      await axios.put(`http://localhost:3001/api/mccs/${id}`, formData);
      await fetchMCC(); // Recharger les données
      alert('MCC modifié avec succès');
    } catch (error) {
      console.error('Error saving MCC:', error);
      alert('Erreur lors de la sauvegarde');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    fetchMCC(); // Recharger les données originales
  };

  const handleAddWire = () => {
    const newWire = {
      id: `temp-${Date.now()}`,
      section: '',
      couleur: '',
      refContact1: '',
      refSeal1: '',
      refContact2: '',
      refSeal2: '',
      lcoupe: '',
      marquage: '',
      ordre: wires.length + 1,
      isNew: true
    };
    setWires(prev => [...prev, newWire]);
    setEditingLine(newWire.id);
  };

  const handleEditWire = (wireId) => {
    setEditingLine(wireId);
  };

  const handleSaveWire = async (wire) => {
    try {
      const wireData = {
        section: wire.section || null,
        couleur: wire.couleur || null,
        refContact1: wire.refContact1 || null,
        refSeal1: wire.refSeal1 || null,
        refContact2: wire.refContact2 || null,
        refSeal2: wire.refSeal2 || null,
        lcoupe: wire.lcoupe ? parseFloat(wire.lcoupe) : null,
        marquage: wire.marquage || null,
        ordre: wire.ordre || wires.length
      };

      if (wire.isNew) {
        // Créer un nouveau fil
        await axios.post(`http://localhost:3001/api/mccs/${id}/wires`, wireData);
      } else {
        // Modifier un fil existant
        await axios.put(`http://localhost:3001/api/wires/${wire.id}`, wireData);
      }

      setEditingLine(null);
      await fetchMCC(); // Recharger les données
    } catch (error) {
      console.error('Error saving wire:', error);
      alert('Erreur lors de la sauvegarde du fil');
    }
  };

  const handleDeleteWire = async (wireId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce fil ?')) {
      try {
        await axios.delete(`http://localhost:3001/api/wires/${wireId}`);
        await fetchMCC(); // Recharger les données
      } catch (error) {
        console.error('Error deleting wire:', error);
        alert('Erreur lors de la suppression du fil');
      }
    }
  };

  const handleCancelEdit = () => {
    setEditingLine(null);
    fetchMCC(); // Recharger les données originales
  };

  const handleWireChange = (wireId, field, value) => {
    setWires(prev => prev.map(wire =>
      wire.id === wireId ? { ...wire, [field]: value } : wire
    ));
  };

  if (loading) {
    return (
      <div className="main-content">
        <Header title="Fiche MCC" />
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div className="spinner"></div>
          <p style={{ marginTop: '1rem', color: '#6b7280' }}>Chargement de la fiche MCC...</p>
        </div>
      </div>
    );
  }

  if (!mcc) {
    return (
      <div className="main-content">
        <Header title="Fiche MCC" />
        <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#6b7280' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔌</div>
          <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
            MCC non trouvé
          </div>
          <button
            onClick={() => navigate('/modules')}
            style={{
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              marginTop: '1rem'
            }}
          >
            Retour aux modules
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <Header title={`Fiche MCC: ${mcc.nom}`} />

      <div className="dashboard-content">
        {/* Boutons d'action principaux */}
        <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', justifyContent: 'space-between' }}>
          <button
            onClick={() => navigate('/modules')}
            style={{
              background: '#6b7280',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '0.375rem',
              cursor: 'pointer'
            }}
          >
            ← Retour aux modules
          </button>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={handleCancel}
              style={{
                background: '#ef4444',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '0.375rem',
                cursor: 'pointer'
              }}
            >
              Annuler
            </button>
            <button
              onClick={handleSaveMCC}
              disabled={saving}
              style={{
                background: saving ? '#9ca3af' : '#10b981',
                color: 'white',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '0.375rem',
                cursor: saving ? 'not-allowed' : 'pointer'
              }}
            >
              {saving ? 'Sauvegarde...' : 'Valider'}
            </button>
          </div>
        </div>

        {/* Informations générales MCC */}
        <div style={{
          background: 'white',
          borderRadius: '0.5rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e5e7eb',
          padding: '2rem',
          marginBottom: '2rem'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151', marginBottom: '1.5rem' }}>
            📋 Informations générales MCC
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                Nom MCC
              </label>
              <input
                type="text"
                value={formData.nom}
                onChange={(e) => handleInputChange('nom', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                Câble
              </label>
              <input
                type="text"
                value={formData.cable}
                onChange={(e) => handleInputChange('cable', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                Module
              </label>
              <input
                type="text"
                value={mcc.module?.nom || ''}
                disabled
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  background: '#f9fafb'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                Famille
              </label>
              <input
                type="text"
                value={mcc.module?.famille?.nom || ''}
                disabled
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  background: '#f9fafb'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                Projet
              </label>
              <input
                type="text"
                value={mcc.module?.famille?.projet?.nom || ''}
                disabled
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #e5e7eb',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  background: '#f9fafb'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                DEG1
              </label>
              <input
                type="number"
                value={formData.deg1}
                onChange={(e) => handleInputChange('deg1', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                DEG2
              </label>
              <input
                type="number"
                value={formData.deg2}
                onChange={(e) => handleInputChange('deg2', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                REFGAN
              </label>
              <input
                type="text"
                value={formData.refgan}
                onChange={(e) => handleInputChange('refgan', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                Diamètre
              </label>
              <input
                type="text"
                value={formData.diametre}
                onChange={(e) => handleInputChange('diametre', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                LONG GANF
              </label>
              <input
                type="number"
                value={formData.longganf}
                onChange={(e) => handleInputChange('longganf', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                REF TRESSE
              </label>
              <input
                type="text"
                value={formData.reftresse}
                onChange={(e) => handleInputChange('reftresse', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.5rem' }}>
                LONG TRESSE
              </label>
              <input
                type="number"
                value={formData.longtresse}
                onChange={(e) => handleInputChange('longtresse', e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}
              />
            </div>
          </div>
        </div>

        {/* Composition MCC */}
        <div style={{
          background: 'white',
          borderRadius: '0.5rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e5e7eb',
          overflow: 'hidden'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: 'white',
            padding: '1.5rem',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: 0 }}>
                📋 Composition MCC ({wires.length} fils)
              </h3>
              <button
                onClick={handleAddWire}
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.3)',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.375rem',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}
              >
                ➕ Ajouter ligne
              </button>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ background: '#f9fafb' }}>
                <tr>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#374151', borderBottom: '1px solid #e5e7eb' }}>Ordre</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#374151', borderBottom: '1px solid #e5e7eb' }}>Section</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#374151', borderBottom: '1px solid #e5e7eb' }}>Couleur</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#374151', borderBottom: '1px solid #e5e7eb' }}>Marquage</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#374151', borderBottom: '1px solid #e5e7eb' }}>Ref Contact 1</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#374151', borderBottom: '1px solid #e5e7eb' }}>Ref Seal 1</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#374151', borderBottom: '1px solid #e5e7eb' }}>Ref Contact 2</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#374151', borderBottom: '1px solid #e5e7eb' }}>Ref Seal 2</th>
                  <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#374151', borderBottom: '1px solid #e5e7eb' }}>L Coupe</th>
                  <th style={{ padding: '1rem', textAlign: 'center', fontWeight: '600', color: '#374151', borderBottom: '1px solid #e5e7eb' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {wires
                  .sort((a, b) => (a.ordre || 0) - (b.ordre || 0))
                  .map((wire) => (
                    <tr key={wire.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                      <td style={{ padding: '1rem', fontWeight: '600', color: '#374151' }}>
                        #{wire.ordre || wires.indexOf(wire) + 1}
                      </td>
                      {editingLine === wire.id ? (
                        <>
                          <td style={{ padding: '1rem' }}>
                            <input
                              type="text"
                              value={wire.section || ''}
                              onChange={(e) => handleWireChange(wire.id, 'section', e.target.value)}
                              style={{
                                width: '100%',
                                padding: '0.25rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '0.25rem',
                                fontSize: '0.875rem'
                              }}
                            />
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <input
                              type="text"
                              value={wire.couleur || ''}
                              onChange={(e) => handleWireChange(wire.id, 'couleur', e.target.value)}
                              style={{
                                width: '100%',
                                padding: '0.25rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '0.25rem',
                                fontSize: '0.875rem'
                              }}
                            />
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <input
                              type="text"
                              value={wire.marquage || ''}
                              onChange={(e) => handleWireChange(wire.id, 'marquage', e.target.value)}
                              style={{
                                width: '100%',
                                padding: '0.25rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '0.25rem',
                                fontSize: '0.875rem'
                              }}
                            />
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <input
                              type="text"
                              value={wire.refContact1 || ''}
                              onChange={(e) => handleWireChange(wire.id, 'refContact1', e.target.value)}
                              style={{
                                width: '100%',
                                padding: '0.25rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '0.25rem',
                                fontSize: '0.875rem'
                              }}
                            />
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <input
                              type="text"
                              value={wire.refSeal1 || ''}
                              onChange={(e) => handleWireChange(wire.id, 'refSeal1', e.target.value)}
                              style={{
                                width: '100%',
                                padding: '0.25rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '0.25rem',
                                fontSize: '0.875rem'
                              }}
                            />
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <input
                              type="text"
                              value={wire.refContact2 || ''}
                              onChange={(e) => handleWireChange(wire.id, 'refContact2', e.target.value)}
                              style={{
                                width: '100%',
                                padding: '0.25rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '0.25rem',
                                fontSize: '0.875rem'
                              }}
                            />
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <input
                              type="text"
                              value={wire.refSeal2 || ''}
                              onChange={(e) => handleWireChange(wire.id, 'refSeal2', e.target.value)}
                              style={{
                                width: '100%',
                                padding: '0.25rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '0.25rem',
                                fontSize: '0.875rem'
                              }}
                            />
                          </td>
                          <td style={{ padding: '1rem' }}>
                            <input
                              type="number"
                              value={wire.lcoupe || ''}
                              onChange={(e) => handleWireChange(wire.id, 'lcoupe', e.target.value)}
                              style={{
                                width: '100%',
                                padding: '0.25rem',
                                border: '1px solid #d1d5db',
                                borderRadius: '0.25rem',
                                fontSize: '0.875rem'
                              }}
                            />
                          </td>
                          <td style={{ padding: '1rem', textAlign: 'center' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                              <button
                                onClick={() => handleSaveWire(wire)}
                                style={{
                                  background: '#10b981',
                                  color: 'white',
                                  border: 'none',
                                  padding: '0.25rem 0.5rem',
                                  borderRadius: '0.25rem',
                                  cursor: 'pointer',
                                  fontSize: '0.75rem'
                                }}
                              >
                                💾
                              </button>
                              <button
                                onClick={handleCancelEdit}
                                style={{
                                  background: '#6b7280',
                                  color: 'white',
                                  border: 'none',
                                  padding: '0.25rem 0.5rem',
                                  borderRadius: '0.25rem',
                                  cursor: 'pointer',
                                  fontSize: '0.75rem'
                                }}
                              >
                                ✕
                              </button>
                            </div>
                          </td>
                        </>
                      ) : (
                        <>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{wire.section || '-'}</td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{wire.couleur || '-'}</td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{wire.marquage || '-'}</td>
                          <td style={{ padding: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>{wire.refContact1 || '-'}</td>
                          <td style={{ padding: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>{wire.refSeal1 || '-'}</td>
                          <td style={{ padding: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>{wire.refContact2 || '-'}</td>
                          <td style={{ padding: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>{wire.refSeal2 || '-'}</td>
                          <td style={{ padding: '1rem', color: '#6b7280' }}>{wire.lcoupe ? `${wire.lcoupe} mm` : '-'}</td>
                          <td style={{ padding: '1rem', textAlign: 'center' }}>
                            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                              <button
                                onClick={() => handleEditWire(wire.id)}
                                style={{
                                  background: '#3b82f6',
                                  color: 'white',
                                  border: 'none',
                                  padding: '0.25rem 0.5rem',
                                  borderRadius: '0.25rem',
                                  cursor: 'pointer',
                                  fontSize: '0.75rem'
                                }}
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() => handleDeleteWire(wire.id)}
                                style={{
                                  background: '#ef4444',
                                  color: 'white',
                                  border: 'none',
                                  padding: '0.25rem 0.5rem',
                                  borderRadius: '0.25rem',
                                  cursor: 'pointer',
                                  fontSize: '0.75rem'
                                }}
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FicheMcc;