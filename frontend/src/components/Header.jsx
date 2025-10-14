const Header = ({ title, onAdd, onImport, onPrint }) => {
  return (
    <div className="page-header">
      <div className="header-content">
        <h1 className="page-title">{title}</h1>

        <div className="header-actions">
          {onAdd && (
            <button onClick={onAdd} className="btn btn-primary">
              <span className="btn-icon">+</span>
              Ajouter
            </button>
          )}

          {onImport && (
            <button onClick={onImport} className="btn btn-success">
              <span className="btn-icon">📤</span>
              Importer
            </button>
          )}

          {onPrint && (
            <button onClick={onPrint} className="btn btn-secondary">
              <span className="btn-icon">🖨️</span>
              Imprimer
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;