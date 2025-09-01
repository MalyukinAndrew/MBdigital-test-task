import { Header } from './Header';
import { Outlet } from 'react-router-dom';

export const AuthLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};
