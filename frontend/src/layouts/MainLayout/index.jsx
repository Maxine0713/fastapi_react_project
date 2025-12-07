import React from 'react';
import { Outlet } from 'react-router';

const MainLayout = () => {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ background: '#1976d2', color: '#fff', padding: '16px', textAlign: 'center' }}>
        <h1>網站標題</h1>
      </header>
      <main style={{ flex: 1, padding: '24px' }}>
        <Outlet />
      </main>
      <footer style={{ background: '#eee', color: '#333', padding: '12px', textAlign: 'center' }}>
        &copy; {new Date().getFullYear()} All rights reserved.
      </footer>
    </div>
  );
};

export default MainLayout;
