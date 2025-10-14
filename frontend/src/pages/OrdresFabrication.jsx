import { useState } from 'react';
import Header from '../components/Header';
import Dashboard from '../components/Dashboard';

const OrdresFabrication = () => {
  const [data, setData] = useState([]);

  const columns = [
    'N° OF',
    'Référence',
    'Désignation',
    'Quantité demandée',
    'Quantité produite',
    'Date création',
    'Date échéance',
    'Responsable',
    'État'
  ];

  const handleAdd = () => {
    console.log('Add new order');
  };

  const handleImport = () => {
    console.log('Import orders data');
  };

  return (
    <div className="main-content">
      <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">Ordres de Fabrication</h1>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <p className="text-gray-600">
            Gestion complète des ordres de fabrication. Créez, modifiez et suivez vos ordres de production.
          </p>
        </div>

        <Dashboard data={data} columns={columns} />
      </div>
    </div>
  );
};

export default OrdresFabrication;