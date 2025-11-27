import React from 'react';
import { useNavigate } from 'react-router-dom';
import { initialUserState, User } from './UserTypes'; 
import { UserForm } from './UserForm';

type Props = {
  addUser: (user: Omit<User, 'id'>) => void;
};

export const AddUser: React.FC<Props> = ({ addUser }) => {
  const navigate = useNavigate();

  const handleAddSubmit = (data: Omit<User, 'id'> | User) => {
    addUser(data as Omit<User, 'id'>);
    alert('Usuario agregado con éxito!');
    navigate('/');
  };

  return (
    <div className="page-container">
      <UserForm 
        initialData={initialUserState} 
        onSubmit={handleAddSubmit} 
        isEditing={false} 
      />
    </div>
  );
};