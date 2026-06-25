// Placeholder de carte avec animation shimmer pendant le chargement des données
function SkeletonCard({ count = 3 }) {
  const cardArray = Array.from({ length: count });

  return (
    <div className="dashboard-cards">
      {cardArray.map((_, index) => (
        <div key={index} className="dashboard-card" style={{ gap: "10px" }}>
          <div className="skeleton" style={{ width: "56px", height: "56px", borderRadius: "14px", marginBottom: "6px" }}></div>
          <div className="skeleton" style={{ width: "70%", height: "24px" }}></div>
          <div className="skeleton" style={{ width: "90%", height: "16px" }}></div>
          <div className="skeleton" style={{ width: "50%", height: "16px" }}></div>
          <div className="skeleton" style={{ width: "100%", height: "36px", marginTop: "10px", borderRadius: "8px" }}></div>
        </div>
      ))}
    </div>
  );
}

export default SkeletonCard;
