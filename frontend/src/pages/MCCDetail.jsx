import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import axios from 'axios';

const MCCDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mcc, setMcc] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMCC();
  }, [id]);

  const fetchMCC = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:3001/api/mccs/${id}`);
      setMcc(response.data);
    } catch (error) {
      console.error('Error fetching MCC:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    console.log('Print MCC:', id);
    // TODO: Implement print functionality
  };

  const handleBack = () => {
    navigate('/modules');
  };

  if (loading) {
    return (
      <div className="main-content">
        <Header title="Détail MCC" />
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div className="spinner"></div>
          <p style={{ marginTop: '1rem', color: '#6b7280' }}>Chargement du MCC...</p>
        </div>
      </div>
    );
  }

  if (!mcc) {
    return (
      <div className="main-content">
        <Header title="Détail MCC" />
        <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#6b7280' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔌</div>
          <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
            MCC non trouvé
          </div>
          <button
            onClick={handleBack}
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
      <Header
        title={`MCC: ${mcc.nom}`}
        onPrint={handlePrint}
      />

      <div className="dashboard-content">
        <div style={{ marginBottom: '2rem' }}>
          <button
            onClick={handleBack}
            style={{
              background: '#6b7280',
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            ← Retour aux modules
          </button>
        </div>

        {/* MCC Information Card */}
        <div style={{
          background: 'white',
          borderRadius: '0.5rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e5e7eb',
          padding: '2rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '0.5rem',
            marginBottom: '1.5rem'
          }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
              🔌 {mcc.nom}
            </h2>
            <p style={{ opacity: 0.9 }}>
              {mcc.module.famille.projet.nom} → {mcc.module.famille.nom} → {mcc.module.nom}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.375rem' }}>
              <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>
                CÂBLE
              </h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                {mcc.cable || '-'}
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.375rem' }}>
              <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>
                LONGUEUR
              </h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                {mcc.longueur ? `${mcc.longueur} mm` : '-'}
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.375rem' }}>
              <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>
                DEG1
              </h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                {mcc.deg1 || '-'}
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.375rem' }}>
              <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>
                DEG2
              </h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                {mcc.deg2 || '-'}
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.375rem' }}>
              <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>
                NOMBRE DE FILS
              </h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                {mcc.fils?.length || 0}
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.375rem' }}>
              <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>
                REF GAN
              </h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                {mcc.refgan || '-'}
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.375rem' }}>
              <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>
                DIAMÈTRE
              </h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                {mcc.diametre || '-'}
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.375rem' }}>
              <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>
                LONG GANF
              </h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                {mcc.longganf ? `${mcc.longganf} mm` : '-'}
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.375rem' }}>
              <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>
                REF TRESSE
              </h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                {mcc.reftresse || '-'}
              </p>
            </div>

            <div style={{ padding: '1rem', background: '#f9fafb', borderRadius: '0.375rem' }}>
              <h3 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>
                LONG TRESSE
              </h3>
              <p style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#374151' }}>
                {mcc.longtresse ? `${mcc.longtresse} mm` : '-'}
              </p>
            </div>
          </div>
        </div>

        {/* Wires Table */}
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
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: 0 }}>
              📋 Composition des fils ({mcc.fils?.length || 0} fils)
            </h3>
          </div>

          {mcc.fils && mcc.fils.length > 0 ? (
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
                  </tr>
                </thead>
                <tbody>
                  {mcc.fils
                    .sort((a, b) => (a.ordre || 0) - (b.ordre || 0))
                    .map((wire, index) => (
                      <tr key={wire.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                        <td style={{ padding: '1rem', fontWeight: '600', color: '#374151' }}>
                          #{wire.ordre || index + 1}
                        </td>
                        <td style={{ padding: '1rem', color: '#6b7280' }}>{wire.section || '-'}</td>
                        <td style={{ padding: '1rem', color: '#6b7280' }}>{wire.couleur || '-'}</td>
                        <td style={{ padding: '1rem', color: '#6b7280' }}>{wire.marquage || '-'}</td>
                        <td style={{ padding: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>{wire.refContact1 || '-'}</td>
                        <td style={{ padding: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>{wire.refSeal1 || '-'}</td>
                        <td style={{ padding: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>{wire.refContact2 || '-'}</td>
                        <td style={{ padding: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>{wire.refSeal2 || '-'}</td>
                        <td style={{ padding: '1rem', color: '#6b7280' }}>{wire.lcoupe ? `${wire.lcoupe} mm` : '-'}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#6b7280' }}>
              Aucun fil associé à ce MCC
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MCCDetail;