import type { IAddress, IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

const addressURL = "/enderecos";

const getErrorResponse = (err: any, message: string): IResponse => ({
  status: err.response?.status ?? 0,
  success: false,
  message,
  data: err.response?.data,
});

const findAll = async (): Promise<IResponse> => {
  try {
    const data = await api.get(addressURL);
    return {
      status: data.status,
      success: true,
      message: "Enderecos carregados com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    return getErrorResponse(err, "Falha ao carregar enderecos");
  }
};

const save = async (address: IAddress): Promise<IResponse> => {
  try {
    const data = await api.post(addressURL, address);
    return {
      status: data.status,
      success: true,
      message: "Endereco salvo com sucesso!",
      data: data.data,
    };
  } catch (err: any) {
    return getErrorResponse(err, "Falha ao salvar endereco");
  }
};

const AddressService = {
  findAll,
  save,
};

export default AddressService;
