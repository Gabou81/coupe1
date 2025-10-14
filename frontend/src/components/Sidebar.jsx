import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    {
      title: 'GÉNÉRAL',
      items: [
        { name: 'Vue d\'ensemble', path: '/overview', icon: '🏠' },
        { name: 'Modules', path: '/modules', icon: '📦' }
      ]
    },
    {
      title: 'OUTILS',
      items: [
        { name: 'Kanban Order', path: '/kanban-order', icon: '📋' },
        { name: 'Suivi des OFs Lancés', path: '/suivi-ofs', icon: '📊' },
        { name: 'Ordres de Fabrication', path: '/ordres-fabrication', icon: '📝' },
        { name: 'Planning OFs', path: '/planning-ofs', icon: '📅' }
      ]
    },
    {
      title: 'PARAMÈTRES',
      items: [
        { name: 'Paramètres généraux', path: '/parametres-generaux', icon: '⚙️' },
        { name: 'Importation des données', path: '/importation', icon: '📤' },
        { name: 'Gestion des utilisateurs', path: '/gestion-users', icon: '👥' },
        { name: 'Liste Modèles', path: '/liste-modeles', icon: '🔧' }
      ]
    }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-title">Gestion COUPE</h1>
      </div>

      {menuItems.map((section, sectionIndex) => (
        <div key={sectionIndex} className="menu-section">
          <h2 className="menu-section-title">{section.title}</h2>
          <ul className="menu-list">
            {section.items.map((item, itemIndex) => (
              <li key={itemIndex} className="menu-item">
                <Link
                  to={item.path}
                  className={`menu-link ${location.pathname === item.path ? 'active' : ''}`}
                >
                  <span style={{ marginRight: '0.5rem' }}>{item.icon}</span>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;