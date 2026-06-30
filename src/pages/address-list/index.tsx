import { useEffect, useState } from "react";
import { Button } from "primereact/button";
import { Column } from "primereact/column";
import { DataTable } from "primereact/datatable";
import { Message } from "primereact/message";
import { ProgressSpinner } from "primereact/progressspinner";
import { useNavigate } from "react-router-dom";
import type { IAddress } from "@/commons/types";
import AddressService from "@/services/address-service";

export const AddressListPage = () => {
  const [addresses, setAddresses] = useState<IAddress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    setLoading(true);
    setError("");

    const response = await AddressService.findAll();
    if (response.success && Array.isArray(response.data)) {
      setAddresses(response.data as IAddress[]);
    } else {
      setAddresses([]);
      setError(response.message ?? "Nao foi possivel carregar os enderecos.");
    }

    setLoading(false);
  };

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <h1>Enderecos</h1>
          <p>Gerencie os enderecos vinculados ao usuario autenticado.</p>
        </div>
        <Button
          label="Novo endereco"
          icon="pi pi-plus"
          onClick={() => navigate("/addresses/new")}
        />
      </div>

      {loading && (
        <div className="center-state">
          <ProgressSpinner />
          <span>Carregando enderecos...</span>
        </div>
      )}

      {!loading && error && (
        <Message severity="error" text={error} className="w-full" />
      )}

      {!loading && !error && (
        <DataTable
          value={addresses}
          stripedRows
          emptyMessage="Nenhum endereco cadastrado."
        >
          <Column field="rua" header="Rua" />
          <Column field="numero" header="Numero" />
          <Column field="bairro" header="Bairro" />
          <Column field="cidade" header="Cidade" />
          <Column field="estado" header="Estado" />
          <Column field="cep" header="CEP" />
        </DataTable>
      )}
    </section>
  );
};
