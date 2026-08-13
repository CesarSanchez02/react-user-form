import type { User } from "../App";

interface UserListProps {
  users: User[];
}

function UserList({ users }: UserListProps) {
  return (
    <div className="user-list">
      <h2 className="text-xl font-bold mb-4 text-center mt-4">Usuarios registrados</h2>

      {users.length === 0 ? (
        <p className="font-bold">No hay usuarios registrados.</p>
      ) : (
        <ul >
          {users.map((user, index) => (
            <li className="grid mt-2 p-2 rounded-xl shadow-md bg-blue-200 " key={index}>
              <strong>
                {user.nombre} {user.apellido} : 
              </strong>

              <p>Correo: {user.correo}</p>
              <p>Teléfono: {user.telefono}</p>
              <p>Edad: {user.edad}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserList;
