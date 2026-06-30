import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Toast } from "primereact/toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import type { AuthenticationResponse, IUserLogin } from "@/commons/types";
import AuthService from "@/services/auth-service";
import { useAuth } from "@/context/hooks/use-auth";

export const LoginPage = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IUserLogin>({ defaultValues: { username: "", password: "" } });
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useRef<Toast>(null);
  const [loading, setLoading] = useState(false);
  const { handleLogin } = useAuth();

  const onSubmit = async (userLogin: IUserLogin) => {
    setLoading(true);
    const response = await AuthService.login(userLogin);

    if (response.success && response.data) {
      await handleLogin(response.data as AuthenticationResponse);
      
      // Exibe o Toast
      toast.current?.show({
        severity: "success",
        summary: "Sucesso",
        detail: "Login efetuado com sucesso.",
        life: 1000, // Tempo que o toast vai ficar na tela
      });

      // Aguarda 1.5 segundos antes de mudar de página para o Toast ser visto
      setTimeout(() => {
        const state = location.state as { from?: { pathname?: string } } | null;
        navigate(state?.from?.pathname ?? "/products", { replace: true });
      }, 1000); 

    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: response.message ?? "Falha ao efetuar login.",
        life: 2000,
      });
      setLoading(false); // Só removemos o loading se der erro, se der sucesso a tela já vai transicionar
    }
  };

  return (
    <section className="page-shell form-page">
      <Toast ref={toast} />
      <Card title="Login">
        <form onSubmit={handleSubmit(onSubmit)} className="p-fluid">
          
          {/* Caixa flexível para colocar Usuário e Senha lado a lado com um espaçamento (gap) perfeito */}
          <div className="flex gap-3 mb-3">
            <div className="field flex-1 mb-0">
              <label htmlFor="username">Usuario</label>
              <Controller
                name="username"
                control={control}
                rules={{ required: "Informe o usuario" }}
                render={({ field }) => (
                  <InputText id="username" className="w-full" {...field} />
                )}
              />
              {errors.username && (
                <small className="p-error block mt-1">{errors.username.message}</small>
              )}
            </div>

            <div className="field flex-1 mb-0">
              <label htmlFor="password">Senha</label>
              <Controller
                name="password"
                control={control}
                rules={{ required: "Informe a senha" }}
                render={({ field }) => (
                  <Password
                    id="password"
                    {...field}
                    toggleMask
                    feedback={false}
                    className="w-full" /* Força o container do Password a esticar */
                    inputClassName="w-full" /* Força o input de fato a esticar */
                  />
                )}
              />
              {errors.password && (
                <small className="p-error block mt-1">{errors.password.message}</small>
              )}
            </div>
          </div>

          {/* O style={{ gridColumn: '1 / -1' }} força a div a pular para a linha de baixo e ocupar o card todo, ignorando as colunas dos inputs */}
          <div className="form-actions w-full mt-4" style={{ gridColumn: '1 / -1' }}>
            <Button
              type="submit"
              label="Entrar"
              loading={loading || isSubmitting}
              disabled={loading || isSubmitting}
              className="w-full" /* Faz o botão esticar 100% */
            />
          </div>
        </form>
        <div className="text-center mt-3">
          <small>
            Nao tem uma conta? <Link to="/register">Criar conta</Link>
          </small>
        </div>
      </Card>
    </section>
  );
};
