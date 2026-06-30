export interface IUserRegister {
    displayName: string;
    username: string;
    password: string;
}

//verifica o que veio da index.tsx da register, se veio o displayName, username e password, se sim, ele vai ser do tipo IUserRegister, e garante que isso vai ser enviado para o auth-service

export interface IResponse {
    status?: number;
    success?: boolean;
    message?: string;
    data?: unknown
}

export interface IUserLogin {
    username: string;
    password: string;
}

export interface Authorities {
  authority: string;
}

export interface AuthenticatedUser {
  displayName: string;
  username: string;
  authorities: Authorities[];
}

export interface AuthenticationResponse {
  token: string;
  user: AuthenticatedUser;
}

export  interface  ICategory {
    id?:  number;
    name:  string;
}

export interface IProduct {
  id?: number;
  name: string;
  description: string;
  price: number;
  category: ICategory;
  imagemUrl?: string;
  imageName?: string;
  contentType?: string;
}

export interface ICartItem {
  product: IProduct;
  quantity: number;
}

export interface IAddress {
  id?: number;
  rua: string;
  numero: string;
  bairro?: string;
  cidade: string;
  estado: string;
  cep: string;
}

export type PaymentMethod =
  | "PIX"
  | "CARTAO_DE_CREDITO"
  | "CARTAO_DE_DEBITO"
  | "BOLETO";

export interface IOrderItem {
  id?: number;
  quantidade: number;
  valor?: number;
  produtoId: number;
  produto?: IProduct;
}

export interface IOrder {
  id?: number;
  data?: string;
  valorTotal?: number;
  status?: string;
  formaPagamento: PaymentMethod;
  enderecoId: number;
  endereco?: IAddress;
  itens: IOrderItem[];
}
