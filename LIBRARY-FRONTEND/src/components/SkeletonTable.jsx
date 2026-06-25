// Placeholder de tableau avec animation shimmer pendant le chargement des données
function SkeletonTable({ rows = 5, columns = 5 }) {
  const rowArray = Array.from({ length: rows });
  const colArray = Array.from({ length: columns });

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            {colArray.map((_, index) => (
              <th key={index}>
                <div className="skeleton" style={{ height: "16px", width: "60%" }}></div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rowArray.map((_, rowIndex) => (
            <tr key={rowIndex}>
              {colArray.map((_, colIndex) => (
                <td key={colIndex}>
                  <div className="skeleton" style={{ height: "16px", width: colIndex === columns - 1 ? "40%" : "80%" }}></div>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default SkeletonTable;
