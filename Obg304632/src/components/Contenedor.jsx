import { Outlet } from 'react-router-dom';

const Contenedor = () => {
  return (
    <div className="app-main-layout">
      <Outlet /> 
    </div>
  );
};

export default Contenedor;