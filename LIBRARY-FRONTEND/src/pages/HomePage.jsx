import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Page d'accueil : redirige automatiquement vers login, admin ou livres selon le statut
function HomePage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else if (user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/books");
    }
  }, []);

  return null;
}

export default HomePage;
