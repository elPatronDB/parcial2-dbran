import { useState } from 'react'
import './App.css'
import type { Cliente } from "./domains/Client.type"


function App() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [nombre, setNombre] = useState('');
  const [monto, setMonto] = useState('');

  const agregarCliente = (e: React.FormEvent) => {
    e.preventDefault();


    const nuevoCliente: Cliente = {
      id: Date.now().toString(),
      nombre,
      monto: parseFloat(monto)
    };

    setClientes([...clientes, nuevoCliente]);
    setNombre('');
    setMonto('');
  };

  return (
    <div>
      <h1>parcial2-dbran</h1>
      <div>
        <form onSubmit={agregarCliente}>
          <input 
            type="text" 
            placeholder="Cliente" 
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <input 
            type="string" 
            placeholder="Monto" 
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
          />
          <button type="submit"> Agregar a Lista </button>
        </form>
      </div>

      <div>
        <ul>
          {clientes.map(cliente => (
            <li key={cliente.id}>
              <strong>{cliente.nombre}</strong> Q {cliente.monto.toFixed(2)}
            </li>
          ))}
        </ul>
      </div>  
    </div>
  )
}

export default App