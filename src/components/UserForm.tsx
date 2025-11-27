// src/components/UserForm.tsx
import React, { useState, useEffect } from 'react';
import { User } from './UserTypes'; 

type UserFormData = Omit<User, 'id'> | User;

type Props = {
  initialData: UserFormData;
  onSubmit: (data: UserFormData) => void;
  isEditing: boolean;
};

export const UserForm: React.FC<Props> = ({ initialData, onSubmit, isEditing }) => {
  const [formData, setFormData] = useState<UserFormData>(initialData);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null); 
  };

  const validate = (): boolean => {
    const { name, email } = formData;
    if (!name.trim() || !email.trim()) {
      setError('Nombre y Email son obligatorios.');
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('El formato del email no es válido.');
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <h3>{isEditing ? 'Editar Usuario' : 'Agregar Usuario'}</h3>
      {error && <p className="error-message">{error}</p>}
      
      <div className="form-group">
        <label htmlFor="name">Nombre:</label>
        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} />
      </div>
      
      <div className="form-group">
        <label htmlFor="department">Departamento:</label>
        <select id="department" name="department" value={formData.department} onChange={handleChange}>
          <option value="IT">IT</option>
          <option value="Sales">Ventas</option>
          <option value="HR">Recursos Humanos</option>
          <option value="Marketing">Marketing</option>
        </select>
      </div>

      <button type="submit" className="primary-button">
        {isEditing ? 'Guardar Cambios' : 'Crear Usuario'}
      </button>
    </form>
  );
};