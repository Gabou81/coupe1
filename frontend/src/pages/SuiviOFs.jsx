import { useState } from 'react';
import Header from '../components/Header';
import Dashboard from '../components/Dashboard';

const SuiviOFs = () => {
  const [data, setData] = useState([]);

  const columns = [
    'N° OF',
    'Client',
    'Produit',
    'Quantité',
    'Date lancement',
    'Date livraison prévue',
    'Statut',
    'Priorité'
  ];

  const handleAdd = () => {
    console.log('Add new OF');
  };

  const handleImport = () => {
    console.log('Import OFs data');
  };

  return (
    <div className="main-content">
      <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">Suivi des OFs Lancés</h1>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <p className="text-gray-600">
            Suivi en temps réel des ordres de fabrication en cours. Visualisez l'état d'avancement de vos productions.
          </p>
        </div>

        <Dashboard data={data} columns={columns} />
      </div>
    </div>
  );
};

export default SuiviOFs;