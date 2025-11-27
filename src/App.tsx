import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useUserManagement } from './components/useUserManagement';
import { Header } from './components/Header';
import { UserList } from './components/UserList';
import { AddUser } from './components/AddUser';
import { EditUser } from './components/EditUser';

export function App() {
  const { users, addUser, deleteUser, updateUser } = useUserManagement();

  return (
    <Router>
      <Header /> 
      <main className="main-content">
        <Routes>
          <Route 
            path="/" 
            element={<UserList users={users} deleteUser={deleteUser} />} 
          />
          <Route 
            path="/add" 
            element={<AddUser addUser={addUser} />} 
          />
          <Route 
            path="/edit/:id" 
            element={<EditUser users={users} updateUser={updateUser} />} 
          />
        </Routes>
      </main>
    </Router>
  );
}