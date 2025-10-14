import { useState } from 'react';
import Header from '../components/Header';
import Dashboard from '../components/Dashboard';

const ListeMoules = () => {
  const [data, setData] = useState([]);

  const columns = [
    'Référence',
    'Désignation',
    'Type',
    'Dimensions',
    'Matériau',
    'État',
    'Emplacement',
    'Dernière utilisation'
  ];

  const handleAdd = () => {
    console.log('Add new moule');
  };

  const handleImport = () => {
    console.log('Import moules data');
  };

  return (
    <div className="main-content">
      <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">Liste Modèles</h1>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <p className="text-gray-600">
            Gestion de l'inventaire des moules. Suivez l'état et l'emplacement de vos équipements de production.
          </p>
        </div>

        <Dashboard data={data} columns={columns} />
      </div>
    </div>
  );
};

export default ListeMoules;