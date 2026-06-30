import { useContext } from "react";
import { useLocation, Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "@/context/AuthContext";

export function RequireAuth() {
  const { authenticated } = useContext(AuthContext);
  const location = useLocation();

  //serve quando precisamos proteger rotas, ou seja, só permitir que usuários logados acessem determinadas páginas. Se o usuário não estiver autenticado, ele será redirecionado para a página de login. Caso contrário, ele poderá acessar a rota protegida normalmente.
  return authenticated ? (
    <>
      <Outlet />
    </>
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
    //o from location guarda onde o usuario queria acessar antes de fazer o login no site 
  );
}     