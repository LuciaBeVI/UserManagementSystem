import React from 'react';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  return (
    <header className="main-header">
      <nav>
        <Link to="/">Lista de Usuarios</Link>
        <Link to="/add"> Agregar Usuario</Link>
      </nav>
      <h1>User Management System</h1>
    </header>
  );
};