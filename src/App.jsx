import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CarritoProvider } from './context/CarritoContext';
import { Layout } from './assets/components/Layout';
import { Home } from './assets/pages/Home';
import { ItemListContainer } from './assets/components/ItemListContainer';
import { ProductoDetallePage } from './assets/pages/ProductoDetallePage';
import { CarritoPage } from './assets/pages/CarritoPage';
import { LoginPage } from './assets/pages/LoginPage';
import { AdminPage } from './assets/pages/AdminPage';
import { RutaProtegida } from './assets/components/RutaProtegida';

function App() {
  return (
    <AuthProvider>
      <CarritoProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/productos" element={<ItemListContainer greeting="Catálogo de Productos" />} />
            <Route path="/producto/:id" element={<ProductoDetallePage />} />
            <Route path="/carrito" element={<CarritoPage />} />
            <Route path="/login" element={<LoginPage />} />
            
            <Route
              path="/admin"
              element={
                <RutaProtegida>
                  <AdminPage />
                </RutaProtegida>
              }
            />
          </Routes>
        </Layout>
      </CarritoProvider>
    </AuthProvider>
  );
}

export default App;