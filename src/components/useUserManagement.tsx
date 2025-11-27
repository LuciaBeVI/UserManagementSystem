// src/components/useUserManagement.tsx
import { useState, useEffect, useCallback } from 'react';
import { User } from './UserTypes'; 

const LOCAL_STORAGE_KEY = 'user_management_data';


export const useUserManagement = () => {
  const [users, setUsers] = useState<User[]>(() => {
    const storedUsers = localStorage.getItem(LOCAL_STORAGE_KEY);
    return storedUsers ? JSON.parse(storedUsers) : [];
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  const addUser = useCallback((newUser: Omit<User, 'id'>) => {
    const userWithId: User = { ...newUser, id: Date.now().toString() };
    setUsers((prevUsers) => [...prevUsers, userWithId]);
  }, []);

  const deleteUser = useCallback((id: string) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  }, []);

  const updateUser = useCallback((updatedUser: User) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    );
  }, []);

  return { users, addUser, deleteUser, updateUser };
};