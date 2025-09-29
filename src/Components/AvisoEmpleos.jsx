import React from 'react'
import './AvisoEmpleos.css'

const AvisoEmpleos = ({ avisos }) => {
    return (
        <div>
            {avisos.map(({ id, titulo, descripcion, empresa, ubicacion, salario }) => (
                <div key={id} className='aviso'>
                    <h2>{titulo}</h2>
                    <p><strong>Descripción:</strong> {descripcion}</p>
                    <p><strong>Empresa:</strong> {empresa}</p>
                    <p><strong>Ubicación:</strong> {ubicacion}</p>
                    <p><strong>Salario:</strong> {salario}</p>
                </div>
            ))}
        </div>
    );
}

export default AvisoEmpleos