import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getStoredSession } from "../utils/auth";
import authService from "../services/authService";

function AdminRoute({ children }) {
  const session = getStoredSession();
  const [estado, setEstado] = useState("cargando");
  useEffect(() => {
    let activo = true;
    if (!session || session.role !== "admin") {
      setEstado("sin-acceso");
    } else {
      authService.getPerfil().then((perfil) => {
        if (activo) setEstado(perfil.rol === "ADMIN" && perfil.correo?.toLowerCase() === session.email?.toLowerCase() ? "autorizado" : "sin-acceso");
      }).catch((error) => {
        if (activo) setEstado(error.status === 401 || error.status === 403 || !getStoredSession() ? "sin-acceso" : "error");
      });
    }
    return () => { activo = false; };
  }, [session?.email, session?.role]);
  if (estado === "cargando") return <p>Validando sesión...</p>;
  if (estado === "error") return <p role="alert">No se pudo validar la sesión. Inténtalo nuevamente.</p>;
  if (estado === "sin-acceso") {
    if (!session) {
      return <Navigate to="/login" replace state={{ from: "/admin" }} />;
    }
    return (
      <main className="container py-5">
        <div className="alert alert-danger" role="alert">
          <h2 className="h5 mb-2">Acceso denegado (403 - No autorizado)</h2>
          <p className="mb-3">
            No tienes permisos de administrador para acceder a <code>/admin</code>.
          </p>
          <a href="/cuenta" className="btn btn-dark btn-sm">Volver a mi cuenta</a>
        </div>
      </main>
    );
  }
  return children;
}

export default AdminRoute;
