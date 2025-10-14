import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Dashboard from '../components/Dashboard';
import axios from 'axios';

const KanbanOrder = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const columns = [
    'Nom d\'Offre',
    'MCC',
    'LONGUEUR',
    'SECTION',
    'COULEUR',
    'REF CONTACT 1',
    'REF CONTACT 2',
    'REF SEAL 1',
    'REF SEAL 2',
    'COUPE',
    'MARQUAGE',
    'ALL',
    'MARQ'
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3001/api/mccs');
      // Transform data for display
      const transformedData = response.data.map(mcc => ({
        'Nom d\'Offre': mcc.module.famille.projet.nom,
        'MCC': mcc.name,
        'LONGUEUR': mcc.longueur || '-',
        'SECTION': mcc.wires[0]?.section || '-',
        'COULEUR': mcc.wires[0]?.couleur || '-',
        'REF CONTACT 1': mcc.wires[0]?.refContact1 || '-',
        'REF CONTACT 2': mcc.wires[0]?.refContact2 || '-',
        'REF SEAL 1': mcc.wires[0]?.refSeal1 || '-',
        'REF SEAL 2': mcc.wires[0]?.refSeal2 || '-',
        'COUPE': mcc.wires[0]?.lCoupe || '-',
        'MARQUAGE': mcc.wires[0]?.marquage || '-',
        'ALL': mcc.wires[0]?.allSert || '-',
        'MARQ': mcc.wires[0]?.allMarq || '-'
      }));
      setData(transformedData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    console.log('Add new Kanban order');
    // TODO: Implement add functionality
  };

  const handleImport = () => {
    console.log('Import Kanban data');
    // TODO: Implement import functionality
  };

  const handlePrint = () => {
    console.log('Print Kanban order');
    // TODO: Implement print functionality
  };

  return (
    <div className="main-content">
      <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">Kanban Order</h1>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-description">
          Gestion des ordres Kanban pour la production. Importez vos données Excel pour visualiser et gérer vos ordres de fabrication.
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div className="spinner"></div>
            <p style={{ marginTop: '1rem', color: '#6b7280' }}>Chargement des données...</p>
          </div>
        ) : (
          <Dashboard data={data} columns={columns} />
        )}
      </div>
    </div>
  );
};

export default KanbanOrder;