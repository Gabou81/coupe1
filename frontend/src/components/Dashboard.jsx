const Dashboard = ({ data, columns }) => {
  return (
    <div className="data-table">
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              {columns.map((column, index) => (
                <th key={index}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="empty-state">
                  <div>
                    <div className="empty-icon">📋</div>
                    <div className="empty-title">Aucune donnée</div>
                    <div className="empty-description">
                      Les données apparaîtront ici une fois importées depuis un fichier Excel.
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {columns.map((column, colIndex) => (
                    <td key={colIndex}>
                      {row[column] || '-'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;