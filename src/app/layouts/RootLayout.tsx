import React from 'react';
import { Outlet } from 'react-router';
import { HeaderMenu } from '../../packages/ui-components/HeaderMenu/HeaderMenu';

export const RootLayout: React.FC = () => {
  return (
    <div className="app-root-layout">
      <HeaderMenu />
      <Outlet />
    </div>
  );
};

export default RootLayout;
