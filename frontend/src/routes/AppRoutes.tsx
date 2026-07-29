import { Route, Routes } from "react-router-dom";
import { Landing, Login } from "../pages";
import { routesStatic } from ".";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path={routesStatic.landing} element={<Landing />} />
      <Route path={routesStatic.login} element={<Login />} />
    </Routes>
  );
};

export default AppRoutes;
