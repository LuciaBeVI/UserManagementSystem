import React, { useState, useMemo } from 'react';
import { User } from './UserTypes'; 
import { Link } from 'react-router-dom';

type Props = {
  users: User[];
  deleteUser: (id: string) => void;
};

export const UserList: React.FC<Props> = ({ users, deleteUser }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = useMemo(() => {
    const lowerCaseSearch = searchTerm.toLowerCase().trim();
    if (!lowerCaseSearch) return users;

    return users.filter(user =>
      user.name.toLowerCase().includes(lowerCaseSearch) ||
      user.email.toLowerCase().includes(lowerCaseSearch)
    );
  }, [users, searchTerm]);

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Estás seguro de que quieres eliminar a ${name}?`)) {
      deleteUser(id);
    }
  };

  return (
    <div className="page-container">
      <h2>Gestión de Usuarios ({users.length} Total)</h2>
      <div className="controls-bar">
        <input
          type="text"
          placeholder="Buscar por nombre o email"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <Link to="/add" className="add-button">
          Agregar Nuevo
        </Link>
      </div>

      <div className="table-wrapper">
        {filteredUsers.length > 0 ? (
          <table className="user-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Departamento</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.department}</td>
                  <td className="actions-cell">
                    <Link to={`/edit/${user.id}`} className="edit-button">
                      Editar
                    </Link>
                    <button 
                      onClick={() => handleDelete(user.id, user.name)} 
                      className="delete-button"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-results">
            {searchTerm ? 'No se encontraron usuarios.' : 'No hay usuarios registrados.'}
          </p>
        )}
      </div>
    </div>
  );
};