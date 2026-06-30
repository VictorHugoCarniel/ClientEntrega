import type { IUserLogin, IUserRegister, IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

const getErrorResponse = (err: any, message: string): IResponse => ({
  status: err.response?.status ?? 0,
  success: false,
  message,
  data: err.response?.data,
});

const signup = async (user: IUserRegister): Promise<IResponse> => {
  try {
    const data = await api.post("/users", user); //aqui é aonde empacota o displayName, username e password e envia para o backend, que vai criar o usuario no banco de dados, transforma tudo em json e manda par ao render que se comunica com o backend que se comunica com o postgres da nuvem e cadastro os dados no banco de dados, e retorna para o frontend que o usuario foi cadastrado com sucesso, e ai o frontend mostra a mensagem de sucesso para o usuario e redireciona para a pagina de login
    return {
      status: data.status,
      success: true,
      message: "Usuario cadastrado com sucesso",
      data: data.data,
    };
  } catch (err: any) {
    return getErrorResponse(err, "Usuario nao pode ser cadastrado");
  }
};

const login = async (user: IUserLogin): Promise<IResponse> => {
  try {
    const data = await api.post("/login", user);
    return {
      status: data.status,
      success: true,
      message: "Login bem-sucedido",
      data: data.data,
    };
  } catch (err: any) {
    return getErrorResponse(err, "Usuario ou senha invalidos");
  }
};

const AuthService = {
  signup,
  login,
};

export default AuthService;
