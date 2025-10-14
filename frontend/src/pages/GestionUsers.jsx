import { useState } from 'react';
import Header from '../components/Header';
import Dashboard from '../components/Dashboard';

const GestionUsers = () => {
  const [data, setData] = useState([]);

  const columns = [
    'Nom',
    'Prénom',
    'Email',
    'Rôle',
    'Département',
    'Statut',
    'Dernière connexion'
  ];

  const handleAdd = () => {
    console.log('Add new user');
  };

  const handleImport = () => {
    console.log('Import users data');
  };

  return (
    <div className="main-content">
      <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">Gestion des utilisateurs</h1>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <p className="text-gray-600">
            Administration des utilisateurs du système. Gérez les accès et les permissions.
          </p>
        </div>

        <Dashboard data={data} columns={columns} />
      </div>
    </div>
  );
};

export default GestionUsers;