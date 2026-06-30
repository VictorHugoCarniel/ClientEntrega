import type { IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

const categoryURL = "/categories";

const getErrorResponse = (err: any, message: string): IResponse => ({
  status: err.response?.status ?? 0,
  success: false,
  message,
  data: err.response?.data,
});


const findAll = async (): Promise<IResponse> => {
  try {
    const data = await api.get(categoryURL);
    return {
      status: data.status,
      success: true,
      message: "Lista de categorias carregada com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    return getErrorResponse(err, "Falha ao carregar a lista de categorias");
  }
};

const findById = async (id: number): Promise<IResponse> => {
  try {
    const data = await api.get(`${categoryURL}/${id}`);
    return {
      status: data.status,
      success: true,
      message: "Categoria carregada com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    return getErrorResponse(err, "Falha ao carregar categoria");
  }
};

const CategoryService = {
  findAll,
  findById,
};

export default CategoryService;
