import React from 'react'
import './AvisoEmpleos.css'

const AvisoEmpleos = () => {
    const AvisosE = [
        {id: 1, titulo: 'Desarrollador Frontend', descripcion: 'Se busca desarrollador con experiencia en React y CSS.', empresa: 'Tech Solutions', ubicacion: 'Remoto', salario: '$70,000 - $90,000'},
        {id: 2, titulo: 'Analista de Datos', descripcion: 'Responsable de analizar grandes conjuntos de datos para extraer insights.', empresa: 'DataCorp', ubicacion: 'Buenos Aires, Argentina', salario: '$60,000 - $80,000'},
        {id: 3, titulo: 'Gerente de Proyecto', descripcion: 'Liderar equipos multifuncionales para entregar proyectos a tiempo y dentro del presupuesto.', empresa: 'Innovatech', ubicacion: 'Córdoba, Argentina', salario: '$80,000 - $100,000'},
        {id: 4, titulo: 'Diseñador UX/UI', descripcion: 'Crear experiencias de usuario', empresa: 'Creative Minds', ubicacion: 'Mendoza, Argentina', salario: '$50,000 - $70,000'},
            ]
  return (
    <div >
        {AvisosE.map(aviso => (
            <div key= {aviso.id} className='aviso'>
                <h2>{aviso.titulo}</h2>
                <p>{aviso.descripcion}</p>
                <p><strong>Empresa:</strong> {aviso.empresa}</p>
                <p><strong>Ubicación:</strong> {aviso.ubicacion}</p>
                <p><strong>Salario:</strong> {aviso.salario}</p>
            </div> 
        ))}
    </div>
  )
}

export default AvisoEmpleos