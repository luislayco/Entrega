import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';

export const LoginPage = () => {
  const [esRegistro, setEsRegistro] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const { login, signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (esRegistro) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
      navigate('/admin');
    } catch (err) {
      setError('Error de autenticación: verificá el correo y la contraseña (mínimo 6 caracteres).');
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '40px auto', padding: '28px', backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
      <h2 style={{ textAlign: 'center' }}>{esRegistro ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>
      {error && <p style={{ color: '#ef4444', fontSize: '0.9rem', marginBottom: '12px', textAlign: 'center' }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '0.9rem' }}>Correo Electrónico:</label>
          <input
            type="email"
            required
            placeholder="admin@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '0.9rem' }}>Contraseña:</label>
          <input
            type="password"
            required
            placeholder="••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%' }}
          />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '6px' }}>
          {esRegistro ? 'Registrarse' : 'Ingresar'}
        </button>
      </form>

      <p
        style={{ marginTop: '18px', textAlign: 'center', cursor: 'pointer', color: '#2563eb', fontSize: '0.9rem', fontWeight: '600' }}
        onClick={() => setEsRegistro(!esRegistro)}
      >
        {esRegistro ? '¿Ya tenés cuenta? Iniciá sesión' : '¿No tenés cuenta? Registrate acá'}
      </p>
    </div>
  );
};