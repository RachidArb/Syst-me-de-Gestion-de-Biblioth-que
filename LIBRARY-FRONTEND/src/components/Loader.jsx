// Affiche un spinner de chargement avec un texte personnalisable
function Loader({ text = "Chargement..." }) {
  return (
    <div className="loader-container">
      <div className="spinner"></div>
      <p>{text}</p>
    </div>
  );
}

export default Loader;
