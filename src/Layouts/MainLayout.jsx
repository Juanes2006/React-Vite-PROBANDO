import Navbar from "../Components/Navbar";
import { Outlet } from "react-router-dom";
import "./MainLayout.css";

export default function MainLayout() {
  return (
    <div className="layout">
      <Navbar />
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">
        © 2025 Mi Empresa. Todos los derechos reservados.
      </footer>
    </div>
  );
}
