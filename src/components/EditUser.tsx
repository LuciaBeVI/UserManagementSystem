// src/components/EditUser.tsx
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { User } from './UserTypes'; 
import { UserForm } from './UserForm';

type Props = {
  users: User[];
  updateUser: (user: User) => void;
};

export const EditUser: React.FC<Props> = ({ users, updateUser }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const userToEdit = users.find(u => u.id === id);

  if (!userToEdit) {
    return <div className="page-container"><h2>Usuario no encontrado.</h2></div>;
  }

  const handleEditSubmit = (data: Omit<User, 'id'> | User) => {
    updateUser(data as User);
    alert('Usuario actualizado con éxito');
    navigate('/');
  };

  return (
    <div className="page-container">
      <UserForm 
        initialData={userToEdit} 
        onSubmit={handleEditSubmit} 
        isEditing={true} 
      />
    </div>
  );
};