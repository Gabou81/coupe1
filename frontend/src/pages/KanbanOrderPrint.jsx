import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import axios from 'axios';

const KanbanOrderPrint = () => {
  const { id } = useParams();
  const [printData, setPrintData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const printRef = useRef();

  useEffect(() => {
    generatePrintData();
  }, [id]);

  const generatePrintData = async () => {
    try {
      setLoading(true);
      const response = await axios.post(`http://localhost:3001/api/print/mcc/${id}`);
      setPrintData(response.data);
    } catch (error) {
      console.error('Error generating print data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const generatePrintText = (data) => {
    let text = '';

    // Header
    text += '+---------------------------------------------------------------+\n';
    text += '|                         KANBAN ORDER                          |\n';
    text += '+---------------------------------------------------------------+\n';

    // OF line
    text += `| O.F N° : ${String(data.of.numero).padEnd(15)} | Lancé par : ${String(data.of.superviseur).padEnd(12)} | ${data.of.date} |\n`;
    text += '+---------------------------------------------------------------+\n';

    // Project line
    text += `Projet : [ ${String(data.projet).padEnd(8)} ]        Famille : [ ${String(data.famille).padEnd(6)} ]          MCC : [ ${String(data.mcc).padEnd(18)} ]  Qté : [ ${String(data.qte || '1').padEnd(3)} ]   Pos ETIQ : [ ${String(data.posEtiq || '').padEnd(3)} ]\n`;

    // Cable line
    text += `Cable  : [ ${String(data.cable).padEnd(11)} ]   DEG1 : [ ${String(data.deg1).padEnd(3)} ]           REFGAN : [ ${String(data.refgan || '').padEnd(24)} ]    DIAMETRE : [ ${String(data.diametre || '').padEnd(11)} ]  LONGGAN : [ ${String(data.longgan || '').padEnd(11)} ]   \n`;
    text += `Longueur : [ ${String(data.longueur).padEnd(5)} ]       DEG2 : [ ${String(data.deg2).padEnd(3)} ]       REFTRESSE : [ ${String(data.reftresse || '').padEnd(11)} ]  LONGTRESSE : [ ${String(data.longtresse || '').padEnd(11)} ] CAPOT [ ${String(data.capot || ' ').padEnd(1)} ]   ECROU [ ${String(data.ecrou || ' ').padEnd(1)} ]\n`;

    // Table
    text += '+----------------------------------------------------------------------------------------------+\n';
    text += '| Section | Couleur | RefContact1 | RefSeal1   | RefContact2 | RefSeal2   | Lcoupe | Marquage |\n';
    text += '|----------|----------|-------------|------------|--------------|------------|---------|-----------|\n';

    data.fils.forEach(fil => {
      text += `| ${String(fil.section).padEnd(8)} | ${String(fil.couleur).padEnd(8)} | ${String(fil.refContact1).padEnd(11)} | ${String(fil.refSeal1).padEnd(10)} | ${String(fil.refContact2).padEnd(12)} | ${String(fil.refSeal2).padEnd(10)} | ${String(fil.lcoupe || '').padEnd(7)} | ${String(fil.marquage).padEnd(9)} |\n`;
    });

    text += '+----------------------------------------------------------------------------------------------+\n';

    // Bottom
    text += `Nombre de lignes : ${data.fils.length}                                 ETQ Position : [ ${String(data.of.etiquettePosition || '').padEnd(51)} ]\n`;

    return text;
  };

  const handleDownloadPDF = async () => {
    try {
      setGenerating(true);
      const response = await axios.get(`http://localhost:3001/api/print/mcc/${id}/pdf`, {
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `OF-${printData?.of?.numero || 'unknown'}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Erreur lors du téléchargement du PDF');
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="main-content">
        <Header title="Impression OF" />
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div className="spinner"></div>
          <p style={{ marginTop: '1rem', color: '#6b7280' }}>Génération de l'ordre de fabrication...</p>
        </div>
      </div>
    );
  }

  if (!printData) {
    return (
      <div className="main-content">
        <Header title="Impression OF" />
        <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#6b7280' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📄</div>
          <div style={{ fontSize: '1.25rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' }}>
            Erreur de génération
          </div>
          <div style={{ fontSize: '0.875rem' }}>
            Impossible de générer l'ordre de fabrication
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <Header title={`Ordre de Fabrication - ${printData.of.numero}`} />

      <div className="dashboard-content">
        {/* Boutons d'action */}
        <div style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button
            onClick={handlePrint}
            style={{
              background: '#10b981',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.375rem',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            🖨️ Imprimer
          </button>
          <button
            onClick={handleDownloadPDF}
            disabled={generating}
            style={{
              background: generating ? '#9ca3af' : '#3b82f6',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.375rem',
              cursor: generating ? 'not-allowed' : 'pointer',
              fontSize: '0.875rem',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            📄 {generating ? 'Génération...' : 'Télécharger PDF'}
          </button>
        </div>

        {/* Contenu imprimable */}
        <div
          ref={printRef}
          style={{
            background: 'white',
            width: '100%',
            maxWidth: '800px',
            margin: '0 auto',
            padding: '20px',
            fontFamily: 'Arial, sans-serif',
            fontSize: '12px',
            lineHeight: '1.4',
            color: '#000'
          }}
          className="print-content"
        >
          {/* Header */}
          <div style={{
            textAlign: 'center',
            border: '2px solid #000',
            padding: '10px',
            marginBottom: '20px',
            background: '#f8f9fa'
          }}>
            <h1 style={{
              fontSize: '18px',
              fontWeight: 'bold',
              margin: '0',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              color: '#1f2937'
            }}>
              KANBAN ORDER
            </h1>
          </div>

          {/* OF Information */}
          <div style={{
            border: '1px solid #000',
            padding: '15px',
            marginBottom: '20px',
            background: '#fff'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '10px'
            }}>
              <span style={{ fontWeight: 'bold', fontSize: '14px' }}>
                O.F N° : {printData.of.numero}
              </span>
              <span style={{ fontWeight: 'bold', fontSize: '14px' }}>
                Lancé par : {printData.of.superviseur}
              </span>
              <span style={{ fontWeight: 'bold', fontSize: '14px' }}>
                {printData.of.date}
              </span>
            </div>
          </div>

          {/* Project Details */}
          <div style={{
            border: '1px solid #000',
            padding: '15px',
            marginBottom: '20px',
            background: '#fff'
          }}>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '15px',
              marginBottom: '8px',
              alignItems: 'center'
            }}>
              <div><strong>Projet:</strong> <span className="data-box">{printData.projet}</span></div>
              <div><strong>Famille:</strong> <span className="data-box">{printData.famille}</span></div>
              <div><strong>MCC:</strong> <span className="data-box">{printData.mcc}</span></div>
              <div><strong>Qté:</strong> <span className="data-box">{printData.qte || '1'}</span></div>
              <div><strong>Pos ETIQ:</strong> <span className="data-box">{printData.posEtiq || ''}</span></div>
            </div>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '15px',
              marginBottom: '8px',
              alignItems: 'center'
            }}>
              <div><strong>Cable:</strong> <span className="data-box">{printData.cable}</span></div>
              <div><strong>DEG1:</strong> <span className="small-data-box">{printData.deg1}</span></div>
              <div><strong>REFGAN:</strong> <span className="data-box">{printData.refgan || ''}</span></div>
              <div><strong>DIAMETRE:</strong> <span className="data-box">{printData.diametre || ''}</span></div>
              <div><strong>LONGGAN:</strong> <span className="data-box">{printData.longgan || ''}</span></div>
            </div>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '15px',
              alignItems: 'center'
            }}>
              <div><strong>Longueur:</strong> <span className="data-box">{printData.longueur} mm</span></div>
              <div><strong>DEG2:</strong> <span className="small-data-box">{printData.deg2}</span></div>
              <div><strong>REFTRESSE:</strong> <span className="data-box">{printData.reftresse || ''}</span></div>
              <div><strong>LONGTRESSE:</strong> <span className="data-box">{printData.longtresse || ''}</span></div>
              <div><strong>CAPOT:</strong> <span className="small-data-box">{printData.capot || ''}</span></div>
              <div><strong>ECROU:</strong> <span className="small-data-box">{printData.ecrou || ''}</span></div>
            </div>
          </div>

          {/* Table */}
          <div style={{ marginTop: '20px' }}>
            <div style={{
              fontSize: '16px',
              fontWeight: 'bold',
              textAlign: 'center',
              marginBottom: '15px',
              color: '#1f2937'
            }}>
              Tableau de composition MCC
            </div>

            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              border: '2px solid #000',
              fontSize: '11px',
              background: '#fff'
            }}>
              <thead>
                <tr style={{ background: '#e5e7eb' }}>
                  <th style={{
                    border: '1px solid #000',
                    padding: '8px 12px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '12px'
                  }}>Section</th>
                  <th style={{
                    border: '1px solid #000',
                    padding: '8px 12px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '12px'
                  }}>Couleur</th>
                  <th style={{
                    border: '1px solid #000',
                    padding: '8px 12px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '12px'
                  }}>RefContact1</th>
                  <th style={{
                    border: '1px solid #000',
                    padding: '8px 12px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '12px'
                  }}>RefSeal1</th>
                  <th style={{
                    border: '1px solid #000',
                    padding: '8px 12px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '12px'
                  }}>RefContact2</th>
                  <th style={{
                    border: '1px solid #000',
                    padding: '8px 12px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '12px'
                  }}>RefSeal2</th>
                  <th style={{
                    border: '1px solid #000',
                    padding: '8px 12px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '12px'
                  }}>Lcoupe</th>
                  <th style={{
                    border: '1px solid #000',
                    padding: '8px 12px',
                    fontWeight: 'bold',
                    textAlign: 'center',
                    fontSize: '12px'
                  }}>Marquage</th>
                </tr>
              </thead>
              <tbody>
                {printData.fils.map((fil, index) => (
                  <tr key={index} style={{ background: index % 2 === 0 ? '#f9fafb' : '#fff' }}>
                    <td style={{
                      border: '1px solid #000',
                      padding: '6px 12px',
                      textAlign: 'center',
                      fontSize: '11px'
                    }}>{fil.section}</td>
                    <td style={{
                      border: '1px solid #000',
                      padding: '6px 12px',
                      textAlign: 'center',
                      fontSize: '11px'
                    }}>{fil.couleur}</td>
                    <td style={{
                      border: '1px solid #000',
                      padding: '6px 12px',
                      textAlign: 'center',
                      fontSize: '10px',
                      fontFamily: 'monospace'
                    }}>{fil.refContact1}</td>
                    <td style={{
                      border: '1px solid #000',
                      padding: '6px 12px',
                      textAlign: 'center',
                      fontSize: '10px',
                      fontFamily: 'monospace'
                    }}>{fil.refSeal1}</td>
                    <td style={{
                      border: '1px solid #000',
                      padding: '6px 12px',
                      textAlign: 'center',
                      fontSize: '10px',
                      fontFamily: 'monospace'
                    }}>{fil.refContact2}</td>
                    <td style={{
                      border: '1px solid #000',
                      padding: '6px 12px',
                      textAlign: 'center',
                      fontSize: '10px',
                      fontFamily: 'monospace'
                    }}>{fil.refSeal2}</td>
                    <td style={{
                      border: '1px solid #000',
                      padding: '6px 12px',
                      textAlign: 'center',
                      fontSize: '11px'
                    }}>{fil.lcoupe || ''}</td>
                    <td style={{
                      border: '1px solid #000',
                      padding: '6px 12px',
                      textAlign: 'center',
                      fontSize: '11px',
                      fontWeight: 'bold'
                    }}>{fil.marquage}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Footer */}
            <div style={{
              textAlign: 'right',
              marginTop: '15px',
              fontSize: '12px',
              fontWeight: 'bold',
              color: '#1f2937'
            }}>
              Nombre de lignes : {printData.fils.length}
            </div>

            <div style={{
              marginTop: '10px',
              padding: '10px',
              border: '1px solid #000',
              background: '#f8f9fa'
            }}>
              <strong>ETQ Position:</strong> {printData.of.etiquettePosition || ''}
            </div>
          </div>
        </div>
      </div>

      {/* Styles d'impression */}
      <style jsx>{`
        @media print {
          body {
            margin: 0 !important;
            padding: 0 !important;
          }

          .dashboard-content {
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          .print-content {
            box-shadow: none !important;
            margin: 0 !important;
            max-width: none !important;
            width: 100% !important;
            padding: 10px !important;
          }

          button {
            display: none !important;
          }

          .no-print {
            display: none !important;
          }
        }

        .data-box {
          display: inline-block;
          border: 1px solid #000;
          padding: 2px 4px;
          margin-left: 4px;
          min-width: 60px;
          min-height: 16px;
          text-align: center;
          background: #fff;
          font-weight: normal;
          line-height: 1.2;
          vertical-align: middle;
        }
        .small-data-box {
          display: inline-block;
          border: 1px solid #000;
          padding: 2px 4px;
          margin-left: 4px;
          min-width: 20px;
          max-width: 30px;
          min-height: 16px;
          text-align: center;
          background: #fff;
          font-weight: normal;
          line-height: 1.2;
          vertical-align: middle;
        }

        @page {
          size: A4;
          margin: 10mm;
        }
      `}</style>
    </div>
  );
};

export default KanbanOrderPrint;