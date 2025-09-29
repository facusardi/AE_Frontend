import { useState } from 'react';
import AvisoEmpleos from './Components/AvisoEmpleos';
import AddAviso from './Components/AddAviso';
import { Button, Modal } from 'antd';
import 'antd/dist/reset.css';
import './App.css';

function App() {
  const [avisos, setAvisos] = useState([
    {id: 1, titulo: 'Desarrollador Frontend', descripcion: 'Se busca desarrollador con experiencia en React y CSS.', empresa: 'Tech Solutions', ubicacion: 'Remoto', salario: '$70,000 - $90,000'},
    {id: 2, titulo: 'Analista de Datos', descripcion: 'Responsable de analizar grandes conjuntos de datos para extraer insights.', empresa: 'DataCorp', ubicacion: 'Buenos Aires, Argentina', salario: '$60,000 - $80,000'},
    {id: 3, titulo: 'Gerente de Proyecto', descripcion: 'Liderar equipos multifuncionales para entregar proyectos a tiempo y dentro del presupuesto.', empresa: 'Innovatech', ubicacion: 'Córdoba, Argentina', salario: '$80,000 - $100,000'},
    {id: 4, titulo: 'Diseñador UX/UI', descripcion: 'Crear experiencias de usuario', empresa: 'Creative Minds', ubicacion: 'Mendoza, Argentina', salario: '$50,000 - $70,000'},
  ]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  const agregarAviso = aviso => {
    setAvisos(prev => [
      ...prev,
      { ...aviso, id: prev.length ? prev[prev.length-1].id + 1 : 1 }
    ]);
    setMostrarFormulario(false); // Oculta el formulario al agregar
  };

  return (
    <div className='Appbody'>
      <nav className='sidebar'>
        <h2>Menú</h2>
        <Button type="text" style={{color:'whitesmoke'}} onClick={() => setMostrarFormulario(true)}>
          Añadir aviso
        </Button>
      </nav>
      <Modal
        open={mostrarFormulario}
        onCancel={() => setMostrarFormulario(false)}
        footer={null}
        centered
        title="Añadir Nuevo Aviso de Empleo"
      >
        <AddAviso agregarAviso={agregarAviso} />
      </Modal>
      <main>
        <h1>Avisos de Empleo</h1>
        <AvisoEmpleos avisos={avisos} />
      </main>
    </div>
  );
}

export default App;