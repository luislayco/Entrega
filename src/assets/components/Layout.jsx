import React from 'react';
import { Header } from './Header';
import { Nav } from './Nav';
import { Footer } from './Footer';

export const Layout = ({ children }) => {
  return (
    <div>
      <Header />
      <Nav />
      <main style={{ padding: '20px', minHeight: '60vh' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};