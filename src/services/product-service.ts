import type { IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

// URL base para as requisições de produtos
const productURL = "/products";

const getErrorResponse = (err: any, message: string): IResponse => ({
  status: err.response?.status ?? 0,
  success: false,
  message,
  data: err.response?.data,
});


const findAll = async (): Promise<IResponse> => {
  try {
    const data = await api.get(productURL);
    return {
      status: data.status,
      success: true,
      message: "Lista de produtos carregada com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    return getErrorResponse(err, "Falha ao carregar a lista de produtos aa");
  }
};

const findByCategory = async (categoryId: number): Promise<IResponse> => {
  try {
    const data = await api.get(`${productURL}/category/${categoryId}`);
    return {
      status: data.status,
      success: true,
      message: "Produtos da categoria carregados com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    return getErrorResponse(err, "Falha ao filtrar produtos por categoria");
  }
};


const findById = async (id: number): Promise<IResponse> => {
  try {
    const data = await api.get(`${productURL}/${id}`);
    return {
      status: data.status,
      success: true,
      message: "Produto carregado com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    return getErrorResponse(err, "Falha ao carregar o produto");
  }
};

const ProductService = {
  findAll,
  findByCategory,
  findById,
};

export default ProductService;
