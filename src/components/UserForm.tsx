import { useState } from "react";
import type { User } from "../App";

interface UserFormProps {
  onAddUser: (user: User) => void;
}

function UserForm({ onAddUser }: UserFormProps) {
  const [form, setForm] = useState<User>({
    nombre: "",
    apellido: "",
    correo: "",
    telefono: "",
    edad: "",
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.nombre || !form.apellido || !form.correo || !form.telefono || !form.edad) {
      alert("Todos los campos son obligatorios");
      return;
    }

    onAddUser(form);

    setForm({
      nombre: "",
      apellido: "",
      correo: "",
      telefono: "",
      edad: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="user-form grid grid-cols-2 gap-4">
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={form.nombre}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg 
               focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      />

      <input
        type="text"
        name="apellido"
        placeholder="Apellido"
        value={form.apellido}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg 
               focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      />

      <input
        type="email"
        name="correo"
        placeholder="Correo"
        value={form.correo}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg 
               focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      />

      <input
        type="tel"
        name="telefono"
        placeholder="Teléfono"
        value={form.telefono}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg 
               focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      />

      <input
        type="number"
        name="edad"
        placeholder="Edad"
        value={form.edad}
        onChange={handleChange}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg 
               focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      />

      <button
        type="submit"
        className="col-span-1 w-full bg-green-300 text-gray-500 font-semibold 
               py-2 px-4 rounded-lg hover:bg-green-400 
               transition duration-200 cursor-pointer "
      >
        Agregar usuario
      </button>
    </form>
  );
}

export default UserForm;
