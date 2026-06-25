import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import LoginPage from "../pages/LoginPage";

import HomePage from "../pages/HomePage";
import DashboardPage from "../pages/admin/DashboardPage";
import BooksPage from "../pages/admin/BooksPage";
import ReservationsPage from "../pages/admin/ReservationsPage";
import UsersPage from "../pages/admin/UsersPage";
import ClientBooksPage from "../pages/client/ClientBooksPage";
import MyReservationsPage from "../pages/client/MyReservationsPage";

// Protège une route : redirige vers login si non connecté, ou vers accueil si mauvais rôle
function ProtectedRoute({ children, role }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" />;
  }

  return children;
}

// Définit toutes les routes de l'application avec navigation et barre
function AppRouter() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<LoginPage />} />

        {/* Home redirect */}
        <Route path="/" element={<HomePage />} />

        {/* Admin routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/books"
          element={
            <ProtectedRoute role="admin">
              <BooksPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reservations"
          element={
            <ProtectedRoute role="admin">
              <ReservationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/clients"
          element={
            <ProtectedRoute role="admin">
              <UsersPage />
            </ProtectedRoute>
          }
        />

        {/* Client routes */}
        <Route
          path="/books"
          element={
            <ProtectedRoute role="client">
              <ClientBooksPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-reservations"
          element={
            <ProtectedRoute role="client">
              <MyReservationsPage />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
