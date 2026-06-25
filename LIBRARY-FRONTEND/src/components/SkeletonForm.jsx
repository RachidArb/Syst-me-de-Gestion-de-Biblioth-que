// Placeholder de formulaire avec animation shimmer pendant le chargement
function SkeletonForm({ fields = 3 }) {
  const fieldArray = Array.from({ length: fields });

  return (
    <div className="form-container">
      <div className="skeleton" style={{ width: "50%", height: "24px", marginBottom: "20px" }}></div>
      
      {fieldArray.map((_, index) => (
        <div key={index} className="form-group">
          <div className="skeleton" style={{ width: "30%", height: "16px", marginBottom: "6px" }}></div>
          <div className="skeleton" style={{ width: "100%", height: "40px", borderRadius: "0.375rem" }}></div>
        </div>
      ))}
      
      <div className="form-actions">
        <div className="skeleton" style={{ width: "100px", height: "40px", borderRadius: "0.5rem" }}></div>
        <div className="skeleton" style={{ width: "100px", height: "40px", borderRadius: "0.5rem" }}></div>
      </div>
    </div>
  );
}

export default SkeletonForm;
