import { useState } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import './App.css';

export interface User {
  nombre: string;
  apellido: string;
  correo: string;
  telefono: string;
  edad: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);

  const addUser = (user: User) => {
    setUsers([...users, user]);
    alert('Usuario registrado correctamente');
  };

  return (
    <div className="app bg-blue-100 mt-3 p-2 rounded-xl shadow-md max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold m-2 text-center">Registro de usuarios</h1>

      <UserForm onAddUser={addUser} />

      <UserList users={users} />
    </div>
  );
}

export default App;