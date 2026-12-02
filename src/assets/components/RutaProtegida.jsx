import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

export const RutaProtegida = ({ children }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.email !== 'admin@gmail.com') {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <h2>Acceso Denegado</h2>
        <p>Solo el administrador (admin@gmail.com) tiene autorización para gestionar productos.</p>
      </div>
    );
  }

  return children;
};