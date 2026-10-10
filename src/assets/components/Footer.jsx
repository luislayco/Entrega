import React from 'react';

export const Footer = () => {
  return (
    <footer style={{ padding: '20px', backgroundColor: '#282c34', color: 'white', marginTop: '40px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h3>Información de la empresa</h3>
        <p>© 2026 Mi Tienda Online - Todos los derechos reservados.</p>
        <p>Contacto: contacto@mitienda.com | Políticas de Privacidad</p>
      </div>

      <div>
        <h4>Nuestro Equipo</h4>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <div style={{ border: '1px solid #555', padding: '10px', borderRadius: '5px' }}>
            <p><strong>Juan Pérez</strong></p>
            <p>Desarrollador Lead</p>
          </div>
          <div style={{ border: '1px solid #555', padding: '10px', borderRadius: '5px' }}>
            <p><strong>María Gómez</strong></p>
            <p>Diseñadora UX/UI</p>
          </div>
          <div style={{ border: '1px solid #555', padding: '10px', borderRadius: '5px' }}>
            <p><strong>Carlos Rodríguez</strong></p>
            <p>Gerente de Producto</p>
          </div>
        </div>
      </div>
    </footer>
  );
};