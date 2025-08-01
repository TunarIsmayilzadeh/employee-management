import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTable, deleteTable, updateTable } from "../../features/tableApi";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import EditUserDialog from "../operations/EditUserDialog";
import { confirmDialog } from "primereact/confirmdialog";
import { ConfirmDialog } from "primereact/confirmdialog";
import { InputText } from "primereact/inputtext";

function Table() {
  const dispatch = useDispatch();
  const { data, status, error } = useSelector((state) => state.table);

  const [visible, setVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [globalFilter, setGlobalFilter] = useState("");

  useEffect(() => {
    dispatch(fetchTable());
  }, [dispatch]);

  const handleEdit = (rowData) => {
    setSelectedUser(rowData);
    setVisible(true);
  };

  const handleDelete = (id) => {
    confirmDialog({
      message: "Are you sure you want to delete this user?",
      header: "Confirmation",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Yes",
      rejectLabel: "No",
      acceptClassName: "p-button-danger",
      accept: () => {
        dispatch(deleteTable(id)).unwrap();
      },
      reject: () => {},
    });
  };

  const handleDialogSubmit = (updatedUser) => {
    dispatch(
      updateTable({
        id: updatedUser.id,
        updatedData: {
          name: updatedUser.name,
          email: updatedUser.email,
          position: updatedUser.position,
        },
      })
    )
      .unwrap()
      .then(() => {
        dispatch(fetchTable());
        setVisible(false);
        setSelectedUser(null);
      })
      .catch((err) => {
        console.error("Update error:", err);
      });
  };

  const operationsBodyTemplate = (rowData) => {
    return (
      <div className="operationsBtn flex gap-2">
        <Button
          icon="pi pi-pencil"
          className="p-button-info p-button-sm"
          onClick={() => handleEdit(rowData)}
        />
        <Button
          icon="pi pi-trash"
          className="p-button-danger p-button-sm"
          onClick={() => handleDelete(rowData.id)}
        />
      </div>
    );
  };

  if (status === "loading") return <p>Loading...</p>;
  if (status === "failed") return <p>Xəta baş verdi: {error}</p>;

  return (
    <div className="card">
      <div className="table-header">
        <InputText
          type="search"
          placeholder="Search..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          className="p-inputtext-sm"
          style={{ marginBottom: "10px" }}
        />
      </div>

      <DataTable
        className="table"
        value={data}
        paginator
        rows={8}
        stripedRows
        responsiveLayout="scroll"
        globalFilter={globalFilter}
        emptyMessage="No records found"
      >
        <Column field="id" header="№" />
        <Column field="name" header="Full Name" />
        <Column field="email" header="Email" />
        <Column field="position" header="Position" />
        <Column header="Operations" body={operationsBodyTemplate} />
      </DataTable>

      <EditUserDialog
        visible={visible}
        onHide={() => setVisible(false)}
        user={selectedUser}
        onSubmit={handleDialogSubmit}
      />

      <ConfirmDialog draggable={false} />
    </div>
  );
}

export default Table;
