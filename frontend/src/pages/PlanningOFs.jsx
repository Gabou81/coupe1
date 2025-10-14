import { useState } from 'react';
import Header from '../components/Header';
import Dashboard from '../components/Dashboard';

const PlanningOFs = () => {
  const [data, setData] = useState([]);

  const columns = [
    'Semaine',
    'N° OF',
    'Opération',
    'Machine',
    'Temps estimé',
    'Temps réel',
    'Statut',
    'Opérateur'
  ];

  const handleAdd = () => {
    console.log('Add new planning entry');
  };

  const handleImport = () => {
    console.log('Import planning data');
  };

  return (
    <div className="main-content">
      <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">Planning OFs</h1>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <p className="text-gray-600">
            Planification des opérations de fabrication. Organisez vos ressources et optimisez votre production.
          </p>
        </div>

        <Dashboard data={data} columns={columns} />
      </div>
    </div>
  );
};

export default PlanningOFs;